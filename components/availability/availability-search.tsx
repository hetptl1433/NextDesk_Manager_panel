"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BedDouble, CalendarRange, Users } from "lucide-react";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { FormError } from "@/components/ui/form-error";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading-state";
import { searchAvailableRoomTypes } from "@/lib/services/guest-service";
import { buildBookingQuery, formatCurrency, formatDisplayDate } from "@/lib/utils/format";
import { AvailabilityRoomType } from "@/types/api";

const availabilitySchema = z
  .object({
    checkInDate: z.string().min(1, "Check-in date is required"),
    checkOutDate: z.string().min(1, "Check-out date is required"),
    guestCount: z.coerce.number().min(1, "At least one guest is required").max(8, "Maximum supported guest count is 8")
  })
  .refine((data) => new Date(data.checkInDate) < new Date(data.checkOutDate), {
    message: "Check-out must be after check-in",
    path: ["checkOutDate"]
  });

export function AvailabilitySearch() {
  const [formData, setFormData] = useState({
    checkInDate: "",
    checkOutDate: "",
    guestCount: "2"
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AvailabilityRoomType[]>([]);

  const searchSummary = useMemo(() => {
    if (!formData.checkInDate || !formData.checkOutDate) {
      return null;
    }

    return `${formatDisplayDate(formData.checkInDate)} to ${formatDisplayDate(formData.checkOutDate)}`;
  }, [formData.checkInDate, formData.checkOutDate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = availabilitySchema.safeParse({
      ...formData,
      guestCount: Number(formData.guestCount)
    });

    if (!parsed.success) {
      const nextErrors = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        checkInDate: nextErrors.checkInDate?.[0] ?? "",
        checkOutDate: nextErrors.checkOutDate?.[0] ?? "",
        guestCount: nextErrors.guestCount?.[0] ?? ""
      });
      return;
    }

    setIsLoading(true);

    try {
      const roomTypes = await searchAvailableRoomTypes(parsed.data);
      setResults(roomTypes);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to check availability right now.");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
      <Card className="h-fit">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            label="Check-in date"
            name="checkInDate"
            type="date"
            value={formData.checkInDate}
            onChange={(event) => setFormData((current) => ({ ...current, checkInDate: event.target.value }))}
            error={fieldErrors.checkInDate}
          />
          <Input
            label="Check-out date"
            name="checkOutDate"
            type="date"
            value={formData.checkOutDate}
            onChange={(event) => setFormData((current) => ({ ...current, checkOutDate: event.target.value }))}
            error={fieldErrors.checkOutDate}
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
          {formError ? <FormError message={formError} /> : null}
          <Button type="submit" size="lg" className="w-full">
            Check Availability
          </Button>
        </form>
      </Card>

      <div className="space-y-6">
        {searchSummary ? (
          <div className="flex flex-col gap-3 rounded-3xl border border-zinc-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-brand">Current search</p>
              <p className="mt-1 text-sm text-steel">{searchSummary}</p>
            </div>
            <Badge tone="brand">{formData.guestCount} guests</Badge>
          </div>
        ) : null}

        {isLoading ? <LoadingState title="Checking room types" description="We are matching your dates against live room availability." /> : null}

        {!isLoading && formError ? (
          <ErrorState
            description={`${formError} Guest-public backend routes are not available yet, so this frontend uses the configured API access token to read live data.`}
          />
        ) : null}

        {!isLoading && !formError && results.length === 0 ? (
          <EmptyState
            title="No room types yet"
            description="Run a search to see which room categories can host this stay."
          />
        ) : null}

        {!isLoading && results.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {results.map((roomType) => (
              <Card key={roomType._id} className="flex h-full flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-brand">Available room type</p>
                      <h2 className="mt-2 text-2xl font-semibold text-zinc-950">{roomType.name}</h2>
                    </div>
                    <Badge tone={roomType.availableRooms > 0 ? "success" : "neutral"}>
                      {roomType.availableRooms} rooms open
                    </Badge>
                  </div>

                  <div className="grid gap-3 text-sm text-steel sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
                      <BedDouble className="h-4 w-4 text-brand" />
                      <span>{roomType.bedType}</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
                      <Users className="h-4 w-4 text-brand" />
                      <span>Up to {roomType.capacity} guests</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 sm:col-span-2">
                      <CalendarRange className="h-4 w-4 text-brand" />
                      <span>{searchSummary}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-zinc-900">Amenities</p>
                    <div className="flex flex-wrap gap-2">
                      {roomType.amenities.map((amenity) => (
                        <Badge key={amenity}>{amenity}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-steel">From</p>
                    <p className="text-2xl font-semibold text-zinc-950">{formatCurrency(roomType.basePrice)}</p>
                  </div>
                  <Button asChild>
                    <Link
                      href={`/book?${buildBookingQuery({
                        roomTypeId: roomType._id,
                        roomTypeName: roomType.name,
                        basePrice: roomType.basePrice,
                        checkInDate: formData.checkInDate,
                        checkOutDate: formData.checkOutDate,
                        guestCount: Number(formData.guestCount)
                      })}`}
                    >
                      Reserve This Room
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
