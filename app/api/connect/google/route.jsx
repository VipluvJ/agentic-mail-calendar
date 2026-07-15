import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { authInstance } from "../../../../server/auth/authInstance";
import { corsair } from "../../../../lib/corsair";
import { ensureTenantReady } from "../../../../server/setup/ensureTenantReady";

export async function GET() {
  console.log(">>> /api/connect/google hit");
  const session = await authInstance.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL("/", process.env.BETTER_AUTH_URL));
  }

  const tenant = corsair.withTenant(session.user.id);

  const status = await client.connectionStatus.get({
    tenantId: session.user.id,
  });

  console.log(status);

  const gmailConnected = status.gmail === "connected";
  const calendarConnected = status.googlecalendar === "connected";

  //   try {
  //     const token = await tenant.gmail.keys.get_access_token();
  //     const expiresAt = await tenant.gmail.keys.get_expires_at();

  //     console.log({
  //       token,
  //       expiresAt,
  //       now: Math.floor(Date.now() / 1000),
  //     });

  //     console.log("Token:", token);
  //     gmailConnected = !!token;
  //   } catch (e) {
  //     console.error("Full Gmail error:", e);
  //     gmailConnected = false;
  //   }

  //   console.log("After Gmail check:", gmailConnected);

  //   try {
  //     await tenant.gmail.keys.get_access_token();
  //     gmailConnected = true;
  //   } catch {}

  try {
    const token = await tenant.googlecalendar.keys.get_access_token();

    console.log("Calendar token:", token);

    // calendarConnected = !!token;
  } catch (e) {
    console.error("Calendar check failed:");
    console.error(e);

    // calendarConnected = false;
  }

  console.log({
    gmailConnected,
    calendarConnected,
  });

  //   if (!gmailConnected) {
  //     return NextResponse.redirect(
  //       new URL("/api/connect/gmail", process.env.BETTER_AUTH_URL),
  //     );
  //   }
  if (!gmailConnected) {
    console.log("Redirecting to Gmail connect...");
    return NextResponse.redirect(
      new URL("/api/connect/gmail", process.env.BETTER_AUTH_URL),
    );
  }

  console.log("Skipped Gmail redirect");

  if (!calendarConnected) {
    return NextResponse.redirect(
      new URL("/api/connect/calendar", process.env.BETTER_AUTH_URL),
    );
  }

  await ensureTenantReady(session.user.id);

  console.log("➡ Redirecting to Dashboard");
  return NextResponse.redirect(
    new URL("/betterAuth/dashboard", process.env.BETTER_AUTH_URL),
  );
}
