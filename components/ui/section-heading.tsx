type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand">{eyebrow}</p>
      <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">{title}</h1>
      <p className="max-w-2xl text-lg leading-8 text-steel">{description}</p>
    </div>
  );
}
