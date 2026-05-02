import cron from "node-cron";
import { sendQuoteOfTheDay } from "./mailer.js";
import { logger } from "./logger.js";
import { db, subscribersTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const QUOTES = [
  {
    text: "The cosmos is within us. We are made of star-stuff. We are a way for the universe to know itself.",
    author: "Carl Sagan",
    role: "Astrophysicist · Cosmos, Episode 1 (1980)",
  },
  {
    text: "Look up at the stars and not down at your feet. Try to make sense of what you see, and wonder about what makes the universe exist. Be curious.",
    author: "Stephen Hawking",
    role: "Theoretical Physicist · A Brief History of Time",
  },
  {
    text: "The first principle is that you must not fool yourself — and you are the easiest person to fool.",
    author: "Richard Feynman",
    role: "Theoretical Physicist · Nobel Laureate 1965",
  },
  {
    text: "We have peered into a new world, and have seen that it is more mysterious and more complex than we had imagined.",
    author: "Vera Rubin",
    role: "Astronomer · Pioneer of dark matter evidence, overlooked for the Nobel",
  },
  {
    text: "The simple is the seal of the true. And beauty is the splendor of truth.",
    author: "Subrahmanyan Chandrasekhar",
    role: "Astrophysicist · Nobel Laureate 1983",
  },
  {
    text: "I was just lucky enough to stumble on nature's way of sending signals across the universe.",
    author: "Jocelyn Bell Burnell",
    role: "Astrophysicist · Discovered pulsars in 1967 as a PhD student",
  },
];

export function getQuoteForDate(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86_400_000);
  return QUOTES[dayOfYear % QUOTES.length]!;
}

export async function dispatchQotd() {
  const quote = getQuoteForDate(new Date());
  logger.info({ author: quote.author }, "Dispatching Quote of the Day email");

  // Fetch the newest subscriber to spotlight in the email
  let newest: { name: string | null; email: string; subscribedAt: Date | string } | null = null;
  try {
    const rows = await db
      .select({
        name: subscribersTable.name,
        email: subscribersTable.email,
        subscribedAt: subscribersTable.subscribedAt,
      })
      .from(subscribersTable)
      .orderBy(desc(subscribersTable.subscribedAt))
      .limit(1);
    newest = rows[0] ?? null;
  } catch (err) {
    logger.warn({ err }, "Could not fetch newest subscriber for QOTD spotlight");
  }

  await sendQuoteOfTheDay(quote, newest);
}

export function startQotdCron() {
  cron.schedule("0 0 * * *", dispatchQotd, { timezone: "Asia/Kolkata" });
  logger.info("Quote-of-the-Day cron scheduled (midnight IST)");
}
