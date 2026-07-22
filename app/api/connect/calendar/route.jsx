import { generateOAuthUrl } from "corsair/oauth";
import { NextResponse } from "next/server";
import { corsair } from "../../../../lib/corsair";
import { authInstance } from "../../../../server/auth/authInstance";
import { headers } from "next/headers";

export async function GET(request) {
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  //   console.log("API tenant:", session.user.id);

  try {
    await corsair.manage.tenants.create({
      id: session.user.id,
    });
  } catch {
    // Tenant already exists
  }

  const APP_URL = process.env.BETTER_AUTH_URL;

  const redirectUri = `${APP_URL}/api/corsair/calendar-callback`;

  //   console.log("Redirect URL:", redirectUri);

  const plugin = await corsair.manage.plugins.get("googlecalendar");

  //   console.log("Plugin Keys:");
  //   console.log(Object.keys(plugin));

  //   console.log("Plugin:");
  //   console.dir(plugin, { depth: null });

  if (plugin.keys) {
    // console.log("Plugin Keys API:");
    // console.log(Object.keys(plugin.keys));
  }

  const { url, state } = await generateOAuthUrl(corsair, "googlecalendar", {
    tenantId: session.user.id,
    redirectUri,
  });

  //   console.log("Generated OAuth URL:");
  //   console.log(url);

  const oauthUrl = new URL(url);

  //   console.log("Redirect URI:", oauthUrl.searchParams.get("redirect_uri"));
  //   console.log("State:", oauthUrl.searchParams.get("state"));
  //   console.log("Access Type:", oauthUrl.searchParams.get("access_type"));
  //   console.log("Prompt:", oauthUrl.searchParams.get("prompt"));
  //   console.log("Cookie state:", request.cookies.get("oauth_state")?.value);
  const response = NextResponse.redirect(url);

  response.cookies.set("calendar_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
