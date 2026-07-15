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

  // console.log("OAuth tenant:", tenantId);

  // console.log("Calendar callback reached");

  // const result = await processOAuthCallback(corsair, {
  //   code,
  //   state,
  //   redirectUri,
  // });
  // console.log(result);
  // // console.log("OAuth tenant:", tenantId);
  // console.log("OAuth callback completed");

  console.log("1. Callback reached");

  try {
    console.log("2. Before processOAuthCallback");

    const result = await processOAuthCallback(corsair, {
      code,
      state,
      redirectUri,
    });

    console.log("3. processOAuthCallback returned");
    console.dir(result, { depth: null });

    console.log("4. Running afterConnect");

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
