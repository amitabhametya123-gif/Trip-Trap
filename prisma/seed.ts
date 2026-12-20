import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding real initial data for TripTrap...");

  // Clean old records
  await prisma.vote.deleteMany();
  await prisma.itineraryStop.deleteMany();
  await prisma.dailyItinerary.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.media.deleteMany();
  await prisma.expenseSplit.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.message.deleteMany();
  await prisma.tripMember.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Real Users
  const amitabha = await prisma.user.create({
    data: {
      id: "u1",
      name: "Amitabha",
      email: "amitabha@triptrap.dev",
      avatarUrl: "AM",
      upiId: "amitabha@okhdfcbank",
    },
  });

  const priya = await prisma.user.create({
    data: {
      id: "u2",
      name: "Priya",
      email: "priya@triptrap.dev",
      avatarUrl: "PR",
      upiId: "priya@okaxis",
    },
  });

  const rohan = await prisma.user.create({
    data: {
      id: "u3",
      name: "Rohan",
      email: "rohan@triptrap.dev",
      avatarUrl: "RO",
      upiId: "rohan@ybl",
    },
  });

  const aarav = await prisma.user.create({
    data: {
      id: "u4",
      name: "Aarav",
      email: "aarav@triptrap.dev",
      avatarUrl: "AA",
      upiId: "aarav@paytm",
    },
  });

  const sneha = await prisma.user.create({
    data: {
      id: "u5",
      name: "Sneha",
      email: "sneha@triptrap.dev",
      avatarUrl: "SN",
      upiId: "sneha@okicici",
    },
  });

  // 2. Create Real Trip: GOA789
  const trip = await prisma.trip.create({
    data: {
      id: "trip-goa-789",
      groupCode: "GOA789",
      title: "Goa Monsoon Odyssey",
      description: "Squad getaway across North and South Goa: pristine beaches, Portuguese forts, scuba diving, and seafood.",
      destination: "Goa, India",
      startDate: new Date("2026-10-23T06:00:00Z"),
      endDate: new Date("2026-10-26T22:00:00Z"),
      createdById: amitabha.id,
      members: {
        create: [
          { userId: amitabha.id, role: "ORGANIZER" },
          { userId: priya.id, role: "MEMBER" },
          { userId: rohan.id, role: "MEMBER" },
          { userId: aarav.id, role: "MEMBER" },
          { userId: sneha.id, role: "MEMBER" },
        ],
      },
    },
  });

  // 3. Create Daily Itineraries (Days 1 to 4)
  const day1 = await prisma.dailyItinerary.create({
    data: {
      tripId: trip.id,
      dayNumber: 1,
      date: new Date("2026-10-23"),
      title: "Arrival & Coastal Heritage",
      stops: {
        create: [
          {
            title: "Fort Aguada Lighthouse & Ramparts",
            description: "Historic 17th-century Portuguese fortress overlooking Sinquerim beach with panoramic Arabian Sea views.",
            timeSlot: "MORNING",
            startTime: "09:30 AM",
            locationName: "Sinquerim, Candolim, Goa",
            latitude: 15.4926,
            longitude: 73.7738,
            estimatedCost: 300,
            isLocked: true,
            category: "Culture",
            orderIndex: 0,
          },
          {
            title: "Seafood Feast at Fisherman's Wharf",
            description: "Authentic Goan prawn curry, butter garlic crab, and kingfish rawa fry beside the river.",
            timeSlot: "AFTERNOON",
            startTime: "01:30 PM",
            locationName: "Panaji / Sal River",
            latitude: 15.4989,
            longitude: 73.8278,
            estimatedCost: 3500,
            isLocked: true,
            category: "Dining",
            orderIndex: 1,
          },
          {
            title: "Sunset Catamaran Cruise with Music",
            description: "Private sailboat cruise along Mandovi estuary during golden hour.",
            timeSlot: "EVENING",
            startTime: "06:00 PM",
            locationName: "Mandovi Bay Marina",
            latitude: 15.5005,
            longitude: 73.8322,
            estimatedCost: 4200,
            isLocked: false,
            category: "Adventure",
            orderIndex: 2,
          },
        ],
      },
    },
  });

  const day2 = await prisma.dailyItinerary.create({
    data: {
      tripId: trip.id,
      dayNumber: 2,
      date: new Date("2026-10-24"),
      title: "Boho Markets & Marine Adventures",
      stops: {
        create: [
          {
            title: "Anjuna Flea Market & Shack Breakfast",
            description: "Bohemian artisanal craft stalls, spices, and organic iced coffee at German Bakery.",
            timeSlot: "MORNING",
            startTime: "08:30 AM",
            locationName: "Anjuna Beach, North Goa",
            latitude: 15.5818,
            longitude: 73.7437,
            estimatedCost: 1500,
            isLocked: true,
            category: "Beach",
            orderIndex: 0,
          },
          {
            title: "Grand Island Scuba Reef Diving",
            description: "Boat excursion with certified PADI dive masters, coral reef exploration, and underwater video.",
            timeSlot: "AFTERNOON",
            startTime: "02:00 PM",
            locationName: "Grand Island, Vasco Bay",
            latitude: 15.3512,
            longitude: 73.7689,
            estimatedCost: 6500,
            isLocked: false,
            category: "Adventure",
            orderIndex: 1,
          },
          {
            title: "Dinner & Cocktails at Thalassa",
            description: "Iconic Greek open-air restaurant perched over Siolim river with sunset fire shows.",
            timeSlot: "EVENING",
            startTime: "08:30 PM",
            locationName: "Vaddy, Siolim",
            latitude: 15.6251,
            longitude: 73.7663,
            estimatedCost: 5000,
            isLocked: true,
            category: "Nightlife",
            orderIndex: 2,
          },
        ],
      },
    },
  });

  // 4. Create Real Bookings
  await prisma.booking.createMany({
    data: [
      {
        tripId: trip.id,
        type: "FLIGHT",
        provider: "IndiGo 6E-241",
        referenceNo: "6E-DEL-GOI-992",
        title: "DEL (New Delhi) → GOI (Goa Dabolim)",
        subtitle: "Non-stop • Economy Class",
        timing: "06:45 AM - 09:15 AM (2h 30m)",
        price: 32900,
        passengers: 5,
        status: "CONFIRMED",
      },
      {
        tripId: trip.id,
        type: "HOTEL",
        provider: "W Goa Resort & Spa",
        referenceNo: "W-GOA-VAGATOR",
        title: "Sea-Facing Luxury Villa (3 Bed Suites)",
        subtitle: "Vagator Beachfront, North Goa",
        timing: "Check-in: 03:00 PM • 3 Nights",
        price: 45000,
        passengers: 5,
        status: "CONFIRMED",
      },
      {
        tripId: trip.id,
        type: "TRAIN",
        provider: "IRCTC Vande Bharat (22229)",
        referenceNo: "VB-CSMT-MAO",
        title: "Mumbai CSMT → Madgaon Jn",
        subtitle: "Executive Chair Car • Scenic Western Ghats",
        timing: "05:25 AM - 01:10 PM (7h 45m)",
        price: 12450,
        passengers: 5,
        status: "CONFIRMED",
      },
    ],
  });

  // 5. Create Real Media Archive
  await prisma.media.createMany({
    data: [
      {
        tripId: trip.id,
        uploaderName: "Amitabha",
        url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop",
        fileName: "aguada_sunset_cliff.jpg",
        fileSize: 737280,
        latitude: 15.4926,
        longitude: 73.7738,
        takenAt: "Oct 23, 2026 • 05:45 PM",
        dayNumber: 1,
        originalSize: "12.4 MB",
        compressedSize: "720 KB",
      },
      {
        tripId: trip.id,
        uploaderName: "Priya",
        url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
        fileName: "anjuna_beach_shack.jpg",
        fileSize: 501760,
        latitude: 15.5818,
        longitude: 73.7437,
        takenAt: "Oct 24, 2026 • 09:15 AM",
        dayNumber: 2,
        originalSize: "8.9 MB",
        compressedSize: "490 KB",
      },
      {
        tripId: trip.id,
        uploaderName: "Rohan",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
        fileName: "mandovi_catamaran.jpg",
        fileSize: 829440,
        latitude: 15.5005,
        longitude: 73.8322,
        takenAt: "Oct 23, 2026 • 06:12 PM",
        dayNumber: 1,
        originalSize: "14.1 MB",
        compressedSize: "810 KB",
      },
      {
        tripId: trip.id,
        uploaderName: "Sneha",
        url: "https://images.unsplash.com/photo-1510414842594-a61752d5ab5a?q=80&w=1000&auto=format&fit=crop",
        fileName: "thalassa_siolim_dinner.jpg",
        fileSize: 696320,
        latitude: 15.6251,
        longitude: 73.7663,
        takenAt: "Oct 24, 2026 • 07:45 PM",
        dayNumber: 2,
        originalSize: "11.7 MB",
        compressedSize: "680 KB",
      },
    ],
  });

  // 6. Create Real Expenses & Splits
  const exp1 = await prisma.expense.create({
    data: {
      tripId: trip.id,
      payerName: "Amitabha",
      title: "IndiGo Flight Group Deposit",
      amount: 32900,
      currency: "INR",
      category: "Flights",
      date: "Oct 22, 2026",
      status: "SETTLED",
      splits: {
        create: [
          { memberName: "Amitabha", amountOwed: 6580, isPaid: true },
          { memberName: "Priya", amountOwed: 6580, isPaid: true },
          { memberName: "Rohan", amountOwed: 6580, isPaid: true },
          { memberName: "Aarav", amountOwed: 6580, isPaid: true },
          { memberName: "Sneha", amountOwed: 6580, isPaid: true },
        ],
      },
    },
  });

  const exp2 = await prisma.expense.create({
    data: {
      tripId: trip.id,
      payerName: "Priya",
      title: "Fisherman's Wharf Seafood Lunch",
      amount: 5400,
      currency: "INR",
      category: "Dining",
      date: "Oct 23, 2026",
      status: "PENDING",
      splits: {
        create: [
          { memberName: "Amitabha", amountOwed: 1080, isPaid: false },
          { memberName: "Priya", amountOwed: 1080, isPaid: true },
          { memberName: "Rohan", amountOwed: 1080, isPaid: false },
          { memberName: "Aarav", amountOwed: 1080, isPaid: false },
          { memberName: "Sneha", amountOwed: 1080, isPaid: false },
        ],
      },
    },
  });

  const exp3 = await prisma.expense.create({
    data: {
      tripId: trip.id,
      payerName: "Rohan",
      title: "Mahindra Thar 4x4 Rental (3 Days)",
      amount: 9500,
      currency: "INR",
      category: "Transit",
      date: "Oct 23, 2026",
      status: "PENDING",
      splits: {
        create: [
          { memberName: "Amitabha", amountOwed: 1900, isPaid: false },
          { memberName: "Priya", amountOwed: 1900, isPaid: false },
          { memberName: "Rohan", amountOwed: 1900, isPaid: true },
          { memberName: "Aarav", amountOwed: 1900, isPaid: false },
          { memberName: "Sneha", amountOwed: 1900, isPaid: false },
        ],
      },
    },
  });

  // 7. Create Real Chat Messages
  await prisma.message.createMany({
    data: [
      {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: "Trip 'Goa Monsoon Odyssey' initialized with 6-digit Code: GOA789",
        isSystem: true,
      },
      {
        tripId: trip.id,
        senderName: "Amitabha",
        avatar: "AM",
        content: "Welcome everyone! I locked in our IndiGo morning flights and the villa in Vagator.",
        isSystem: false,
      },
      {
        tripId: trip.id,
        senderName: "Priya",
        avatar: "PR",
        content: "Awesome! I paid for the seafood lunch at Fisherman's Wharf and added the receipt.",
        isSystem: false,
      },
      {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: "Quorum reached! 'Fort Aguada Lighthouse' locked into Day 1 Morning slot (+5 votes).",
        isSystem: true,
      },
      {
        tripId: trip.id,
        senderName: "Rohan",
        avatar: "RO",
        content: "Just picked up the red Thar from Dabolim airport. See you at the beach!",
        isSystem: false,
      },
    ],
  });

  console.log("Database seeded successfully with real TripTrap data!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
