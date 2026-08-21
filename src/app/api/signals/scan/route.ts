import { NextResponse } from "next/server";
import { runSignalScan } from "@/lib/scan";

/** Manual "Scan for signals" button on /app/live — shares runSignalScan() with the cron trigger. */
export async function POST() {
  const result = await runSignalScan();
  if (result.scannedCompanies === 0 && result.errors.length > 0) {
    return NextResponse.json({ error: result.errors[0] }, { status: 400 });
  }
  return NextResponse.json(result);
}
