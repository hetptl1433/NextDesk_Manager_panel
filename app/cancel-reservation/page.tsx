import { Suspense } from "react";

import { RequireAuth } from "@/components/auth/require-auth";
import { CancelReservationFlow } from "@/components/reservation/cancel-reservation-flow";
import { LoadingState } from "@/components/ui/loading-state";
import { SectionHeading } from "@/components/ui/section-heading";

export default function CancelReservationPage() {
  return (
    <section className="section-gap">
      <div className="container-shell max-w-5xl space-y-10">
        <SectionHeading
          eyebrow="Cancellation"
          title="Cancel a reservation with a clear confirmation step."
          description="Review the booking details, confirm the change, and see the updated reservation status immediately."
        />
        <RequireAuth>
          <Suspense
            fallback={<LoadingState title="Preparing cancellation flow" description="Loading the reservation lookup details." />}
          >
            <CancelReservationFlow />
          </Suspense>
        </RequireAuth>
      </div>
    </section>
  );
}
