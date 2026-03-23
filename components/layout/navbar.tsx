"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/check-availability", label: "Check Availability" },
  { href: "/find-reservation", label: "Find Reservation" },
  { href: "/cancel-reservation", label: "Cancel Reservation" }
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout, session } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/92 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-base font-semibold text-white shadow-glow">
            ND
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">Next Desk</p>
            <p className="text-sm text-steel">Motel guest platform</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href ? "text-brand" : "text-zinc-700 hover:text-brand"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          {isAuthenticated ? (
            <>
              <div className="max-w-[220px] truncate text-right text-sm text-steel">{session?.user.email}</div>
              <Button type="button" variant="secondary" onClick={handleLogout}>
                Log Out
              </Button>
            </>
          ) : (
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
