// app/api/debug/route.ts

import { gmail } from "@corsair-dev/gmail";

export async function GET() {
  const plugin = gmail();

  console.dir(plugin, { depth: null });

  return Response.json({ ok: true });
}
