import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch("http://localhost:3001/profile");
  const data = await res.json();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const res = await fetch("http://localhost:3001/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data);
}
