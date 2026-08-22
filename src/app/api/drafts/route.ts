import { NextResponse } from "next/server";
import { getCompany, listContacts, listDrafts, insertDraft } from "@/lib/db";
import { composeDraft } from "@/lib/draft";

export async function GET() {
  const drafts = await listDrafts();
  return NextResponse.json({ drafts });
}

/** Composes a real draft from real facts (see lib/draft.ts) and saves it as status='draft' — nothing is sent. */
export async function POST(req: Request) {
  const { companyId, contactId, signal } = await req.json();
  const company = await getCompany(companyId);
  if (!company) return NextResponse.json({ error: "Company not found" }, { status: 404 });

  const contacts = await listContacts(companyId);
  const contact = contacts.find((c) => c.id === contactId);
  if (!contact) return NextResponse.json({ error: "Contact not found" }, { status: 404 });
  if (!contact.email) return NextResponse.json({ error: "Contact has no email on file" }, { status: 400 });

  const { subject, body } = composeDraft(company, contact, signal ?? null);
  const draft = await insertDraft({
    companyId,
    contactId,
    signalId: signal?.id ?? null,
    subject,
    body,
  });

  return NextResponse.json({ draft });
}
