import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { authInstance } from "../../../server/auth/authInstance";
import { createAgentContext } from "../../../server/ai/context";
import { runAgent } from "../../../server/ai/run";
import { translateAgentError } from "../../../server/ai/errors/translate";

export async function POST(request) {
  try {
    // Authenticate user
    const session = await authInstance.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse request body
    const { messages } = await request.json();

    if (!messages) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    // Build agent context
    const context = createAgentContext({
      tenantId: session.user.id,
      userId: session.user.id,
      requestId: crypto.randomUUID(),
    });

    // Run AI
    const response = await runAgent({
      input: messages,
      context,
    });
    console.log("\n========== API RESPONSE ==========");
    console.dir(response, { depth: null });
    // const response = `Hello ${context.userId}. You asked: ${message}`;
    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error("Agent Error:", error);

    return NextResponse.json(
      {
        error: translateAgentError(error),
      },
      {
        status: 500,
      },
    );
  }
}
