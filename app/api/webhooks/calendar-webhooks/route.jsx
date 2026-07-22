import { NextResponse } from "next/server";

export async function POST(req) {
  // console.log("📅 Calendar notification");

  // console.log({
  //   channelId: req.headers.get("x-goog-channel-id"),
  //   resourceId: req.headers.get("x-goog-resource-id"),
  //   resourceState: req.headers.get("x-goog-resource-state"),
  //   messageNumber: req.headers.get("x-goog-message-number"),
  //   resourceUri: req.headers.get("x-goog-resource-uri"),
  // });

  return NextResponse.json({ ok: true });
}
