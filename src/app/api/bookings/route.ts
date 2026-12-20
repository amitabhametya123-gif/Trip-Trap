import { NextResponse } from "next/server";
import { INITIAL_BOOKINGS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    success: true,
    bookings: INITIAL_BOOKINGS,
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    success: true,
    message: "Booking added to trip aggregator",
    booking: {
      id: `bk-${Date.now()}`,
      ...body,
      status: "CONFIRMED",
    },
  });
}
