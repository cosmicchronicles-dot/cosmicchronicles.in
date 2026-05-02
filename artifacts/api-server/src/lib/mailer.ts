import { logger } from "./logger.js";
import { renderQuoteCard, type RenderQuote } from "./quoteCardRenderer.js";

const NOTIFY_TO = "cosmicchronicles483@gmail.com";
const RESEND_API = "https://api.resend.com/emails";

export async function sendNewSubscriberAlert(email: string, name: string | null | undefined) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) {
    logger.warn("RESEND_API_KEY not set — skipping subscriber alert email");
    return;
  }

  const displayName = name?.trim() || "Anonymous Explorer";
  const now = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr>
          <td style="padding:36px 36px 28px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Mission Alert</p>
            <h1 style="margin:0 0 24px;font-size:22px;font-weight:700;color:#ffffff;line-height:1.3;">New subscriber joined the orbit</h1>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:28px;">
              <tr><td style="padding:20px 24px;">
                <table cellpadding="0" cellspacing="0">
                  <tr><td style="padding-bottom:12px;">
                    <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Name</span><br/>
                    <span style="font-size:16px;font-weight:600;color:#ffffff;">${displayName}</span>
                  </td></tr>
                  <tr><td style="padding-bottom:12px;">
                    <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Email</span><br/>
                    <span style="font-size:16px;color:#e2e8f0;">${email}</span>
                  </td></tr>
                  <tr><td>
                    <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Subscribed At</span><br/>
                    <span style="font-size:14px;color:#94a3b8;">${now} IST</span>
                  </td></tr>
                </table>
              </td></tr>
            </table>
            <p style="margin:0 0 20px;font-size:14px;color:#64748b;line-height:1.6;">Head to your admin panel to view the full subscriber list and export as CSV.</p>
            <a href="https://cosmicchronicles.in/admin" style="display:inline-block;background:linear-gradient(90deg,#7c3aed,#a855f7);color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:12px 24px;border-radius:10px;letter-spacing:0.5px;">Open Admin Panel →</a>
          </td>
        </tr>
        <tr><td style="padding:16px 36px 28px;border-top:1px solid rgba(255,255,255,0.05);">
          <p style="margin:0;font-size:11px;color:#334155;font-family:monospace;letter-spacing:1px;">COSMIC CHRONICLES · Auto-notification</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const res = await fetch(RESEND_API, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Cosmic Chronicles <onboarding@resend.dev>",
        to: [NOTIFY_TO],
        subject: `🌌 New Subscriber — ${displayName}`,
        html,
        text: `New subscriber!\n\nName: ${displayName}\nEmail: ${email}\nTime: ${now} IST`,
      }),
    });
    if (!res.ok) throw new Error(`Resend API error ${res.status}: ${await res.text()}`);
    logger.info({ email }, "Subscriber alert email sent via Resend");
  } catch (err) {
    logger.error({ err }, "Failed to send subscriber alert email");
  }
}

export async function sendQuoteOfTheDay(quote: RenderQuote) {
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

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">
        <tr><td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td></tr>
        <tr>
          <td style="padding:36px 36px 28px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Daily Transmission</p>
            <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#ffffff;line-height:1.3;">Your Quote of the Day</h1>
            <p style="margin:0 0 28px;font-size:13px;color:#475569;">${today}</p>

            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:28px;">
              <tr><td style="padding:24px 28px;">
                <p style="margin:0 0 16px;font-size:18px;font-style:italic;color:#e2e8f0;line-height:1.65;">&ldquo;${quote.text}&rdquo;</p>
                <p style="margin:0;font-size:14px;font-weight:600;color:#ffffff;">&mdash; ${quote.author}</p>
                <p style="margin:4px 0 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#a855f7;font-family:monospace;">${quote.role}</p>
              </td></tr>
            </table>

            <p style="margin:0 0 10px;font-size:14px;color:#64748b;line-height:1.6;">
              Your Story card is attached as a PNG (1080&times;1920). Download it, open Instagram, tap the &ldquo;+&rdquo; in Stories, and select it from your gallery.
            </p>
            <p style="margin:0 0 24px;font-size:13px;color:#475569;line-height:1.6;">
              Steps: <strong style="color:#94a3b8;">Save attachment → Instagram → Your Story → Add from Camera Roll</strong>
            </p>
            <a href="https://www.instagram.com/" style="display:inline-block;background:linear-gradient(90deg,#ec4899,#a855f7,#f97316);color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:12px 24px;border-radius:10px;letter-spacing:0.5px;">Open Instagram →</a>
          </td>
        </tr>
        <tr><td style="padding:16px 36px 28px;border-top:1px solid rgba(255,255,255,0.05);">
          <p style="margin:0;font-size:11px;color:#334155;font-family:monospace;letter-spacing:1px;">COSMIC CHRONICLES · Quote of the Day · Daily at midnight IST</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const res = await fetch(RESEND_API, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Cosmic Chronicles <onboarding@resend.dev>",
        to: [NOTIFY_TO],
        subject: `🌌 Quote of the Day — ${quote.author} · ${today}`,
        html,
        text: `"${quote.text}"\n\n— ${quote.author}\n${quote.role}\n\nYour Story card (1080×1920 PNG) is attached. Save it and post to Instagram Stories!\n\n— Cosmic Chronicles`,
        attachments: [
          {
            filename: `cosmic-chronicles-qotd-${today.replace(/\s/g, "-").toLowerCase()}.png`,
            content: pngBase64,
          },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Resend API error ${res.status}: ${await res.text()}`);
    logger.info({ author: quote.author }, "QOTD email sent via Resend");
  } catch (err) {
    logger.error({ err }, "Failed to send QOTD email");
    throw err;
  }
}
