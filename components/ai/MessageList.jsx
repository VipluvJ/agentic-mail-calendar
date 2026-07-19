"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  if (!messages.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-8 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-red-500 to-orange-500 shadow-lg shadow-red-500/20">
          <Sparkles className="text-white" size={28} />
        </div>

        <h2 className="text-xl font-semibold text-white">Kuroi AI</h2>

        <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-500">
          Ask anything about your Gmail or Calendar. I can summarize emails,
          draft replies, search conversations and schedule meetings.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            "Summarize Inbox",
            "Unread Emails",
            "Today's Schedule",
            "Draft Reply",
          ].map((item) => (
            <button
              key={item}
              className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition hover:border-red-500 hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto px-5 py-6 no-scrollbar">
      <div className="space-y-6">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {loading && (
          <div className="flex">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                  style={{ animationDelay: ".15s" }}
                />
                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
                  style={{ animationDelay: ".3s" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
