"use client";

import Link from "next/link";
import { useState } from "react";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading-state";
import { findReservation } from "@/lib/services/guest-service";
import { formatCurrency, formatDisplayDate } from "@/lib/utils/format";
import { Reservation } from "@/types/api";

const findSchema = z
  .object({
    reservationCode: z.string().min(3, "Reservation code is required"),
    email: z.string().optional(),
    phone: z.string().optional()
  })
  .refine((data) => Boolean(data.email || data.phone), {
    path: ["email"],
    message: "Provide email or phone to verify the reservation"
  });

export function FindReservation() {
  const [formData, setFormData] = useState({
    reservationCode: "",
    email: "",
    phone: ""
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [reservation, setReservation] = useState<Reservation | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setError(null);
    setReservation(null);

    const parsed = findSchema.safeParse({
      reservationCode: formData.reservationCode.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim()
    });

    if (!parsed.success) {
      const nextErrors = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        reservationCode: nextErrors.reservationCode?.[0] ?? "",
        email: nextErrors.email?.[0] ?? "",
        phone: nextErrors.phone?.[0] ?? ""
      });
      return;
    }

    setIsLoading(true);

    try {
      const result = await findReservation(parsed.data);
      setReservation(result);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Reservation lookup failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <Card className="h-fit">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            label="Reservation code"
            name="reservationCode"
            value={formData.reservationCode}
            onChange={(event) => setFormData((current) => ({ ...current, reservationCode: event.target.value }))}
            error={fieldErrors.reservationCode}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
            error={fieldErrors.email}
          />
          <Input
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))}
            error={fieldErrors.phone}
            helperText="Use email or phone. One of them is required."
          />
          {error ? <FormError message={error} /> : null}
          <Button type="submit" size="lg" className="w-full">
            Find Reservation
          </Button>
        </form>
      </Card>

      <div>
        {isLoading ? <LoadingState title="Looking up reservation" description="We are verifying your booking details against the live reservation data." /> : null}
        {!isLoading && !reservation && !error ? (
          <EmptyState title="No reservation loaded yet" description="Enter your reservation code plus email or phone to retrieve your stay details." />
        ) : null}
        {!isLoading && error ? (
          <ErrorState
            description={`${error} The current backend does not expose a guest-public reservation lookup route, so this frontend searches through the authenticated reservation list service.`}
          />
        ) : null}
        {!isLoading && reservation ? (
          <Card className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-brand">Reservation found</p>
                <h2 className="mt-2 text-2xl font-semibold text-zinc-950">{reservation.reservationCode}</h2>
              </div>
              <Badge tone={reservation.reservationStatus === "cancelled" ? "danger" : "success"}>
                {reservation.reservationStatus.replace("_", " ")}
              </Badge>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-mist p-5">
                <p className="text-sm text-steel">Guest</p>
                <p className="mt-2 text-lg font-semibold text-zinc-950">{reservation.guestName}</p>
                <p className="mt-2 text-sm text-steel">{reservation.guestEmail}</p>
                <p className="text-sm text-steel">{reservation.guestPhone}</p>
              </div>
              <div className="rounded-3xl bg-mist p-5">
                <p className="text-sm text-steel">Stay</p>
                <p className="mt-2 text-lg font-semibold text-zinc-950">
                  {reservation.roomTypeId?.name ?? "Room type pending"}
                </p>
                <p className="mt-2 text-sm text-steel">
                  {formatDisplayDate(reservation.checkInDate)} to {formatDisplayDate(reservation.checkOutDate)}
                </p>
                <p className="text-sm text-steel">{formatCurrency(reservation.totalAmount)}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary">
                <Link href={`/cancel-reservation?reservationCode=${reservation.reservationCode}&email=${reservation.guestEmail}`}>
                  Cancel Reservation
                </Link>
              </Button>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
