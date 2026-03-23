import { LoginForm } from "@/components/auth/login-form";
import { SectionHeading } from "@/components/ui/section-heading";

export default function LoginPage() {
  return (
    <section className="section-gap">
      <div className="container-shell max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Manager access"
              title="Sign in once and stay connected until you log out."
              description="This frontend stores your manager JWT in the browser so protected booking and reservation tools keep working across refreshes."
            />
            <div className="rounded-3xl bg-zinc-950 p-6 text-sm leading-7 text-zinc-300">
              <p className="font-medium uppercase tracking-[0.26em] text-brand">Current backend model</p>
              <p className="mt-4">
                The active backend routes for availability, reservation lookup, and cancellation are manager-protected.
                This login page uses the real `/auth/login` endpoint and persists the returned token locally.
              </p>
            </div>
          </div>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
