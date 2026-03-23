import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-zinc-300">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand">Next Desk</p>
          <h2 className="max-w-lg text-2xl font-semibold tracking-tight text-white">
            Trusted guest journeys for motels that want modern booking without the noise.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-zinc-400">
            This guest experience uses the live backend integration layer and is designed to feel crisp, calm, and
            reliable on every device.
          </p>
        </div>
        <div className="grid gap-3 text-sm">
          <Link href="/check-availability" className="hover:text-white">
            Check Availability
          </Link>
          <Link href="/find-reservation" className="hover:text-white">
            Find Reservation
          </Link>
          <Link href="/cancel-reservation" className="hover:text-white">
            Cancel Reservation
          </Link>
        </div>
      </div>
    </footer>
  );
}
