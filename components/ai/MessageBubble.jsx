export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "border border-neutral-800 bg-neutral-900 text-neutral-100"
        }`}
      >
        <div className="mb-2 text-xs font-medium uppercase tracking-wide opacity-70">
          {isUser ? "You" : "Assistant"}
        </div>

        <div className="whitespace-pre-wrap break-words leading-7">
          {message.content}
        </div>

        <div className="mt-3 text-right text-[11px] opacity-40">
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}
