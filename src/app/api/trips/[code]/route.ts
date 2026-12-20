import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();

    let trip = await prisma.trip.findUnique({
      where: { groupCode: code },
      include: {
        members: {
          include: { user: true },
        },
        itineraries: {
          include: {
            stops: {
              include: { votes: true },
              orderBy: { orderIndex: "asc" },
            },
          },
          orderBy: { dayNumber: "asc" },
        },
        bookings: {
          orderBy: { createdAt: "desc" },
        },
        media: {
          orderBy: { createdAt: "desc" },
        },
        expenses: {
          include: { splits: true },
          orderBy: { createdAt: "desc" },
        },
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    // If trip does not exist, auto-create a real trip record for this code
    if (!trip) {
      const defaultUser = await prisma.user.create({
        data: {
          name: "Organizer",
          avatarUrl: "OG",
          upiId: "organizer@upi",
        },
      });

      trip = await prisma.trip.create({
        data: {
          groupCode: code,
          title: `Trip Space #${code}`,
          destination: "Goa, India",
          startDate: new Date(),
          endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
          createdById: defaultUser.id,
          members: {
            create: [
              { userId: defaultUser.id, role: "ORGANIZER" },
            ],
          },
          itineraries: {
            create: [
              { dayNumber: 1, date: new Date(), title: "Day 1 Arrival" },
              { dayNumber: 2, date: new Date(Date.now() + 86400000), title: "Day 2 Adventure" },
              { dayNumber: 3, date: new Date(Date.now() + 172800000), title: "Day 3 Relaxation" },
            ],
          },
          messages: {
            create: [
              {
                senderName: "System",
                avatar: "⚡",
                content: `Trip Space #${code} created. Share this 6-digit code with friends!`,
                isSystem: true,
              },
            ],
          },
        },
        include: {
          members: { include: { user: true } },
          itineraries: { include: { stops: { include: { votes: true } } } },
          bookings: true,
          media: true,
          expenses: { include: { splits: true } },
          messages: true,
        },
      });
    }

    return NextResponse.json({ success: true, trip });
  } catch (error: any) {
    console.error("Error fetching trip:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Add new member to trip
export async function POST(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json().catch(() => ({}));
    const userName = body.name || "Squad Explorer";

    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    // Create user
    const newUser = await prisma.user.create({
      data: {
        name: userName,
        avatarUrl: userName.slice(0, 2).toUpperCase(),
        upiId: `${userName.toLowerCase().replace(/\s+/g, "")}@upi`,
      },
    });

    // Add to TripMember
    const member = await prisma.tripMember.create({
      data: {
        tripId: trip.id,
        userId: newUser.id,
        role: "MEMBER",
      },
      include: { user: true },
    });

    // Add system alert in chat
    await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: `${userName} joined trip #${code}!`,
        isSystem: true,
      },
    });

    return NextResponse.json({ success: true, member });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
