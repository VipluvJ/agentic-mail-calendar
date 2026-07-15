export default function ChatHeader() {
  return (
    <header className="flex items-center justify-between border-b border-neutral-800 px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold">AI Email Assistant</h1>

        <p className="text-sm text-neutral-400">Gmail • Calendar • AI</p>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-green-600/40 bg-green-500/10 px-3 py-1 text-sm text-green-400">
        <div className="h-2 w-2 rounded-full bg-green-400" />
        Connected
      </div>
    </header>
  );
}
