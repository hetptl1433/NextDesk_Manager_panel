import clsx from "clsx";

export function Badge({
  children,
  tone = "neutral"
}: {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "brand" | "danger";
}) {
  const toneClasses = {
    neutral: "bg-zinc-100 text-zinc-700",
    success: "bg-emerald-50 text-emerald-700",
    brand: "bg-brand-soft text-brand",
    danger: "bg-zinc-950 text-white"
  };

  return <span className={clsx("inline-flex rounded-full px-3 py-1 text-xs font-medium", toneClasses[tone])}>{children}</span>;
}
