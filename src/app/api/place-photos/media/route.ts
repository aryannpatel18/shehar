import type { NextRequest } from "next/server";

const KEY = process.env.GOOGLE_MAPS_API_KEY;

/** Redirects to a short-lived Google image URL for one place photo, so the API key never reaches the browser. */
export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name") ?? "";
  const w = Math.min(1600, Math.max(200, Number(req.nextUrl.searchParams.get("w")) || 800));
  if (!KEY || !/^places\/[\w-]+\/photos\/[\w-]+$/.test(name)) return new Response("Not found", { status: 404 });
  const r = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=${w}&skipHttpRedirect=true`, {
    headers: { "X-Goog-Api-Key": KEY },
  });
  if (!r.ok) return new Response("Photo unavailable", { status: 502 });
  const { photoUri } = (await r.json()) as { photoUri?: string };
  if (!photoUri) return new Response("Photo unavailable", { status: 502 });
  return new Response(null, { status: 302, headers: { Location: photoUri, "Cache-Control": "private, max-age=3600" } });
}
