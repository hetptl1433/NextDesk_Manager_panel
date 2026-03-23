import { RequireAuth } from "@/components/auth/require-auth";
import { FindReservation } from "@/components/reservation/find-reservation";
import { SectionHeading } from "@/components/ui/section-heading";

export default function FindReservationPage() {
  return (
    <section className="section-gap">
      <div className="container-shell max-w-5xl space-y-10">
        <SectionHeading
          eyebrow="Reservation lookup"
          title="Find your stay details in seconds."
          description="Use your reservation code plus email or phone to review the stay and move into cancellation if needed."
        />
        <RequireAuth>
          <FindReservation />
        </RequireAuth>
      </div>
    </section>
  );
}
