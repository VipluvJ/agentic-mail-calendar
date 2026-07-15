"use client";

import { useState } from "react";
import ChatWindow from "../../components/ai/ChatWindow";
import ChatInput from "../../components/ai/ChatInput";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(message) {
    console.log("sending");
    if (!message.trim() || loading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        // console.error(text);
        throw new Error("Request failed");
      }

      const data = await res.json();

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.response ?? data.message ?? "No response received.",
        createdAt: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Something went wrong.",
          createdAt: Date.now(),
        },
      ]);

      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ChatWindow messages={messages} loading={loading}>
      <ChatInput onSend={sendMessage} loading={loading} />
    </ChatWindow>
  );
}
