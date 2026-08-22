import { NextResponse } from "next/server";
import { runSignalScan, recomputeSignalScores } from "@/lib/scan";

/**
 * Scheduled version of POST /api/signals/scan, triggered by Vercel Cron
 * (see vercel.json) instead of the manual button. Vercel signs cron
 * requests with `Authorization: Bearer $CRON_SECRET` when CRON_SECRET is
 * set as a project env var — checked here so this URL can't be triggered
 * by anyone who finds it (free but not zero-cost: Google News RSS calls
 * per company on every run).
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }
  const result = await runSignalScan();
  const decay = await recomputeSignalScores();
  return NextResponse.json({ ...result, decay });
}
