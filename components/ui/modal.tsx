"use client";

import { X } from "lucide-react";

export function Modal({
  open,
  title,
  description,
  children,
  onClose
}: {
  open: boolean;
  title: string;
  description: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/55 px-4">
      <div className="surface w-full max-w-lg p-0">
        <div className="flex items-start justify-between border-b border-zinc-200 px-6 py-5">
          <div className="space-y-1 pr-6">
            <h2 className="text-xl font-semibold text-zinc-950">{title}</h2>
            <p className="text-sm leading-6 text-steel">{description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
