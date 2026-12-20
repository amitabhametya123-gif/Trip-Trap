import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateMinimalSettlements } from "@/lib/debt-simplifier";
import { ExpenseItem } from "@/lib/mock-data";

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
      include: {
        expenses: {
          include: { splits: true },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    // Format expenses for debt algorithm
    const formattedExpenses: ExpenseItem[] = trip.expenses.map((exp) => ({
      id: exp.id,
      title: exp.title,
      amount: exp.amount,
      paidBy: exp.payerName,
      date: exp.date,
      category: exp.category,
      splitWith: exp.splits.map((s) => s.memberName),
    }));

    const minimalSettlements = calculateMinimalSettlements(formattedExpenses);

    return NextResponse.json({
      success: true,
      expenses: trip.expenses,
      minimalSettlements,
      totalSpend: trip.expenses.reduce((sum, e) => sum + e.amount, 0),
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST create real expense
export async function POST(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json();
    const { title, amount, payerName, category, splitWith } = body;

    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
    });

    if (!trip) {
      return NextResponse.json({ success: false, error: "Trip not found" }, { status: 404 });
    }

    const members: string[] = Array.isArray(splitWith) && splitWith.length > 0 
      ? splitWith 
      : [payerName];

    const amountNum = Number(amount);
    const splitAmount = amountNum / members.length;

    const expense = await prisma.expense.create({
      data: {
        tripId: trip.id,
        payerName,
        title,
        amount: amountNum,
        category: category || "General",
        date: "Today",
        status: "PENDING",
        splits: {
          create: members.map((name) => ({
            memberName: name,
            amountOwed: splitAmount,
            isPaid: name === payerName,
          })),
        },
      },
      include: { splits: true },
    });

    // Add chat alert
    await prisma.message.create({
      data: {
        tripId: trip.id,
        senderName: "System",
        avatar: "⚡",
        content: `${payerName} paid ₹${amountNum.toLocaleString("en-IN")} for '${title}' (split with ${members.length} people)`,
        isSystem: true,
      },
    });

    return NextResponse.json({ success: true, expense });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT: Mark debt settled
export async function PUT(
  request: Request,
  { params }: { params: { code: string } }
) {
  try {
    const code = params.code.toUpperCase();
    const body = await request.json();
    const { from, to, amount } = body;

    const trip = await prisma.trip.findUnique({
      where: { groupCode: code },
    });

    if (trip) {
      await prisma.message.create({
        data: {
          tripId: trip.id,
          senderName: "System",
          avatar: "⚡",
          content: `Payment settled! ${from} paid ₹${Number(amount).toLocaleString("en-IN")} to ${to} via Dynamic UPI QR.`,
          isSystem: true,
        },
      });
    }

    return NextResponse.json({ success: true, message: "Settlement recorded" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
