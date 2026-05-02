import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Instagram, ChevronLeft, ChevronRight } from "lucide-react";

export interface ShareableQuote {
  text: string;
  author: string;
  role: string;
}

interface Props {
  quotes: ShareableQuote[];
  initialIndex?: number;
  onClose: () => void;
}

// Seeded RNG so stars are the same every render
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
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

function drawCard(canvas: HTMLCanvasElement, quote: ShareableQuote) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1080;
  const H = 1920;
  canvas.width = W;
  canvas.height = H;

  // ── Background ───────────────────────────────────────────────
  ctx.fillStyle = "#04040e";
  ctx.fillRect(0, 0, W, H);

  // Purple center glow
  const gPurple = ctx.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, W * 0.85);
  gPurple.addColorStop(0, "rgba(120,40,200,0.22)");
  gPurple.addColorStop(1, "transparent");
  ctx.fillStyle = gPurple;
  ctx.fillRect(0, 0, W, H);

  // Cyan bottom glow
  const gCyan = ctx.createRadialGradient(W / 2, H * 0.88, 0, W / 2, H * 0.88, W * 0.5);
  gCyan.addColorStop(0, "rgba(6,182,212,0.09)");
  gCyan.addColorStop(1, "transparent");
  ctx.fillStyle = gCyan;
  ctx.fillRect(0, 0, W, H);

  // ── Stars ─────────────────────────────────────────────────────
  const rng = makeRng(0xdeadbeef);
  for (let i = 0; i < 140; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const r = rng() * 1.8 + 0.2;
    const a = rng() * 0.55 + 0.08;
    const hueRoll = rng();
    const color =
      hueRoll < 0.15 ? `rgba(200,170,255,${a})` :
      hueRoll < 0.25 ? `rgba(160,210,255,${a})` :
      `rgba(255,255,255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // ── Top gradient rule ─────────────────────────────────────────
  const rule = (y: number) => {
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
  rule(200);

  // ── Top branding ──────────────────────────────────────────────
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "400 30px 'Space Mono', monospace";
  ctx.fillStyle = "rgba(168,85,247,0.85)";
  ctx.fillText("C O S M I C  C H R O N I C L E S", W / 2, 142);

  // ── Giant decorative quote mark ───────────────────────────────
  ctx.font = "700 420px Georgia, serif";
  ctx.fillStyle = "rgba(168,85,247,0.055)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("\u201C", 50, 80);

  // ── Quote text ────────────────────────────────────────────────
  const charCount = quote.text.length;
  const fontSize = charCount > 130 ? 54 : charCount > 90 ? 64 : charCount > 60 ? 72 : 80;
  ctx.font = `300 ${fontSize}px Outfit, sans-serif`;
  ctx.fillStyle = "rgba(255,255,255,0.93)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const marginX = 90;
  const maxWidth = W - marginX * 2;
  const lineHeight = fontSize * 1.52;
  const lines = wrapText(ctx, quote.text, maxWidth);
  const totalH = lines.length * lineHeight;

  // Vertical center of quote block (slightly above geometric center)
  const blockCenterY = H * 0.44;
  const startY = blockCenterY - totalH / 2;

  lines.forEach((line, i) => {
    ctx.fillText(line, marginX, startY + i * lineHeight);
  });

  // ── Author ────────────────────────────────────────────────────
  const attrY = startY + totalH + 72;

  // Small dash accent
  const dashGrd = ctx.createLinearGradient(marginX, attrY - 2, marginX + 120, attrY - 2);
  dashGrd.addColorStop(0, "rgba(168,85,247,0.9)");
  dashGrd.addColorStop(1, "transparent");
  ctx.strokeStyle = dashGrd;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(marginX, attrY - 2);
  ctx.lineTo(marginX + 120, attrY - 2);
  ctx.stroke();

  ctx.font = "600 56px Outfit, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(quote.author, marginX, attrY + 18);

  ctx.font = "400 32px 'Space Mono', monospace";
  ctx.fillStyle = "rgba(168,85,247,0.75)";
  ctx.fillText(quote.role, marginX, attrY + 90);

  // ── Bottom rule + handle ──────────────────────────────────────
  rule(H - 210);
  ctx.font = "400 34px 'Space Mono', monospace";
  ctx.fillStyle = "rgba(168,85,247,0.55)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("@cosmicchronicles.in", W / 2, H - 148);
}

export default function QuoteShareModal({ quotes, initialIndex = 0, onClose }: Props) {
  const [idx, setIdx] = useState(initialIndex);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);

  const quote = quotes[idx];

  // Draw to offscreen 1080×1920 canvas, then scale-copy to preview canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    const preview = canvasRef.current;

    // Create offscreen canvas at full resolution
    if (!offscreenRef.current) offscreenRef.current = document.createElement("canvas");
    const offscreen = offscreenRef.current;

    // Wait for fonts
    document.fonts.ready.then(() => {
      drawCard(offscreen, quote);

      // Scale-copy to preview
      const PW = preview.width;
      const PH = preview.height;
      const pCtx = preview.getContext("2d");
      if (!pCtx) return;
      pCtx.clearRect(0, 0, PW, PH);
      pCtx.drawImage(offscreen, 0, 0, PW, PH);
    });
  }, [quote]);

  const handleDownload = () => {
    if (!offscreenRef.current) return;
    offscreenRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cosmic-chronicles-${quote.author.toLowerCase().replace(/\s/g, "-")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  const handleOpenInstagram = () => {
    // Try mobile deep link first; fall back to web
    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = "instagram://story-camera";
      setTimeout(() => { window.open("https://www.instagram.com/", "_blank"); }, 1200);
    } else {
      window.open("https://www.instagram.com/", "_blank");
    }
  };

  const handleCopyText = async () => {
    await navigator.clipboard.writeText(`"${quote.text}"\n\n— ${quote.author}\n\n@cosmicchronicles.in`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const prev = () => setIdx((i) => (i - 1 + quotes.length) % quotes.length);
  const next = () => setIdx((i) => (i + 1) % quotes.length);

  // Preview dimensions: 9:16 ratio
  const PREVIEW_W = 270;
  const PREVIEW_H = 480;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.35, ease: [0.03, 0.98, 0.52, 0.99] }}
          className="relative z-10 flex flex-col items-center gap-5 max-w-sm w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">Instagram Story Card</p>
              <p className="text-sm font-semibold text-white mt-0.5">Download &amp; Share</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Card preview with nav arrows */}
          <div className="relative flex items-center gap-3">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>

            <div
              className="rounded-xl overflow-hidden border border-white/15 shadow-2xl"
              style={{ width: PREVIEW_W, height: PREVIEW_H }}
            >
              <canvas
                ref={canvasRef}
                width={PREVIEW_W}
                height={PREVIEW_H}
                className="block w-full h-full"
              />
            </div>

            <button
              onClick={next}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Dot picker */}
          <div className="flex items-center gap-1.5">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === idx ? "w-5 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-white/20 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          {/* Action buttons */}
          <div className="w-full flex flex-col gap-2.5">
            <button
              onClick={handleDownload}
              className="group w-full relative inline-flex items-center justify-center gap-2.5 rounded-xl overflow-hidden py-3.5 font-semibold text-white"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary" />
              <span className="absolute inset-0 bg-gradient-to-r from-secondary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <Download className="relative w-4 h-4" />
              <span className="relative">Download PNG (1080×1920)</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleOpenInstagram}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/40 hover:bg-pink-500/10 py-3 text-sm font-semibold text-white transition-all"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                Open Instagram
              </button>
              <button
                onClick={handleCopyText}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/5 py-3 text-sm font-semibold text-white transition-all"
              >
                {copied ? (
                  <><span className="text-green-400 text-xs">✓</span> Copied!</>
                ) : (
                  <><span className="text-primary text-base leading-none">"</span> Copy Text</>
                )}
              </button>
            </div>
          </div>

          <p className="font-mono text-[10px] text-white/25 uppercase tracking-widest text-center">
            Download → open Instagram → add to Story → select from gallery
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
