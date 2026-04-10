import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const skills = await prisma.skill.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(skills);
}

export async function POST(req: Request) {
  const { name } = await req.json();
  const newItem = await prisma.skill.create({
    data: { name },
  });
  return NextResponse.json(newItem);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.skill.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
