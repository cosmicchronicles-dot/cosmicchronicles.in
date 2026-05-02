import { Router, type IRouter } from "express";
import { db, subscribersTable } from "@workspace/db";
import { subscribeRequestSchema } from "@workspace/db";
import { eq } from "drizzle-orm";
import { sendNewSubscriberAlert, sendWelcomeEmail } from "../lib/mailer.js";

const router: IRouter = Router();

router.post("/subscribe", async (req, res) => {
  const parsed = subscribeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }

  const { email, name } = parsed.data;

  try {
    const existing = await db
      .select({ id: subscribersTable.id, active: subscribersTable.active })
      .from(subscribersTable)
      .where(eq(subscribersTable.email, email.toLowerCase()))
      .limit(1);

    if (existing.length > 0) {
      res.status(200).json({ message: "already_subscribed" });
      return;
    }

    await db.insert(subscribersTable).values({
      email: email.toLowerCase(),
      name: name ?? null,
      source: "website",
    });

    req.log.info({ email }, "New subscriber");
    res.status(201).json({ message: "subscribed" });

    // Fire-and-forget — don't block the response
    sendNewSubscriberAlert(email.toLowerCase(), name ?? null);
    sendWelcomeEmail(email.toLowerCase(), name ?? null);
  } catch (err) {
    req.log.error({ err }, "Subscribe error");
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

export default router;
