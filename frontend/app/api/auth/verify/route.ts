import { NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  const { token } = await req.json();

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    return NextResponse.json({ uid: decoded.uid });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
