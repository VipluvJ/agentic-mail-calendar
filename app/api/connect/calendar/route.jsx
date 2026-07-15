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

  try {
    await corsair.manage.tenants.create({
      id: session.user.id,
    });
  } catch {}

  const APP_URL = process.env.BETTER_AUTH_URL;
  console.log("Starting Calendar OAuth");
  const redirectUri = `${APP_URL}/api/corsair/calendar-callback`;

  console.log("redirect url", redirectUri);

  const { url, state } = await generateOAuthUrl(corsair, "googlecalendar", {
    tenantId: session.user.id,
    redirectUri,
  });

  console.log("OAuth URL:", url);

  const oauthUrl = new URL(url);

  console.log("Redirect URI:", oauthUrl.searchParams.get("redirect_uri"));

  const response = NextResponse.redirect(url);

  response.cookies.set("calendar_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
