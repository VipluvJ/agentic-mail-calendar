import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { authInstance } from "../../../../../server/auth/authInstance";
import { corsair } from "../../../../../lib/corsair";

export async function GET() {
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tenant = corsair.withTenant(session.user.id);

  const response = await tenant.gmail.api.messages.list({
    maxResults: 20,
  });

  if (!response.messages?.length) {
    return NextResponse.json([]);
  }

  const inbox = await Promise.all(
    response.messages.map(async ({ id }) => {
      const full = await tenant.gmail.api.messages.get({
        id,
      });

      const messageHeaders = full.payload?.headers || [];

      const getHeader = (name) =>
        messageHeaders.find(
          (header) => header.name.toLowerCase() === name.toLowerCase(),
        )?.value || "";

      return {
        id: full.id,
        threadId: full.threadId,

        from: getHeader("From"),
        to: getHeader("To"),
        subject: getHeader("Subject"),
        date: getHeader("Date"),

        snippet: full.snippet || "",

        unread: full.labelIds?.includes("UNREAD") || false,
        starred: full.labelIds?.includes("STARRED") || false,

        labels: full.labelIds || [],

        historyId: full.historyId,
        internalDate: full.internalDate,
      };
    }),
  );

  return NextResponse.json(inbox);

  // console.log("Messages list response:", messages);

  return NextResponse.json(messages);
}
