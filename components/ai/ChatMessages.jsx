const messages = [
  {
    role: "assistant",
    text: "Hi! I'm Kuroi AI. I can summarize emails, draft replies and manage your calendar.",
    time: "09:41",
  },
];

export default function ChatMessages() {
  return (
    <div className="space-y-4">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`flex ${
            message.role === "assistant" ? "justify-start" : "justify-end"
          }`}
        >
          <div className="max-w-[90%] rounded-2xl bg-zinc-900 px-4 py-3">
            <p className="text-sm leading-6 text-zinc-200">{message.text}</p>

            <span className="mt-2 block text-xs text-zinc-500">
              {message.time}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
