import { NextResponse } from "next/server";
import { processOAuthCallback } from "corsair/oauth";
import { corsair } from "../../lib/corsair";

export async function handleOAuthCallback(req, options) {
  const { cookieName, redirectUri, afterConnect, redirectTo } = options;

  const { searchParams } = new URL(req.url);

  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!code || !state) {
    return NextResponse.json(
      { error: "Missing code or state" },
      { status: 400 },
    );
  }

  const storedState = req.cookies.get(cookieName)?.value;

  if (!storedState || storedState !== state) {
    return NextResponse.json({ error: "Invalid OAuth state" }, { status: 400 });
  }

  try {
    const result = await processOAuthCallback(corsair, {
      code,
      state,
      redirectUri,
    });

    if (afterConnect) {
      await afterConnect(result);
    }

    console.log("5. afterConnect completed");
  } catch (err) {
    console.error("❌ processOAuthCallback failed");
    console.error(err);
    throw err;
  }

  // if (afterConnect) {
  //   await afterConnect(result);
  // }

  const response = NextResponse.redirect(
    new URL(redirectTo, process.env.BETTER_AUTH_URL),
  );

  response.cookies.delete(cookieName);

  return response;
}
