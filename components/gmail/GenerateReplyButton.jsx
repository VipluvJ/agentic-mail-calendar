import { Sparkles } from "lucide-react";

export default function GenerateReplyButton() {
  return (
    <button className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-white transition hover:border-red-500 hover:bg-zinc-900">
      <Sparkles className="h-4 w-4 text-red-500" />
      Generate Reply
    </button>
  );
}
