import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const profile = await prisma.profile.findFirst();
  return NextResponse.json(profile);
}

export async function PUT(req: Request) {
  const { name, title, bio, imageUrl } = await req.json();

  const current = await prisma.profile.findFirst();
  if (!current) {
    return NextResponse.json(
      { error: "プロフィールが見つかりません" },
      { status: 404 },
    );
  }

  const updated = await prisma.profile.update({
    where: { id: current.id },
    data: {
      name,
      title,
      bio,
      // 画像は選び直したときだけ更新する（空で送られてきても消さない）
      ...(imageUrl ? { imageUrl } : {}),
    },
  });

  return NextResponse.json(updated);
}
