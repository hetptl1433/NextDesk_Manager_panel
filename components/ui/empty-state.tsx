import { SearchX } from "lucide-react";

import { Card } from "@/components/ui/card";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <div className="rounded-2xl bg-mist p-4 text-brand">
          <SearchX className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
          <p className="text-sm text-steel">{description}</p>
        </div>
      </div>
    </Card>
  );
}
