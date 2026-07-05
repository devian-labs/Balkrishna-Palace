import { NextResponse } from "next/server";
import { checkAvailability } from "@/lib/ezee";
import { validateStay } from "@/lib/pricing";
import type { AvailabilityRequest } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: AvailabilityRequest;
  try {
    body = (await request.json()) as AvailabilityRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const req: AvailabilityRequest = {
    checkIn: String(body.checkIn ?? ""),
    checkOut: String(body.checkOut ?? ""),
    adults: Number(body.adults ?? 0),
    children: Number(body.children ?? 0),
  };

  const error = validateStay(req);
  if (error) return NextResponse.json({ error }, { status: 400 });

  try {
    const rooms = await checkAvailability(req);
    return NextResponse.json({ rooms });
  } catch (err) {
    console.error("[availability]", err);
    return NextResponse.json(
      { error: "Could not fetch availability. Please try again." },
      { status: 502 },
    );
  }
}
