import Link from "next/link";
import { cloneElement, forwardRef, isValidElement } from "react";
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "lg";
  asChild?: boolean;
  href?: string;
};

const baseClassName =
  "inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-brand text-white shadow-glow hover:bg-brand-dark",
  secondary: "border border-zinc-200 bg-white text-zinc-900 hover:border-brand/25 hover:text-brand",
  ghost: "text-zinc-700 hover:bg-zinc-100",
  danger: "bg-zinc-950 text-white hover:bg-zinc-800"
};

const sizes = {
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-base"
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", asChild = false, href, children, ...props },
  ref
) {
  const classes = clsx(baseClassName, variants[variant], sizes[size], className);

  if (asChild && href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  if (asChild && isValidElement(children)) {
    return cloneElement(children, {
      className: clsx(classes, (children.props as { className?: string }).className)
    });
  }

  return (
    <button ref={ref} className={classes} {...props}>
      {children}
    </button>
  );
});
