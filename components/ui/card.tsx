import clsx from "clsx";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx("surface p-6 sm:p-7", className)}>{children}</div>;
}
