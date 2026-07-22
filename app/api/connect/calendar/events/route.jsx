import { NextResponse } from "next/server";

import { headers } from "next/headers";

import { authInstance } from "../../../../../server/auth/authInstance";
import { corsair } from "../../../../../lib/corsair";

export async function GET() {
  try {
    const session = await authInstance.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const tenant = corsair.withTenant(session.user.id);

    const response = await tenant.googlecalendar.api.events.getMany({
      maxResults: 250,
      singleEvents: true,
      orderBy: "startTime",
      timeMin: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      events: response.items ?? [],
    });
  } catch (error) {
    console.error("Calendar Events Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
