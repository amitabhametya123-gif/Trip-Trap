import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateGroupCode } from "@/lib/code-generator";

// GET all trips
export async function GET() {
  try {
    const trips = await prisma.trip.findMany({
      include: {
        members: { include: { user: true } },
        _count: {
          select: {
            bookings: true,
            expenses: true,
            media: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, trips });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create a new real trip
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, destination, startDate, endDate, organizerName } = body;

    const groupCode = generateGroupCode();

    // Find or create organizer user
    const organizer = await prisma.user.create({
      data: {
        name: organizerName || "Organizer",
        avatarUrl: (organizerName || "Organizer").slice(0, 2).toUpperCase(),
        upiId: `${(organizerName || "organizer").toLowerCase().replace(/\s+/g, "")}@upi`,
      },
    });

    const start = startDate ? new Date(startDate) : new Date();
    const end = endDate ? new Date(endDate) : new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    // Calculate duration in days (minimum 3 days)
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const dayCount = Math.max(3, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    // Create trip with organizer and daily itineraries
    const trip = await prisma.trip.create({
      data: {
        groupCode,
        title: title || `${destination || "Squad"} Adventure`,
        destination: destination || "Goa, India",
        startDate: start,
        endDate: end,
        createdById: organizer.id,
        members: {
          create: [
            {
              userId: organizer.id,
              role: "ORGANIZER",
            },
          ],
        },
        messages: {
          create: [
            {
              senderName: "System",
              avatar: "⚡",
              content: `Trip '${title || destination}' initialized with unique group code: ${groupCode}`,
              isSystem: true,
            },
          ],
        },
      },
    });

    // Create daily itineraries
    for (let day = 1; day <= dayCount; day++) {
      const dayDate = new Date(start);
      dayDate.setDate(start.getDate() + (day - 1));
      await prisma.dailyItinerary.create({
        data: {
          tripId: trip.id,
          dayNumber: day,
          date: dayDate,
          title: `Day ${day} Exploration`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      trip,
      groupCode,
    });
  } catch (error: any) {
    console.error("Error creating trip:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
