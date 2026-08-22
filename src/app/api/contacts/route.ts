import { NextResponse } from "next/server";
import { listAllContactsWithCompany } from "@/lib/db";

export async function GET() {
  const contacts = await listAllContactsWithCompany();
  return NextResponse.json({ contacts });
}
