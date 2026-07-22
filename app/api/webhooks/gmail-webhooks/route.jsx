import { NextResponse } from "next/server";

export async function GET() {
  // console.log("GET webhook hit");
  return NextResponse.json({ alive: true });
}

export async function POST(req) {
  // console.log("POST webhook hit");

  const body = await req.json();

  // console.dir(body, { depth: null });

  return NextResponse.json({ ok: true });
}
