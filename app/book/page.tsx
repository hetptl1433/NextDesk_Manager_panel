import { Suspense } from "react";

import { RequireAuth } from "@/components/auth/require-auth";
import { BookingFlow } from "@/components/booking/booking-flow";
import { LoadingState } from "@/components/ui/loading-state";
import { SectionHeading } from "@/components/ui/section-heading";

export default function BookingPage() {
  return (
    <section className="section-gap">
      <div className="container-shell space-y-10">
        <SectionHeading
          eyebrow="Booking"
          title="Complete your reservation with confidence."
          description="Review the selected room type, add guest details, and secure your stay with a clear summary."
        />
        <RequireAuth>
          <Suspense fallback={<LoadingState title="Preparing booking" description="Loading your selected room details." />}>
            <BookingFlow />
          </Suspense>
        </RequireAuth>
      </div>
    </section>
  );
}
