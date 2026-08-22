/**
 * Real outreach send — the one piece of Phase 2i deliberately left
 * unfired. Resend's free tier (100 emails/day, 3,000/month, no cost) is
 * wired for real here, but this function is only ever called from
 * POST /api/drafts/:id/send, which requires RESEND_API_KEY to be set and a
 * verified sending domain to exist on the Resend account — neither of
 * which this session created. Until Zoher adds that key, every call fails
 * safe with a clear "not configured" error; nothing sends by accident.
 *
 * This is a hard line, not a missing feature: sending a message on
 * someone's behalf needs their explicit go-ahead for the specific send,
 * every time — not something a build task can pre-authorize.
 */
export type SendResult = { ok: true; id: string } | { ok: false; error: string };

export async function sendEmail(to: string, subject: string, body: string): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return { ok: false, error: "Email sending is not configured (RESEND_API_KEY / RESEND_FROM_EMAIL missing) — outreach infrastructure is ready, sending is deliberately not." };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, text: body }),
  });
  const data = await res.json();
  if (!res.ok) {
    return { ok: false, error: data?.message ?? "Resend request failed" };
  }
  return { ok: true, id: data.id };
}
