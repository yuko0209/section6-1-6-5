import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const works = await prisma.work.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(works);
}

export async function POST(req: Request) {
  const { title, detail } = await req.json();
  const newItem = await prisma.work.create({
    data: { title, detail: detail || null },
  });
  return NextResponse.json(newItem);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.work.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
