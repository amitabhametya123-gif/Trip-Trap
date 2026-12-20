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
      include: {
        messages: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, messages: trip.messages });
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

    const message = await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: body.senderName || "You (Member)",
        avatar: (body.senderName || "ME").slice(0, 2).toUpperCase(),
        content: body.content,
        isSystem: Boolean(body.isSystem),
      },
    });

    return NextResponse.json({ success: true, message });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
