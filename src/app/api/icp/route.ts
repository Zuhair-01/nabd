import { NextResponse } from "next/server";
import { getIcp, upsertIcp, listCompanies } from "@/lib/db";
import { computeIcpFit } from "@/lib/icp";

const VALID_REGIONS = ["MENA", "GCC", "Levant", "Global"];

export async function GET() {
  const icp = await getIcp();
  return NextResponse.json({ icp });
}

/** Saves the ICP and returns a real match count against the real company list — not a demo preview. */
export async function POST(req: Request) {
  const body = await req.json();
  const industries = Array.isArray(body.industries) ? body.industries.filter((i: unknown) => typeof i === "string") : [];
  const region = VALID_REGIONS.includes(body.region) ? body.region : "Global";
  const minHeadcount = Number.isFinite(Number(body.minHeadcount)) ? Number(body.minHeadcount) : 0;
  const maxHeadcount = Number.isFinite(Number(body.maxHeadcount)) ? Number(body.maxHeadcount) : 1000000;

  const icp = await upsertIcp({ industries, region, minHeadcount, maxHeadcount });

  const companies = await listCompanies();
  const matches = companies.filter((c) => computeIcpFit(c, icp) >= 70).length;

  return NextResponse.json({ icp, matches, totalCompanies: companies.length });
}
