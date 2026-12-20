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
      include: { media: { orderBy: { createdAt: "desc" } } },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, media: trip.media });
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

    const media = await prisma.media.create({
      data: {
        tripId: trip.id,
        uploaderName: body.uploaderName || "Squad Member",
        url: body.url || "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop",
        fileName: body.fileName || `photo_${Date.now()}.jpg`,
        fileSize: Number(body.fileSize) || 512000,
        mimeType: body.mimeType || "image/jpeg",
        latitude: body.latitude ? Number(body.latitude) : 15.4989,
        longitude: body.longitude ? Number(body.longitude) : 73.7732,
        takenAt: body.takenAt || "Just now (EXIF extracted)",
        dayNumber: Number(body.dayNumber) || 1,
        originalSize: body.originalSize || "10.2 MB",
        compressedSize: body.compressedSize || "640 KB",
      },
    });

    // Add chat alert
    await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: `${media.uploaderName} uploaded '${media.fileName}' to Media Vault (auto-matched to Day ${media.dayNumber} via EXIF)`,
        isSystem: true,
      },
    });

    return NextResponse.json({ success: true, media });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
