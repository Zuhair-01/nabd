import { NextResponse } from "next/server";
import { getDraft, listContacts, markDraftSent, markDraftFailed } from "@/lib/db";
import { sendEmail } from "@/lib/email";

/**
 * The one deliberately-unfired action in Phase 2i — see lib/email.ts. Real
 * code, real Resend integration, but fails safe with a clear error until a
 * real provider key is configured. This route is never called by any
 * automated test/verification in this codebase; a real send needs a human
 * clicking Send in the product, not a script.
 */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const draft = await getDraft(id);
  if (!draft) return NextResponse.json({ error: "Draft not found" }, { status: 404 });
  if (draft.status === "sent") return NextResponse.json({ error: "Already sent" }, { status: 400 });

  const contacts = await listContacts(draft.companyId);
  const contact = contacts.find((c) => c.id === draft.contactId);
  if (!contact?.email) return NextResponse.json({ error: "Contact has no email on file" }, { status: 400 });

  const result = await sendEmail(contact.email, draft.subject, draft.body);
  if (!result.ok) {
    await markDraftFailed(id, result.error);
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  await markDraftSent(id);
  return NextResponse.json({ sent: true, providerId: result.id });
}
