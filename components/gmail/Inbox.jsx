"use client";

import { useEffect, useState } from "react";
import EmailRow from "./EmailRow";

export default function Inbox() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInbox() {
      console.log("1. loadInbox started");

      try {
        const res = await fetch("/api/connect/gmail/messages", {
          method: "GET",
        });

        console.log("2. Response received", res.status);

        const data = await res.json();

        console.log("3. API data", data);

        setEmails(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("4. Fetch error", err);
      } finally {
        console.log("5. Finished loading");
        setLoading(false);
      }
    }

    loadInbox();
  }, []);
  console.log("Emails state:", emails);
  if (loading) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-zinc-900 bg-[#0d0d0d]">
        <p className="text-zinc-500">Loading emails...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-zinc-900 bg-[#0d0d0d]">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-zinc-900 bg-[#0d0d0d]">
      {/* Header */}
      <div className="border-b border-zinc-900 px-10 py-8">
        <h1 className="text-5xl font-bold tracking-tight">Inbox</h1>

        <p className="mt-3 text-zinc-500">
          {emails.filter((email) => email.unread).length} unread
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-10 border-b border-zinc-900 px-10 py-5">
        {["Primary", "Promotions", "Social", "Updates"].map((tab, index) => (
          <button
            key={tab}
            className={`border-b-2 pb-3 text-base transition ${
              index === 0
                ? "border-red-500 text-white"
                : "border-transparent text-zinc-500 hover:border-red-500 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {emails.length === 0 ? (
          <div className="flex h-full items-center justify-center text-zinc-500">
            No emails found.
          </div>
        ) : (
          emails.map((email) => <EmailRow key={email.id} email={email} />)
        )}
      </div>
    </div>
  );
}
