import { generateOAuthUrl } from "corsair/oauth";
import { NextRequest, NextResponse } from "next/server";
import { corsair } from "../../../../lib/corsair";
import { authInstance } from "../../../../server/auth/authInstance";
import { getRedirectUri } from "../../../../lib/oauth";
import { headers } from "next/headers";

export async function GET(request) {
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tenant = corsair.withTenant(session.user.id);
  console.log("API tenant:", session.user.id);

  try {
    await corsair.manage.tenants.create({
      id: session.user.id,
    });
  } catch {}

  const APP_URL = process.env.BETTER_AUTH_URL;

  const redirectUri = `${APP_URL}/api/corsair/gmail-callback`;

  // console.log("redirect url", redirectUri);

  // const plugin = await corsair.manage.plugins.get("gmail");
  const plugin = await corsair.manage.plugins.get("gmail");

  // console.log("Plugin Keys:");
  // console.log(Object.keys(plugin));

  // console.log("Plugin:");
  // console.dir(plugin, { depth: 2 });

  if (plugin.keys) {
    console.log("Plugin Keys API:");
    console.log(Object.keys(plugin.keys));
  }
  console.dir(plugin, { depth: null });

  const { url, state } = await generateOAuthUrl(corsair, "gmail", {
    tenantId: session.user.id,
    redirectUri,
  });

  // console.log("Generated OAuth URL:");
  // console.log(url);

  // console.log("OAuth URL:", url);

  const oauthUrl = new URL(url);
  // console.log("Redirect URI in OAuth URL:");
  // console.log(oauthUrl.searchParams.get("redirect_uri"));

  // console.log("State:");
  // console.log(oauthUrl.searchParams.get("state"));

  // console.log("Access Type:");
  // console.log(oauthUrl.searchParams.get("access_type"));

  // console.log("Prompt:");
  // console.log(oauthUrl.searchParams.get("prompt"));

  // console.log("Redirect URI:", oauthUrl.searchParams.get("redirect_uri"));

  const response = NextResponse.redirect(url);

  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
