import { AlertCircle } from "lucide-react";

import { Card } from "@/components/ui/card";

export function ErrorState({ title = "Something went wrong", description }: { title?: string; description: string }) {
  return (
    <Card className="border-brand/10">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-brand-soft p-3 text-brand">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
          <p className="text-sm leading-7 text-steel">{description}</p>
        </div>
      </div>
    </Card>
  );
}
