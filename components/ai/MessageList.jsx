import { useEffect, useRef } from "react";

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
      <div className="flex h-full items-center justify-center text-neutral-500">
        Ask me anything about your Gmail or Calendar.
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-6">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {loading && (
        <div className="mr-auto rounded-xl bg-neutral-800 px-4 py-3 text-sm text-neutral-300">
          Thinking...
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
