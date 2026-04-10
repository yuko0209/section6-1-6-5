import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const achievements = await prisma.achievement.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(achievements);
}

export async function POST(req: Request) {
  const { title } = await req.json();
  const newItem = await prisma.achievement.create({
    data: { title },
  });
  return NextResponse.json(newItem);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.achievement.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
