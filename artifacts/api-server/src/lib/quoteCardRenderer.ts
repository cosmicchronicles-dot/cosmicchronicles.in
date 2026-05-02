import { createCanvas } from "@napi-rs/canvas";

export interface RenderQuote {
  text: string;
  author: string;
  role: string;
}

function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapText(
  ctx: ReturnType<ReturnType<typeof createCanvas>["getContext"]>,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function renderQuoteCard(quote: RenderQuote): Buffer {
  const W = 1080;
  const H = 1920;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");

  // ── Background ──────────────────────────────────────────────────
  ctx.fillStyle = "#04040e";
  ctx.fillRect(0, 0, W, H);

  const gPurple = ctx.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, W * 0.85);
  gPurple.addColorStop(0, "rgba(120,40,200,0.22)");
  gPurple.addColorStop(1, "transparent");
  ctx.fillStyle = gPurple;
  ctx.fillRect(0, 0, W, H);

  const gCyan = ctx.createRadialGradient(W / 2, H * 0.88, 0, W / 2, H * 0.88, W * 0.5);
  gCyan.addColorStop(0, "rgba(6,182,212,0.09)");
  gCyan.addColorStop(1, "transparent");
  ctx.fillStyle = gCyan;
  ctx.fillRect(0, 0, W, H);

  // ── Stars ───────────────────────────────────────────────────────
  const rng = makeRng(0xdeadbeef);
  for (let i = 0; i < 140; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const r = rng() * 1.8 + 0.2;
    const a = rng() * 0.55 + 0.08;
    const hueRoll = rng();
    const color =
      hueRoll < 0.15
        ? `rgba(200,170,255,${a})`
        : hueRoll < 0.25
          ? `rgba(160,210,255,${a})`
          : `rgba(255,255,255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // ── Gradient rules ──────────────────────────────────────────────
  const drawRule = (y: number) => {
    const g = ctx.createLinearGradient(0, y, W, y);
    g.addColorStop(0, "transparent");
    g.addColorStop(0.5, "rgba(168,85,247,0.7)");
    g.addColorStop(1, "transparent");
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  };
  drawRule(200);

  // ── Top branding ────────────────────────────────────────────────
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "400 30px monospace";
  ctx.fillStyle = "rgba(168,85,247,0.85)";
  ctx.fillText("C O S M I C  C H R O N I C L E S", W / 2, 142);

  // ── Big faint quote mark ────────────────────────────────────────
  ctx.font = "700 420px serif";
  ctx.fillStyle = "rgba(168,85,247,0.055)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("\u201C", 50, 80);

  // ── Quote text ──────────────────────────────────────────────────
  const charCount = quote.text.length;
  const fontSize =
    charCount > 130 ? 54 : charCount > 90 ? 64 : charCount > 60 ? 72 : 80;
  ctx.font = `300 ${fontSize}px sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.93)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const marginX = 90;
  const maxWidth = W - marginX * 2;
  const lineHeight = fontSize * 1.52;
  const lines = wrapText(ctx, quote.text, maxWidth);
  const totalH = lines.length * lineHeight;
  const startY = H * 0.44 - totalH / 2;

  lines.forEach((line, i) => {
    ctx.fillText(line, marginX, startY + i * lineHeight);
  });

  // ── Author ──────────────────────────────────────────────────────
  const attrY = startY + totalH + 72;

  // Dash accent
  const dashGrd = ctx.createLinearGradient(marginX, attrY - 2, marginX + 120, attrY - 2);
  dashGrd.addColorStop(0, "rgba(168,85,247,0.9)");
  dashGrd.addColorStop(1, "transparent");
  ctx.strokeStyle = dashGrd;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(marginX, attrY - 2);
  ctx.lineTo(marginX + 120, attrY - 2);
  ctx.stroke();

  ctx.font = "600 56px sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(quote.author, marginX, attrY + 18);

  ctx.font = "400 32px monospace";
  ctx.fillStyle = "rgba(168,85,247,0.75)";
  ctx.fillText(quote.role, marginX, attrY + 90);

  // ── Bottom rule + handle ────────────────────────────────────────
  drawRule(H - 210);
  ctx.font = "400 34px monospace";
  ctx.fillStyle = "rgba(168,85,247,0.55)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("@cosmicchronicles.in", W / 2, H - 148);

  return canvas.toBuffer("image/png");
}
