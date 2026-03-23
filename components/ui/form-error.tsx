export function FormError({ message }: { message: string }) {
  return <div className="rounded-2xl border border-brand/15 bg-brand-soft px-4 py-3 text-sm text-brand">{message}</div>;
}
