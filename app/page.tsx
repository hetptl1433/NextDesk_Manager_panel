import Link from "next/link";
import { ArrowRight, CalendarRange, CheckCircle2, Hotel, ShieldCheck, Sparkles, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    icon: CalendarRange,
    title: "Instant availability",
    description: "Search dates, compare room types, and find the best-fit stay in a few taps."
  },
  {
    icon: ShieldCheck,
    title: "Trust-first booking",
    description: "Clear reservation details, clean confirmations, and guest-friendly cancellation flows."
  },
  {
    icon: Wallet,
    title: "Simple stay planning",
    description: "Understand nightly value, capacity, and amenities before you commit."
  }
];

const benefits = [
  "Chat-first motel experience designed for modern guests",
  "Responsive booking flow optimized for mobile and tablet",
  "Polished confirmation, lookup, and cancellation journeys"
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-hero-grid">
        <div className="container-shell section-gap">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-4 py-2 text-sm font-medium text-brand shadow-sm">
                <Sparkles className="h-4 w-4" />
                AI-powered motel guest experience
              </div>
              <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand">Next Desk</p>
                <h1 className="max-w-3xl text-balance text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
                  Modern motel booking that feels calm, clear, and instantly helpful.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-steel">
                  Next Desk brings a premium guest journey to motel stays with fast availability search, clean
                  reservation management, and a trustworthy booking experience built for real travelers.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/check-availability">
                    Check Availability
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/find-reservation">Find Reservation</Link>
                </Button>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 rounded-2xl border border-zinc-200/70 bg-white/85 px-4 py-4 text-sm text-zinc-700 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand/10 blur-3xl" />
              <div className="surface relative overflow-hidden p-7 sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-brand">Guest Journey</p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-950">Built for motel trust</h2>
                  </div>
                  <div className="rounded-2xl bg-brand px-4 py-3 text-white shadow-glow">
                    <Hotel className="h-6 w-6" />
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    ["Search dates", "Compare room types with availability, guest capacity, and nightly rate."],
                    ["Reserve in minutes", "Enter guest details once and receive a clear booking confirmation."],
                    ["Manage with confidence", "Find or cancel a reservation without confusion or clutter."]
                  ].map(([title, body], index) => (
                    <div key={title} className="rounded-3xl bg-mist p-5">
                      <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-brand shadow-sm">
                          0{index + 1}
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
                      </div>
                      <p className="text-sm leading-7 text-steel">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-shell space-y-10">
          <SectionHeading
            eyebrow="Why guests trust it"
            title="A sharper guest flow for roadside stays and short-notice travel."
            description="The interface is designed to feel credible, premium, and friction-light on every screen size."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
