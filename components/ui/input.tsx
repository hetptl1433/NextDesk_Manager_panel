import clsx from "clsx";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
};

export function Input({ label, error, helperText, className, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label htmlFor={inputId} className="block space-y-2">
      <span className="text-sm font-medium text-zinc-900">{label}</span>
      <input
        id={inputId}
        className={clsx(
          "h-12 w-full rounded-2xl border bg-white px-4 text-sm text-zinc-950 outline-none ring-0 placeholder:text-zinc-400 focus:border-brand focus:ring-2 focus:ring-brand/10",
          error ? "border-brand" : "border-zinc-200",
          className
        )}
        {...props}
      />
      {error ? <p className="text-sm text-brand">{error}</p> : helperText ? <p className="text-sm text-steel">{helperText}</p> : null}
    </label>
  );
}
