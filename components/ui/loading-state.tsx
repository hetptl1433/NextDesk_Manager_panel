export function LoadingState({ title = "Loading", description = "Please wait while we prepare your results." }) {
  return (
    <div className="surface flex flex-col items-center justify-center gap-4 px-6 py-14 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
        <p className="text-sm text-steel">{description}</p>
      </div>
    </div>
  );
}
