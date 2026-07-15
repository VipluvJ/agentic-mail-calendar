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

  const messages = await tenant.gmail.api.messages.list({
    maxResults: 10,
  });

  console.dir(messages, { depth: null });

  return NextResponse.json(messages);
}
