import { NextResponse } from "next/server";
import { listSignalsWithCompany } from "@/lib/db";

export async function GET() {
  const signals = await listSignalsWithCompany();
  return NextResponse.json({ signals });
}
