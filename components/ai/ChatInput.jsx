"use client";

import { useState } from "react";
import { SendHorizontal } from "lucide-react";

export default function ChatInput({ onSend, loading }) {
  const [message, setMessage] = useState("");

  async function handleSend() {
    const text = message.trim();

    if (!text || loading) return;

    setMessage("");

    await onSend(text);
  }

  return (
    <div className="border-t border-neutral-800 bg-neutral-950 p-4">
      <div className="mx-auto flex max-w-4xl items-end gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-3">
        <textarea
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about your Gmail or Calendar..."
          className="max-h-40 min-h-[24px] flex-1 resize-none bg-transparent text-white outline-none placeholder:text-neutral-500"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        <button
          onClick={handleSend}
          disabled={loading || !message.trim()}
          className="rounded-xl bg-blue-600 p-3 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizontal size={18} />
        </button>
      </div>
    </div>
  );
}
