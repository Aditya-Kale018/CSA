import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDatabase } from "@/lib/store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { db, storageMode } = await readDatabase();
  return NextResponse.json({
    session,
    storageMode,
    data: db,
  });
}
