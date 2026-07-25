import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { authenticateAgentRequest } from "../../../server/ai/guardrails/auth";
import { validateAIInput } from "../../../server/ai/guardrails/validateInput";

import { createAgentContext } from "../../../server/ai/context";
import { runAgent } from "../../../server/ai/run";
import { translateAgentError } from "../../../server/ai/errors/translate";

export async function POST(request) {
  try {
    // =========================================================
    // 1. AUTHENTICATE USER
    // =========================================================

    const auth = await authenticateAgentRequest(await headers());

    if (!auth) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    // =========================================================
    // 2. PARSE REQUEST BODY
    // =========================================================

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request body",
        },
        {
          status: 400,
        },
      );
    }

    // =========================================================
    // 3. VALIDATE AI INPUT
    // =========================================================

    const validation = validateAIInput(body.messages);

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error,
        },
        {
          status: 400,
        },
      );
    }

    const messages = validation.messages;

    // =========================================================
    // 4. BUILD TRUSTED AGENT CONTEXT
    // =========================================================

    const context = createAgentContext({
      // Never take these values from request.body.
      // They come from the authenticated Better Auth session.
      tenantId: auth.tenantId,
      userId: auth.userId,

      requestId: crypto.randomUUID(),
    });

    // =========================================================
    // 5. RUN AI AGENT
    // =========================================================

    const response = await runAgent({
      input: messages,
      context,
    });

    // =========================================================
    // 6. DEBUG LOGGING
    // =========================================================

    if (process.env.NODE_ENV !== "production") {
      console.log("\n========== API RESPONSE ==========");
      console.dir(response, { depth: null });
    }

    // =========================================================
    // 7. RETURN RESPONSE
    // =========================================================

    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error("Agent Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: translateAgentError(error),
      },
      {
        status: 500,
      },
    );
  }
}
