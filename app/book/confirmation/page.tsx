import Link from "next/link";
import { CalendarRange, CheckCircle2, ChevronRight, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatCurrency, formatDisplayDate } from "@/lib/utils/format";

type ConfirmationPageProps = {
  searchParams: {
    reservationCode?: string;
    guestName?: string;
    guestEmail?: string;
    guestPhone?: string;
    roomTypeName?: string;
    checkInDate?: string;
    checkOutDate?: string;
    totalAmount?: string;
  };
};

export default function BookingConfirmationPage({ searchParams }: ConfirmationPageProps) {
  const totalAmount = searchParams.totalAmount ? Number(searchParams.totalAmount) : null;

  return (
    <section className="section-gap">
      <div className="container-shell max-w-4xl space-y-10">
        <SectionHeading
          eyebrow="Confirmation"
          title="Your booking request is confirmed."
          description="Keep your reservation code handy for changes or lookup. A cleaner guest journey starts here."
        />

        <Card className="overflow-hidden p-0">
          <div className="border-b border-zinc-200 bg-brand px-6 py-7 text-white sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em]">
                  <CheckCircle2 className="h-4 w-4" />
                  Reserved
                </div>
                <h1 className="text-3xl font-semibold tracking-tight">Reservation {searchParams.reservationCode}</h1>
              </div>
              <Button asChild variant="secondary" className="border-white/25 bg-white text-brand hover:bg-zinc-100">
                <Link href="/find-reservation">Find Reservation</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-zinc-950">Booking summary</h2>
              <div className="space-y-3 text-sm text-steel">
                <div className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
                  <CalendarRange className="h-4 w-4 text-brand" />
                  <span>
                    {formatDisplayDate(searchParams.checkInDate)} to {formatDisplayDate(searchParams.checkOutDate)}
                  </span>
                </div>
                <div className="rounded-2xl bg-mist px-4 py-3">
                  <p className="font-medium text-zinc-950">{searchParams.roomTypeName ?? "Room type pending"}</p>
                  <p className="mt-1">Total: {totalAmount ? formatCurrency(totalAmount) : "Pending"}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-zinc-950">Guest details</h2>
              <div className="space-y-3 text-sm text-steel">
                <div className="rounded-2xl border border-zinc-200 px-4 py-3">
                  <p className="font-medium text-zinc-950">{searchParams.guestName ?? "Guest"}</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 px-4 py-3">
                  <Mail className="h-4 w-4 text-brand" />
                  <span>{searchParams.guestEmail ?? "Not provided"}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 px-4 py-3">
                  <Phone className="h-4 w-4 text-brand" />
                  <span>{searchParams.guestPhone ?? "Not provided"}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/find-reservation">
              Manage Reservation
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/check-availability">Book Another Stay</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
