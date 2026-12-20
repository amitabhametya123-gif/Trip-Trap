import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET itinerary days and stops
export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
      include: {
        itineraries: {
          include: {
            stops: {
              include: { votes: true },
              orderBy: { orderIndex: "asc" },
            },
          },
          orderBy: { dayNumber: "asc" },
        },
      },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, itineraries: trip.itineraries });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create a proposed stop
export async function POST(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json();

    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
      include: { itineraries: true },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    const dayNumber = Number(body.dayNumber) || 1;
    let dailyItinerary = trip.itineraries.find((i) => i.dayNumber === dayNumber);

    if (!dailyItinerary) {
      dailyItinerary = await prisma.dailyItinerary.create({
        data: {
          tripId: trip.id,
          dayNumber,
          date: new Date(),
          title: `Day ${dayNumber}`,
        },
      });
    }

    const stop = await prisma.itineraryStop.create({
      data: {
        dailyItineraryId: dailyItinerary.id,
        title: body.title,
        description: body.description || "Proposed by squad member",
        timeSlot: body.timeSlot || "MORNING",
        startTime: body.startTime || "10:00 AM",
        locationName: body.locationName || "Goa, India",
        latitude: Number(body.latitude) || 15.5,
        longitude: Number(body.longitude) || 73.8,
        estimatedCost: Number(body.estimatedCost) || 0,
        category: body.category || "Adventure",
        isLocked: false,
      },
    });

    // Add chat alert
    await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: `New stop proposed for Day ${dayNumber} ${stop.timeSlot}: '${stop.title}'`,
        isSystem: true,
      },
    });

    return NextResponse.json({ success: true, stop });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT: Cast vote or toggle lock
export async function PUT(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json();
    const { stopId, voteType, userId, userName } = body;

    const stop = await prisma.itineraryStop.findUnique({
      where: { id: stopId },
      include: { votes: true, dailyItinerary: true },
    });

    if (!stop) {
      return NextResponse.json({ success: false, error: "Stop not found" }, { status: 404 });
    }

    // Upsert vote
    const user = userId 
      ? await prisma.user.findUnique({ where: { id: userId } }) 
      : await prisma.user.findFirst();

    if (user) {
      await prisma.vote.upsert({
        where: {
          stopId_userId: {
            stopId: stop.id,
            userId: user.id,
          },
        },
        create: {
          stopId: stop.id,
          userId: user.id,
          voteType: voteType || "UPVOTE",
        },
        update: {
          voteType: voteType || "UPVOTE",
        },
      });
    }

    // Count upvotes
    const upvotesCount = await prisma.vote.count({
      where: { stopId: stop.id, voteType: "UPVOTE" },
    });

    // Quorum rule: >= 4 upvotes locks the stop
    const shouldLock = upvotesCount >= 4;

    const updatedStop = await prisma.itineraryStop.update({
      where: { id: stop.id },
      data: { isLocked: shouldLock },
      include: { votes: true },
    });

    const trip = await prisma.trip.findUnique({ where: { groupCode: code } });
    if (trip && shouldLock && !stop.isLocked) {
      await prisma.message.create({
        data: {
          tripId: trip.id,
          senderName: "System",
          avatar: "⚡",
          content: `Quorum reached! '${stop.title}' has received ${upvotesCount} upvotes and is now officially LOCKED in Day ${stop.dailyItinerary.dayNumber}.`,
          isSystem: true,
        },
      });
    }

    return NextResponse.json({ success: true, stop: updatedStop, upvotesCount, isLocked: shouldLock });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
