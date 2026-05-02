import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { db, subscribersTable } from "@workspace/db";
import { createHmac } from "crypto";
import { desc, ilike, or, eq } from "drizzle-orm";
import { dispatchQotd } from "../lib/quoteCron.js";
import { sendBroadcast } from "../lib/mailer.js";

const router: IRouter = Router();

function getAdminToken(): string {
  const secret = process.env["SESSION_SECRET"];
  const password = process.env["ADMIN_PASSWORD"];
  if (!secret || !password) throw new Error("Admin credentials not configured");
  return createHmac("sha256", secret).update(password).digest("hex");
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers["authorization"];
  if (!auth?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const token = auth.slice(7);
  try {
    const expected = getAdminToken();
    if (token !== expected) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }
    next();
  } catch {
    res.status(500).json({ error: "Admin not configured" });
  }
}

// POST /api/admin/login
router.post("/admin/login", (req: Request, res: Response): void => {
  const { password } = req.body as { password?: string };
  if (!password) {
    res.status(400).json({ error: "Password required" });
    return;
  }
  const adminPassword = process.env["ADMIN_PASSWORD"];
  if (!adminPassword) {
    res.status(503).json({ error: "Admin not configured" });
    return;
  }
  if (password !== adminPassword) {
    res.status(401).json({ error: "Incorrect password" });
    return;
  }
  try {
    const token = getAdminToken();
    req.log.info("Admin login");
    res.json({ token });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/admin/subscribers
router.get("/admin/subscribers", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const rows = await db
      .select()
      .from(subscribersTable)
      .orderBy(desc(subscribersTable.subscribedAt));
    res.json({ subscribers: rows, total: rows.length });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch subscribers");
    res.status(500).json({ error: "Failed to fetch subscribers" });
  }
});

// GET /api/admin/subscribers/search?q=
router.get("/admin/subscribers/search", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const q = String(req.query["q"] ?? "").trim();
  if (!q) {
    const rows = await db.select().from(subscribersTable).orderBy(desc(subscribersTable.subscribedAt));
    res.json({ subscribers: rows, total: rows.length });
    return;
  }
  try {
    const pattern = `%${q}%`;
    const rows = await db
      .select()
      .from(subscribersTable)
      .where(or(ilike(subscribersTable.email, pattern), ilike(subscribersTable.name, pattern)))
      .orderBy(desc(subscribersTable.subscribedAt));
    res.json({ subscribers: rows, total: rows.length });
  } catch (err) {
    req.log.error({ err }, "Search error");
    res.status(500).json({ error: "Search failed" });
  }
});

// DELETE /api/admin/subscribers/:id
router.delete("/admin/subscribers/:id", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params["id"]);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    await db.delete(subscribersTable).where(eq(subscribersTable.id, id));
    req.log.info({ id }, "Subscriber deleted");
    res.json({ message: "deleted" });
  } catch (err) {
    req.log.error({ err }, "Delete error");
    res.status(500).json({ error: "Delete failed" });
  }
});

// POST /api/admin/broadcast
router.post("/admin/broadcast", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  const { subject, message } = req.body as { subject?: string; message?: string };
  if (!subject?.trim() || !message?.trim()) {
    res.status(400).json({ error: "Subject and message are required" });
    return;
  }
  if (subject.length > 120) {
    res.status(400).json({ error: "Subject too long (max 120 chars)" });
    return;
  }
  if (message.length > 6000) {
    res.status(400).json({ error: "Message too long (max 6000 chars)" });
    return;
  }

  let recipients: { email: string; name: string | null }[] = [];
  try {
    recipients = await db
      .select({ email: subscribersTable.email, name: subscribersTable.name })
      .from(subscribersTable)
      .orderBy(desc(subscribersTable.subscribedAt));
  } catch (err) {
    req.log.error({ err }, "Failed to fetch subscribers for broadcast");
    res.status(500).json({ error: "Could not load subscribers" });
    return;
  }

  // Respond immediately — sending happens in the background
  req.log.info({ subject, recipientCount: recipients.length }, "Broadcast queued");
  res.json({ message: "broadcast_queued", recipientCount: recipients.length });

  // Fire-and-forget — never blocks the response
  sendBroadcast(subject.trim(), message.trim(), recipients).catch((err) => {
    req.log.error({ err }, "Broadcast background send error");
  });
});

// POST /api/admin/send-qotd  — manual trigger for testing
router.post("/admin/send-qotd", requireAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await dispatchQotd();
    req.log.info("QOTD email manually triggered");
    res.json({ message: "Quote of the Day email sent" });
  } catch (err) {
    req.log.error({ err }, "Failed to send QOTD email");
    res.status(500).json({ error: "Failed to send QOTD email" });
  }
});

export default router;
