import { logger } from "./logger.js";
import { renderQuoteCard, type RenderQuote } from "./quoteCardRenderer.js";

const NOTIFY_TO = "cosmicchronicles483@gmail.com";
const RESEND_API = "https://api.resend.com/emails";

async function resend(payload: Record<string, unknown>) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) {
    logger.warn("RESEND_API_KEY not set — skipping email");
    return;
  }
  const res = await fetch(RESEND_API, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend API error ${res.status}: ${await res.text()}`);
}

// ─── Subscriber alert (to admin) ──────────────────────────────────────────────

export async function sendNewSubscriberAlert(email: string, name: string | null | undefined) {
  const displayName = name?.trim() || "Anonymous Explorer";
  const now = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  try {
    await resend({
      from: "Cosmic Chronicles <onboarding@resend.dev>",
      to: [NOTIFY_TO],
      subject: `🌌 New Subscriber — ${displayName}`,
      html: `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr><td style="padding:36px 36px 28px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Mission Alert</p>
          <h1 style="margin:0 0 24px;font-size:22px;font-weight:700;color:#ffffff;">New subscriber joined the orbit</h1>
          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:28px;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Name</p>
              <p style="margin:0 0 14px;font-size:16px;font-weight:600;color:#fff;">${displayName}</p>
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Email</p>
              <p style="margin:0 0 14px;font-size:16px;color:#e2e8f0;">${email}</p>
              <p style="margin:0 0 4px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Subscribed At</p>
              <p style="margin:0;font-size:14px;color:#94a3b8;">${now} IST</p>
            </td></tr>
          </table>
          <a href="https://cosmicchronicles.in/admin" style="display:inline-block;background:linear-gradient(90deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;font-size:13px;font-weight:600;padding:12px 24px;border-radius:10px;">Open Admin Panel →</a>
        </td></tr>
        <tr><td style="padding:16px 36px 28px;border-top:1px solid rgba(255,255,255,0.05);">
          <p style="margin:0;font-size:11px;color:#334155;font-family:monospace;">COSMIC CHRONICLES · Auto-notification</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`,
      text: `New subscriber!\n\nName: ${displayName}\nEmail: ${email}\nTime: ${now} IST`,
    });
    logger.info({ email }, "Subscriber alert email sent via Resend");
  } catch (err) {
    logger.error({ err }, "Failed to send subscriber alert email");
  }
}

// ─── Welcome email (to new subscriber) ────────────────────────────────────────

export async function sendWelcomeEmail(email: string, name: string | null | undefined) {
  const displayName = name?.trim() || "Explorer";
  try {
    await resend({
      from: "Cosmic Chronicles <onboarding@resend.dev>",
      to: [email],
      subject: `Welcome to the cosmos, ${displayName} 🌌`,
      html: `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr><td style="padding:40px 36px 32px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">You're in orbit</p>
          <h1 style="margin:0 0 16px;font-size:26px;font-weight:700;color:#ffffff;line-height:1.3;">Welcome to Cosmic Chronicles, ${displayName}.</h1>
          <p style="margin:0 0 28px;font-size:15px;color:#94a3b8;line-height:1.7;">
            You've just joined a growing community of curious minds who refuse to look down at their feet — we look up, out, and beyond.
          </p>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:28px;">
            <tr><td style="padding:24px 28px;">
              <p style="margin:0 0 16px;font-size:13px;font-weight:600;color:#ffffff;letter-spacing:0.5px;">WHAT TO EXPECT</p>
              <table cellpadding="0" cellspacing="0">
                ${[
                  ["🔭", "Deep dives into astrophysics — black holes, neutron stars, dark matter"],
                  ["🌌", "Cosmic stories from history's greatest scientists"],
                  ["🤖", "Where AI meets the universe — the future of space exploration"],
                  ["📡", "Real transmissions from the cosmos, decoded for curious minds"],
                ].map(([icon, text]) => `
                <tr><td style="padding-bottom:12px;">
                  <span style="font-size:16px;margin-right:10px;">${icon}</span>
                  <span style="font-size:14px;color:#94a3b8;">${text}</span>
                </td></tr>`).join("")}
              </table>
            </td></tr>
          </table>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(6,182,212,0.06);border:1px solid rgba(6,182,212,0.2);border-radius:12px;margin-bottom:32px;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 8px;font-size:15px;font-style:italic;color:#e2e8f0;line-height:1.6;">&ldquo;The cosmos is within us. We are made of star-stuff. We are a way for the universe to know itself.&rdquo;</p>
              <p style="margin:0;font-size:12px;color:#a855f7;font-family:monospace;letter-spacing:1px;">— CARL SAGAN</p>
            </td></tr>
          </table>

          <a href="https://cosmicchronicles.in" style="display:inline-block;background:linear-gradient(90deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;font-size:14px;font-weight:600;padding:14px 28px;border-radius:10px;letter-spacing:0.5px;">Explore the Universe →</a>
        </td></tr>
        <tr><td style="padding:20px 36px;border-top:1px solid rgba(255,255,255,0.05);">
          <p style="margin:0 0 6px;font-size:13px;color:#64748b;">Follow us on Instagram for daily cosmic content:</p>
          <a href="https://www.instagram.com/cosmicchronicles.in" style="font-size:13px;color:#a855f7;text-decoration:none;font-family:monospace;">@cosmicchronicles.in</a>
        </td></tr>
        <tr><td style="padding:12px 36px 24px;border-top:1px solid rgba(255,255,255,0.04);">
          <p style="margin:0;font-size:11px;color:#1e293b;font-family:monospace;">COSMIC CHRONICLES · cosmicchronicles.in</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`,
      text: `Welcome to Cosmic Chronicles, ${displayName}!\n\nYou've joined a community of curious minds exploring the universe.\n\nExpect: deep dives into astrophysics, cosmic history, and where AI meets space exploration.\n\n"The cosmos is within us. We are made of star-stuff." — Carl Sagan\n\nVisit us: https://cosmicchronicles.in\nInstagram: @cosmicchronicles.in`,
    });
    logger.info({ email }, "Welcome email sent via Resend");
  } catch (err) {
    logger.error({ err }, "Failed to send welcome email");
  }
}

