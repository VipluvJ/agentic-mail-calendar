"use client";

import { useState } from "react";
import { SendHorizontal, Sparkles } from "lucide-react";

export default function ChatInput({ onSend, loading }) {
  const [message, setMessage] = useState("");

  async function handleSend() {
    const text = message.trim();

    if (!text || loading) return;

    setMessage("");

    await onSend(text);
  }

  return (
    <div className="border-t border-zinc-800 bg-zinc-950 p-4">
      <div className="mb-3 flex flex-wrap gap-2">
        {["Summarize Inbox", "Unread", "Today's Meetings", "Draft Reply"].map(
          (item) => (
            <button
              key={item}
              onClick={() => setMessage(item)}
              className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400 transition hover:border-red-500 hover:text-white"
            >
              {item}
            </button>
          ),
        )}
      </div>

      <div className="flex items-end gap-3 rounded-3xl border border-zinc-800 bg-zinc-900 p-3 transition focus-within:border-red-500">
        <Sparkles className="mb-2 ml-1 text-red-500" size={18} />

        <textarea
          rows={1}
          value={message}
          placeholder="Ask Kuroi AI..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          className="max-h-40 min-h-[24px] flex-1 resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-zinc-500"
        />

        <button
          disabled={loading || !message.trim()}
          onClick={handleSend}
          className="rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 p-3 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SendHorizontal size={18} className="text-white" />
        </button>
      </div>
    </div>
  );
}
