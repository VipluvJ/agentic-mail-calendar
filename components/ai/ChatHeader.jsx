import { Sparkles, Wifi, ChevronDown, MoreHorizontal } from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 shadow-lg shadow-red-500/20">
            <Sparkles size={18} className="text-white" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-white">Kuroi AI</h2>

              <ChevronDown size={14} className="text-zinc-500" />
            </div>

            <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
              <Wifi size={12} className="text-emerald-400" />
              Gmail • Calendar Connected
            </div>
          </div>
        </div>

        <button className="rounded-xl border border-zinc-800 p-2 text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white">
          <MoreHorizontal size={18} />
        </button>
      </div>
    </header>
  );
}
