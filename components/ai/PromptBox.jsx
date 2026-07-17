"use client";

import { SendHorizontal } from "lucide-react";

export default function PromptBox() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
      <input
        type="text"
        placeholder="Ask Kuroi AI..."
        className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
      />

      <button className="rounded-xl bg-red-600 p-3 transition hover:bg-red-500">
        <SendHorizontal size={18} />
      </button>
    </div>
  );
}