// ─── Broadcast (to all subscribers) ──────────────────────────────────────────

export interface BroadcastRecipient {
  email: string;
  name: string | null;
}

export async function sendBroadcast(
  subject: string,
  message: string,
  recipients: BroadcastRecipient[]
) {
  if (recipients.length === 0) {
    logger.warn("Broadcast called with 0 recipients — skipping");
    return;
  }

  const key = process.env["RESEND_API_KEY"];
  if (!key) {
    logger.warn("RESEND_API_KEY not set — skipping broadcast");
    return;
  }

  // Convert plain text message to HTML paragraphs
  const htmlBody = message
    .split(/\n\n+/)
    .map((p) => `<p style="margin:0 0 16px;font-size:15px;color:#94a3b8;line-height:1.75;">${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");

  let sent = 0;
  let failed = 0;

  for (const recipient of recipients) {
    const displayName = recipient.name?.trim() || "Explorer";
    const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr><td style="padding:36px 36px 28px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Cosmic Chronicles</p>
          <h1 style="margin:0 0 24px;font-size:22px;font-weight:700;color:#ffffff;line-height:1.35;">Hi ${displayName},</h1>
          ${htmlBody}
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid rgba(255,255,255,0.06);margin-top:28px;padding-top:24px;">
            <tr><td>
              <a href="https://www.instagram.com/cosmicchronicles.in" style="font-size:12px;color:#a855f7;text-decoration:none;font-family:monospace;">@cosmicchronicles.in</a>
              <span style="font-size:12px;color:#334155;margin:0 8px;">·</span>
              <a href="https://cosmicchronicles.in" style="font-size:12px;color:#475569;text-decoration:none;">cosmicchronicles.in</a>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:14px 36px 22px;border-top:1px solid rgba(255,255,255,0.04);">
          <p style="margin:0;font-size:11px;color:#1e293b;font-family:monospace;">COSMIC CHRONICLES · Broadcast</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

    try {
      await resend({
        from: "Cosmic Chronicles <onboarding@resend.dev>",
        to: [recipient.email],
        subject,
        html,
        text: `Hi ${displayName},\n\n${message}\n\n— Cosmic Chronicles\n@cosmicchronicles.in · cosmicchronicles.in`,
      });
      sent++;
    } catch (err) {
      failed++;
      logger.error({ err, email: recipient.email }, "Broadcast send failed for recipient");
    }

    // 120ms pause between sends — stays well within Resend rate limits
    if (recipients.indexOf(recipient) < recipients.length - 1) {
      await new Promise((r) => setTimeout(r, 120));
    }
  }

  logger.info({ sent, failed, total: recipients.length }, "Broadcast complete");
}

// ─── Quote of the Day (to admin, with newest subscriber spotlight) ─────────────

export interface NewestSubscriber {
  name: string | null;
  email: string;
  subscribedAt: Date | string;
}

export async function sendQuoteOfTheDay(quote: RenderQuote, newest?: NewestSubscriber | null) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) {
    logger.warn("RESEND_API_KEY not set — skipping QOTD email");
    return;
  }

  const today = new Date().toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
  });

  let pngBase64: string;
  try {
    const buf = renderQuoteCard(quote);
    pngBase64 = buf.toString("base64");
  } catch (err) {
    logger.error({ err }, "Failed to render quote card PNG");
    return;
  }

  const newestBlock = newest
    ? `
      <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(6,182,212,0.06);border:1px solid rgba(6,182,212,0.25);border-radius:12px;margin-bottom:28px;">
        <tr><td style="padding:20px 24px;">
          <p style="margin:0 0 12px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#06b6d4;font-family:monospace;">⭐ Newest Crew Member</p>
          <p style="margin:0 0 4px;font-size:17px;font-weight:700;color:#ffffff;">${newest.name?.trim() || "Anonymous Explorer"}</p>
          <p style="margin:0 0 8px;font-size:14px;color:#94a3b8;">${newest.email}</p>
          <p style="margin:0;font-size:12px;color:#475569;font-family:monospace;">Joined ${new Date(newest.subscribedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST</p>
        </td></tr>
      </table>`
    : "";

  const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr><td style="padding:36px 36px 28px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Daily Transmission</p>
          <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#ffffff;">Your Quote of the Day</h1>
          <p style="margin:0 0 28px;font-size:13px;color:#475569;">${today}</p>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:24px;">
            <tr><td style="padding:24px 28px;">
              <p style="margin:0 0 16px;font-size:18px;font-style:italic;color:#e2e8f0;line-height:1.65;">&ldquo;${quote.text}&rdquo;</p>
              <p style="margin:0;font-size:14px;font-weight:600;color:#ffffff;">&mdash; ${quote.author}</p>
              <p style="margin:4px 0 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#a855f7;font-family:monospace;">${quote.role}</p>
            </td></tr>
          </table>

          ${newestBlock}

          <p style="margin:0 0 10px;font-size:14px;color:#64748b;line-height:1.6;">Your Story card (1080×1920) is attached. Download → open Instagram → add to Story → select from gallery.</p>
          <a href="https://www.instagram.com/" style="display:inline-block;background:linear-gradient(90deg,#ec4899,#a855f7,#f97316);color:#fff;text-decoration:none;font-size:13px;font-weight:600;padding:12px 24px;border-radius:10px;">Open Instagram →</a>
        </td></tr>
        <tr><td style="padding:16px 36px 28px;border-top:1px solid rgba(255,255,255,0.05);">
          <p style="margin:0;font-size:11px;color:#334155;font-family:monospace;">COSMIC CHRONICLES · Quote of the Day · Daily at midnight IST</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  try {
    await resend({
      from: "Cosmic Chronicles <onboarding@resend.dev>",
      to: [NOTIFY_TO],
      subject: `🌌 Quote of the Day — ${quote.author} · ${today}`,
      html,
      text: `"${quote.text}"\n\n— ${quote.author}\n${quote.role}\n\n${newest ? `Newest crew member: ${newest.name?.trim() || "Anonymous"} (${newest.email})\n\n` : ""}Story card (1080×1920 PNG) attached.\n\n— Cosmic Chronicles`,
      attachments: [
        {
          filename: `cosmic-chronicles-qotd-${today.replace(/\s/g, "-").toLowerCase()}.png`,
          content: pngBase64,
        },
      ],
    });
    logger.info({ author: quote.author }, "QOTD email sent via Resend");
  } catch (err) {
    logger.error({ err }, "Failed to send QOTD email");
    throw err;
  }
}
