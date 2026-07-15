import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";

export default function ChatWindow({ messages, loading, children }) {
  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-white">
      <ChatHeader />

      <div className="flex-1 overflow-hidden">
        <MessageList messages={messages} loading={loading} />
      </div>

      <div className="border-t border-neutral-800 bg-neutral-950">
        {children}
      </div>
    </div>
  );
}
