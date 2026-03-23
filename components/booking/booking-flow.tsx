"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { createReservation } from "@/lib/services/guest-service";
import { calculateStayTotal, formatCurrency, formatDisplayDate } from "@/lib/utils/format";

const bookingSchema = z.object({
  guestName: z.string().min(2, "Guest name is required"),
  guestEmail: z.string().email("Enter a valid email address"),
  guestPhone: z.string().min(7, "Phone number is required"),
  guestCount: z.coerce.number().min(1, "At least one guest is required").max(8, "Maximum supported guest count is 8")
});

export function BookingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    guestCount: searchParams.get("guestCount") ?? "2"
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedRoom = useMemo(() => {
    const roomTypeId = searchParams.get("roomTypeId");
    const roomTypeName = searchParams.get("roomTypeName");
    const checkInDate = searchParams.get("checkInDate");
    const checkOutDate = searchParams.get("checkOutDate");
    const basePrice = Number(searchParams.get("basePrice") ?? 0);

    if (!roomTypeId || !roomTypeName || !checkInDate || !checkOutDate || !basePrice) {
      return null;
    }

    const totalAmount = calculateStayTotal(basePrice, checkInDate, checkOutDate);

    return {
      roomTypeId,
      roomTypeName,
      checkInDate,
      checkOutDate,
      basePrice,
      totalAmount
    };
  }, [searchParams]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    if (!selectedRoom) {
      setFormError("Pick a room type from availability first.");
      return;
    }

    const parsed = bookingSchema.safeParse({
      ...formData,
      guestCount: Number(formData.guestCount)
    });

    if (!parsed.success) {
      const nextErrors = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        guestName: nextErrors.guestName?.[0] ?? "",
        guestEmail: nextErrors.guestEmail?.[0] ?? "",
        guestPhone: nextErrors.guestPhone?.[0] ?? "",
        guestCount: nextErrors.guestCount?.[0] ?? ""
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const reservation = await createReservation({
        ...parsed.data,
        roomTypeId: selectedRoom.roomTypeId,
        checkInDate: selectedRoom.checkInDate,
        checkOutDate: selectedRoom.checkOutDate,
        totalAmount: selectedRoom.totalAmount
      });

      const nextUrl = new URL("/book/confirmation", window.location.origin);
      nextUrl.searchParams.set("reservationCode", reservation.reservationCode);
      nextUrl.searchParams.set("guestName", reservation.guestName);
      nextUrl.searchParams.set("guestEmail", reservation.guestEmail);
      nextUrl.searchParams.set("guestPhone", reservation.guestPhone);
      nextUrl.searchParams.set("roomTypeName", selectedRoom.roomTypeName);
      nextUrl.searchParams.set("checkInDate", reservation.checkInDate);
      nextUrl.searchParams.set("checkOutDate", reservation.checkOutDate);
      nextUrl.searchParams.set("totalAmount", String(reservation.totalAmount));

      router.push(nextUrl.pathname + nextUrl.search);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We could not complete your reservation.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedRoom) {
    return (
      <Card>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-zinc-950">No room type selected</h2>
          <p className="text-sm leading-7 text-steel">
            Start on the availability page, choose a room type, and then return here to complete the guest details.
          </p>
          <Button asChild>
            <Link href="/check-availability">Go to Availability</Link>
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <Card>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Guest name"
              name="guestName"
              value={formData.guestName}
              onChange={(event) => setFormData((current) => ({ ...current, guestName: event.target.value }))}
              error={fieldErrors.guestName}
            />
            <Input
              label="Guest email"
              name="guestEmail"
              type="email"
              value={formData.guestEmail}
              onChange={(event) => setFormData((current) => ({ ...current, guestEmail: event.target.value }))}
              error={fieldErrors.guestEmail}
            />
            <Input
              label="Guest phone"
              name="guestPhone"
              value={formData.guestPhone}
              onChange={(event) => setFormData((current) => ({ ...current, guestPhone: event.target.value }))}
              error={fieldErrors.guestPhone}
            />
            <Input
              label="Guest count"
              name="guestCount"
              type="number"
              min={1}
              max={8}
              value={formData.guestCount}
              onChange={(event) => setFormData((current) => ({ ...current, guestCount: event.target.value }))}
              error={fieldErrors.guestCount}
            />
          </div>

          {formError ? <FormError message={formError} /> : null}

          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Submitting Reservation..." : "Confirm Reservation"}
          </Button>
        </form>
      </Card>

      <Card className="h-fit bg-zinc-950 text-zinc-100">
        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-brand">Selected room type</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{selectedRoom.roomTypeName}</h2>
          </div>
          <div className="space-y-3 text-sm text-zinc-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              {formatDisplayDate(selectedRoom.checkInDate)} to {formatDisplayDate(selectedRoom.checkOutDate)}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Nightly base rate: {formatCurrency(selectedRoom.basePrice)}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Estimated total: {formatCurrency(selectedRoom.totalAmount)}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
