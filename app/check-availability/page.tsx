import { AvailabilitySearch } from "@/components/availability/availability-search";
import { RequireAuth } from "@/components/auth/require-auth";
import { SectionHeading } from "@/components/ui/section-heading";

export default function CheckAvailabilityPage() {
  return (
    <section className="section-gap">
      <div className="container-shell space-y-10">
        <SectionHeading
          eyebrow="Availability"
          title="Search room types for your stay."
          description="Select your dates and guest count to compare available room types and move straight into booking."
        />
        <RequireAuth>
          <AvailabilitySearch />
        </RequireAuth>
      </div>
    </section>
  );
}
