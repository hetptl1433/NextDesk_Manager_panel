import clsx from "clsx";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
};

export function Select({ label, error, className, id, children, ...props }: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <label htmlFor={selectId} className="block space-y-2">
      <span className="text-sm font-medium text-zinc-900">{label}</span>
      <select
        id={selectId}
        className={clsx(
          "h-12 w-full rounded-2xl border bg-white px-4 text-sm text-zinc-950 outline-none focus:border-brand focus:ring-2 focus:ring-brand/10",
          error ? "border-brand" : "border-zinc-200",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <p className="text-sm text-brand">{error}</p> : null}
    </label>
  );
}
