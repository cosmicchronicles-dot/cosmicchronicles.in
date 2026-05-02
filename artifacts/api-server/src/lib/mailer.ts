import nodemailer from "nodemailer";
import { logger } from "./logger";

const NOTIFY_TO = "cosmicchronicles483@gmail.com";
const GMAIL_USER = "cosmicchronicles483@gmail.com";

function createTransport() {
  const pass = process.env["GMAIL_APP_PASSWORD"];
  if (!pass) throw new Error("GMAIL_APP_PASSWORD not set");
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass },
  });
}

export async function sendNewSubscriberAlert(email: string, name: string | null | undefined) {
  try {
    const transport = createTransport();
    const displayName = name?.trim() || "Anonymous Explorer";
    const now = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    await transport.sendMail({
      from: `"Cosmic Chronicles" <${GMAIL_USER}>`,
      to: NOTIFY_TO,
      subject: `🌌 New Subscriber — ${displayName}`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
</head>
<body style="margin:0;padding:0;background:#050510;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050510;padding:40px 20px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#0d0d1a;border-radius:16px;border:1px solid rgba(168,85,247,0.2);overflow:hidden;max-width:560px;width:100%;">

        <!-- Header bar -->
        <tr>
          <td style="background:linear-gradient(90deg,#7c3aed,#a855f7,#06b6d4);padding:4px 0;"></td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:36px 36px 28px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Mission Alert</p>
            <h1 style="margin:0 0 24px;font-size:22px;font-weight:700;color:#ffffff;line-height:1.3;">
              New subscriber joined the orbit
            </h1>

            <!-- Subscriber card -->
            <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(168,85,247,0.07);border:1px solid rgba(168,85,247,0.2);border-radius:12px;margin-bottom:28px;">
              <tr>
                <td style="padding:20px 24px;">
                  <table cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding-bottom:12px;">
                        <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Name</span><br/>
                        <span style="font-size:16px;font-weight:600;color:#ffffff;">${displayName}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding-bottom:12px;">
                        <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Email</span><br/>
                        <span style="font-size:16px;color:#e2e8f0;">${email}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#a855f7;font-family:monospace;">Subscribed At</span><br/>
                        <span style="font-size:14px;color:#94a3b8;">${now} IST</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <p style="margin:0 0 20px;font-size:14px;color:#64748b;line-height:1.6;">
              Head to your admin panel to view the full subscriber list and export as CSV.
            </p>

            <a href="https://cosmicchronicles.in/admin"
               style="display:inline-block;background:linear-gradient(90deg,#7c3aed,#a855f7);color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:12px 24px;border-radius:10px;letter-spacing:0.5px;">
              Open Admin Panel →
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:16px 36px 28px;border-top:1px solid rgba(255,255,255,0.05);">
            <p style="margin:0;font-size:11px;color:#334155;font-family:monospace;letter-spacing:1px;">
              COSMIC CHRONICLES · cosmicchronicles.in · Auto-notification
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
      text: `New subscriber!\n\nName: ${displayName}\nEmail: ${email}\nTime: ${now} IST\n\nView at: cosmicchronicles.in/admin`,
    });

    logger.info({ email }, "Subscriber alert email sent");
  } catch (err) {
    logger.error({ err }, "Failed to send subscriber alert email");
  }
}
