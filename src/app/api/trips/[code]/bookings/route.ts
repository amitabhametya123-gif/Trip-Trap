import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
      include: { bookings: { orderBy: { createdAt: "desc" } } },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, bookings: trip.bookings });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json();

    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    const booking = await prisma.booking.create({
      data: {
        tripId: trip.id,
        type: body.type || "FLIGHT",
        provider: body.provider,
        referenceNo: body.referenceNo || `TRIP-${Math.floor(1000 + Math.random() * 9000)}`,
        title: body.title,
        subtitle: body.subtitle,
        timing: body.timing,
        price: Number(body.price) || 0,
        passengers: Number(body.passengers) || 1,
        status: "CONFIRMED",
      },
    });

    // Add chat system alert
    await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: `New booking confirmed: ${booking.provider} (${booking.title}) for ₹${booking.price.toLocaleString("en-IN")}`,
        isSystem: true,
      },
    });

    return NextResponse.json({ success: true, booking });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
