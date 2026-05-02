import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { motion, useScroll, useTransform, useSpring, animate, useInView } from "framer-motion";
import { ExternalLink, Eye, Users, ChevronDown, Instagram, Facebook, ArrowUpRight, Mail, Quote, Send, Play, Telescope, Atom, Share2 } from "lucide-react";
import StarField from "../components/StarField";
import CosmicCursor from "../components/CosmicCursor";
import DeepSpaceTerminal from "../components/DeepSpaceTerminal";
const QuoteShareModal = lazy(() => import("../components/QuoteShareModal"));
import heroAstronaut from "@assets/IMG-20260427-WA0008_1777236041735.jpg";
import brandedAstronaut from "@assets/IMG-20260427-WA0006_1777236041670.jpg";
import blackHoleClose from "@assets/IMG_20260427_020652_1777236041892.jpg";
import astronautDrift from "@assets/IMG-20260427-WA0009_1777236041769.jpg";
import astronautApproach from "@assets/IMG-20260427-WA0005_1777236041802.jpg";
import helmetReflection from "@assets/IMG_20260427_020629_1777236041848.jpg";
import introVideo from "@assets/VID-20260419-WA0033(1)_1777236102754.mp4";

// ─── UPDATE THIS to feature any YouTube video ───────────────────────────────
// Paste your YouTube URL, e.g. https://www.youtube.com/watch?v=XXXXXXXXXXX
// and copy the video ID (the part after "v=") into FEATURED_VIDEO.id below.
const FEATURED_VIDEO = {
  id: "e-P5IFTqB98",                   // ← replace with your video ID
  title: "Black Holes Explained — From Birth to Death",
  description: "How do black holes form, grow, and eventually die? A cinematic deep-dive into the most extreme objects in the known universe — and what happens when they finally run out of energy.",
  channel: "Cosmic Chronicles",
};
// ─────────────────────────────────────────────────────────────────────────────

const INSTAGRAM_URL = "https://www.instagram.com/cosmicchronicles.in?igsh=MXU3djhsYWxqaWpldw==";
const FACEBOOK_URL = "https://www.facebook.com/share/18WesKetYe/";
const EMAIL = "cosmicchronicles483@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=Collaboration%20%E2%80%94%20Cosmic%20Chronicles&body=Hi%20Cosmic%20Chronicles%20team%2C%0A%0AI%27d%20like%20to%20connect%20regarding%3A%20`;

const CONCEPTS = [
  {
    symbol: "⏳",
    tag: "Special & General Relativity",
    title: "Time Dilation",
    hook: "Time isn't the same for everyone.",
    body: "Einstein shattered our common sense: the faster you move, the slower time flows for you. An astronaut orbiting just above the event horizon of a massive black hole for a single hour could return to Earth to find a century has passed — as depicted, with real physics, in Interstellar. Gravity bends time the same way it bends space. Your clock on a mountain ticks faster than one in a valley — GPS satellites have to correct for this effect every single day or navigation errors would compound by kilometres. Time is not a universal drumbeat. It is elastic, personal, and relative to where you stand in the cosmos.",
    accent: "from-amber-500/20 to-orange-600/10",
    border: "hover:border-amber-500/50",
    iconColor: "text-amber-400",
  },
  {
    symbol: "🌌",
    tag: "Quantum Mechanics & Cosmology",
    title: "Multiverse Theory",
    hook: "There may be infinite versions of you.",
    body: "Every quantum decision point — every particle that could go left or right — may spawn an entirely new universe where the other outcome played out. Not metaphor. Not science fiction. Some of the most serious physicists on Earth believe there are infinite parallel realities branching off every fraction of a second. A universe where you took the other job. A universe where life never started on Earth at all. The Many-Worlds interpretation says none of those possibilities are ever destroyed — they just happen elsewhere.",
    accent: "from-violet-500/20 to-indigo-600/10",
    border: "hover:border-violet-500/50",
    iconColor: "text-violet-400",
  },
  {
    symbol: "🧠",
    tag: "Philosophy of Physics",
    title: "Simulation Hypothesis",
    hook: "What if reality is running on code?",
    body: "If a civilization ever builds a computer powerful enough to simulate conscious minds, they will almost certainly run billions of such simulations. Philosopher Nick Bostrom's 2003 trilemma says at least one must be true: either all civilizations die before reaching that stage, or they choose not to simulate, or we are almost certainly already in a simulation. He presented this as a logical structure — not a certainty, but an argument that cannot easily be dismissed. Elon Musk has said the odds of us living in base reality are one in billions. The quantum world only resolves when measured — as if the universe renders only what is observed.",
    accent: "from-cyan-500/20 to-sky-600/10",
    border: "hover:border-cyan-500/50",
    iconColor: "text-cyan-400",
  },
  {
    symbol: "👽",
    tag: "Astrobiology & SETI",
    title: "The Fermi Paradox",
    hook: "The universe is 13.8 billion years old. Where is everyone?",
    body: "Our galaxy alone contains 400 billion stars, millions of which are older than our Sun with Earth-like planets in the habitable zone. The math screams that intelligent life should be everywhere. Yet we have found precisely zero signals, zero visitors, zero signs. This is the Fermi Paradox — the terrifying silence of a universe that should be loud. Either life is unimaginably rare (and we are cosmically alone), or advanced civilizations hit a Great Filter that destroys them before they can reach the stars. The worst possibility: the filter is still ahead of us.",
    accent: "from-green-500/20 to-emerald-600/10",
    border: "hover:border-green-500/50",
    iconColor: "text-green-400",
  },
  {
    symbol: "🕳️",
    tag: "Quantum Gravity · Unsolved",
    title: "The Black Hole Information Paradox",
    hook: "Nothing escapes a black hole — except the question it leaves behind.",
    body: "When matter falls past the event horizon, all the information encoded in it — every atom, every quantum state — appears to vanish. But quantum mechanics has an ironclad rule: information cannot be destroyed. Stephen Hawking showed that black holes slowly evaporate via thermal radiation, but that radiation is random — it carries no information out. So where does it go? In 1981 Hawking declared information is lost forever. Leonard Susskind disagreed. Their decades-long dispute — Susskind called it the Black Hole War — ended in 2004 when Hawking publicly conceded. The leading resolution: information is encoded as a 2D hologram on the event horizon and eventually returned, scrambled, in the outgoing radiation. The paradox is still not fully resolved. It may be the deepest question in all of physics.",
    accent: "from-rose-500/20 to-pink-600/10",
    border: "hover:border-rose-500/50",
    iconColor: "text-rose-400",
  },
];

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

function FloatingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group"
          aria-label="Cosmic Chronicles — back to top"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-foreground/90 group-hover:text-primary transition-colors">
            Cosmic Chronicles
          </span>
        </a>

        <nav className="flex items-center gap-2 md:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Instagram in a new tab"
            className="group relative flex items-center justify-center h-9 w-9 md:h-10 md:w-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Instagram className="relative w-4 h-4 md:w-[18px] md:h-[18px] text-white" />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Facebook in a new tab"
            className="group relative flex items-center justify-center h-9 w-9 md:h-10 md:w-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Facebook className="relative w-4 h-4 md:w-[18px] md:h-[18px] text-white" />
          </a>

          <a
            href={MAILTO}
            aria-label={`Email ${EMAIL} for collaboration`}
            className="group relative ml-1 md:ml-2 inline-flex items-center gap-2 h-9 md:h-10 pl-3 md:pl-4 pr-3 md:pr-5 rounded-full overflow-hidden border border-primary/40 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 hover:border-primary/80 transition-all cosmic-glow"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-70 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
            </span>
            <Mail className="relative w-3.5 h-3.5 md:w-4 md:h-4 text-white" />
            <span className="relative font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-white">
              Email
            </span>
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-primary via-fuchsia-400 to-secondary pointer-events-none"
    />
  );
}

const MARQUEE_ITEMS = [
  "Time Dilation", "Multiverse Theory", "Black Hole Paradox",
  "Simulation Hypothesis", "Fermi Paradox", "Dark Matter",
  "Hawking Radiation", "Event Horizon", "Quantum Entanglement",
  "Spacetime Curvature", "Neutron Stars", "Dark Energy",
  "Holographic Principle", "Wormholes", "Singularity",
];

function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative w-full overflow-hidden border-y border-white/8 bg-white/[0.02] py-4">
      <div className="marquee-track flex gap-0 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground/80">
              {item}
            </span>
            <span className="text-primary/40 text-xs">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function TiltCard({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / (rect.height / 2)) * -5;
    const ry = ((e.clientX - cx) / (rect.width / 2)) * 5;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.012,1.012,1.012)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transition: "transform 0.35s cubic-bezier(0.03,0.98,0.52,0.99)", transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current || !ref.current) return;
    hasRun.current = true;
    const el = ref.current;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate(v) {
        el.textContent = `${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}

type SubscribeState = "idle" | "loading" | "success" | "already" | "error";

function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<SubscribeState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), name: name.trim() || undefined }),
      });
      const data = await res.json();
      if (res.status === 201) setState("success");
      else if (res.status === 200 && data.message === "already_subscribed") setState("already");
      else { setState("error"); setErrorMsg(data.error ?? "Something went wrong."); }
    } catch {
      setState("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <section className="relative py-32 md:py-40 z-10 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none opacity-[0.07] bg-[radial-gradient(ellipse_at_bottom,#a855f7,transparent_60%)]" />

      <div className="container relative px-4 md:px-6 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <span className="h-px w-10 bg-primary/40" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Mission Briefing</span>
            <span className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Subscribe to the Universe
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
            Get the deepest space stories, concept breakdowns, and new releases delivered directly to you. No noise — only cosmos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {state === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-primary/30 bg-primary/5 px-8 py-10 backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">🌌</div>
              <h3 className="text-2xl font-bold mb-2">You're in the orbit.</h3>
              <p className="text-muted-foreground">Welcome to Cosmic Chronicles. Expect the extraordinary.</p>
            </motion.div>
          ) : state === "already" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 px-8 py-10 backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">✦</div>
              <h3 className="text-2xl font-bold mb-2">Already aboard.</h3>
              <p className="text-muted-foreground">This email is already part of the mission. See you in the cosmos.</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 md:p-8 text-left"
              style={{ boxShadow: "0 0 60px rgba(168,85,247,0.05)" }}
            >
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1 flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    Name <span className="text-white/20">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Explorer"
                    maxLength={80}
                    className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>
                <div className="flex-[1.4] flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@universe.com"
                    required
                    className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                  />
                </div>
              </div>

              {state === "error" && (
                <p className="text-sm text-rose-400 mb-4 font-mono">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={state === "loading" || !email.trim()}
                className="group w-full relative inline-flex items-center justify-center gap-3 rounded-xl overflow-hidden py-4 font-bold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary" />
                <span className="absolute inset-0 bg-gradient-to-r from-secondary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <span className="relative flex items-center gap-2.5">
                  {state === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Transmitting…
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4" />
                      Join the Mission
                    </>
                  )}
                </span>
              </button>

              <p className="mt-4 text-center font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest">
                No spam · Unsubscribe any time · Pure cosmos
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [shareIdx, setShareIdx] = useState<number | null>(null);

  return (
    <main id="top" className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <ScrollProgressBar />
      <CosmicCursor />
      <StarField />
      <FloatingHeader />
      {shareIdx !== null && (
        <Suspense fallback={null}>
          <QuoteShareModal
            quotes={QUOTES}
            initialIndex={shareIdx}
            onClose={() => setShareIdx(null)}
          />
        </Suspense>
      )}

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: yBg, opacity: opacityHero }}
          className="absolute inset-0 z-0"
        >
          <video
            src={introVideo}
            poster={heroAstronaut}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />
          <div className="absolute inset-0 bg-background/15" />
        </motion.div>

        <div className="relative z-10 container px-4 md:px-6 flex flex-col items-center text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-mono text-sm md:text-base text-primary uppercase tracking-[0.3em] mb-4"
          >
            Cosmic Chronicles
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight mb-6"
          >
            Beyond <span className="cosmic-gradient-text">Space</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto italic"
          >
            ..... beyond understanding.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-12 text-muted-foreground"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* Intro / The Universe Unveiled */}
      <section className="relative py-32 md:py-48 z-10 border-t border-white/5 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Where ancient light meets a new kind of intelligence.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 font-light leading-relaxed">
                From the violence of a singularity to the impossible beauty of a galaxy 13 billion light years away, we visualize the theoretical and the unimaginable. We dive past the Schwarzschild radius into the heart of black holes, explore quantum entanglement, and question the holographic principle.
              </p>
              <a href="https://cosmicchronicles.in" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-primary hover:text-white transition-colors cosmic-glow">
                Join the Journey <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2 }}
              className="relative aspect-square rounded-2xl overflow-hidden border border-white/10"
            >
              <img src={blackHoleClose} alt="Black hole accretion disk" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mind-Bending Concepts */}
      <section className="relative py-32 md:py-48 z-10 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(ellipse_at_top_left,#a855f7,transparent_50%),radial-gradient(ellipse_at_bottom_right,#f97316,transparent_50%)]" />
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">The Deep End</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Concepts That Break Your Brain</h2>
            <p className="text-lg text-muted-foreground">Five ideas from the frontier of physics and cosmology that will make you question everything you think you know about reality.</p>
          </motion.div>

          <div className="flex flex-col gap-6 max-w-4xl mx-auto">
            {CONCEPTS.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.07 }}
              >
                <TiltCard
                  className={`group relative rounded-2xl border border-white/10 bg-gradient-to-br ${c.accent} ${c.border} transition-colors duration-500 overflow-hidden p-7 md:p-10`}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
                  <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                    <div className="flex-shrink-0 flex flex-col items-center gap-3">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-3xl">
                        {c.symbol}
                      </div>
                      <span className={`font-mono text-[10px] tabular-nums ${c.iconColor} opacity-60`}>
                        {String(i + 1).padStart(2, "0")}&thinsp;/&thinsp;{String(CONCEPTS.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className={`font-mono text-[10px] uppercase tracking-[0.3em] ${c.iconColor}`}>{c.tag}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">{c.title}</h3>
                      <p className="text-base md:text-lg font-semibold text-foreground/80 mb-4 italic">{c.hook}</p>
                      <p className="text-base text-muted-foreground leading-relaxed">{c.body}</p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DeepSpaceTerminal />

      {/* Topics / The Matrix */}
      <section className="relative py-32 md:py-48 z-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src="/images/spacetime.png" alt="Spacetime Grid" className="w-full h-full object-cover opacity-20" />
           <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>
        <div className="container relative z-10 px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">The Fabric of Reality</h2>
            <p className="text-xl text-muted-foreground">Is time truly relative? Does information survive a black hole? We break down the hardest questions in astrophysics into visceral visual experiences.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Spacetime Curvature", desc: "Gravity isn't a force — it is the curvature of spacetime caused by mass and energy, as described by Einstein's general relativity." },
              { title: "Holographic Principle", desc: "A theory by 't Hooft and Susskind: all the information inside a volume of space may be encoded on its 2D boundary surface — like a cosmic hologram." },
              { title: "Event Horizon", desc: "The point of no return around a black hole. Beyond it, not even light escapes — and the known laws of physics break down at the singularity within." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
              >
                <div className="text-primary font-mono text-sm mb-4">0{i+1}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery / Transmissions */}
      <section className="relative py-32 z-10 bg-background border-t border-white/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Transmissions from the Void</h2>
            <p className="text-lg text-muted-foreground">Follow the journey across the cosmos. New visuals, theories, and discoveries every week.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Cosmic Chronicles on Instagram"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ y: -6 }}
              className="group relative block rounded-2xl overflow-hidden border border-white/10 p-10 md:p-12 bg-gradient-to-br from-[#3a0a4a] via-[#831843] to-[#c2410c] transition-shadow hover:shadow-[0_20px_80px_-20px_rgba(236,72,153,0.6)]"
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-pink-500 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-orange-400 blur-3xl" />
              </div>
              <div className="relative flex flex-col h-full min-h-[220px]">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <Instagram className="w-7 h-7 text-white" />
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                <p className="font-mono text-xs text-white/60 uppercase tracking-[0.2em] mb-2">Instagram</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">@cosmicchronicles.in</h3>
                <p className="text-white/70">Daily cosmic visuals, deep-space art, and astrophysics breakdowns.</p>
              </div>
            </motion.a>

            <motion.a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Cosmic Chronicles on Facebook"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              whileHover={{ y: -6 }}
              className="group relative block rounded-2xl overflow-hidden border border-white/10 p-10 md:p-12 bg-gradient-to-br from-[#0a1a3a] via-[#1e3a8a] to-[#0ea5e9] transition-shadow hover:shadow-[0_20px_80px_-20px_rgba(59,130,246,0.6)]"
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-400 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-cyan-400 blur-3xl" />
              </div>
              <div className="relative flex flex-col h-full min-h-[220px]">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <Facebook className="w-7 h-7 text-white" />
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                <p className="font-mono text-xs text-white/60 uppercase tracking-[0.2em] mb-2">Facebook</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Cosmic Chronicles</h3>
                <p className="text-white/70">Long-form cosmic stories and a community of curious minds.</p>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Visual Catalogue */}
      <section className="relative py-32 md:py-40 z-10 bg-background overflow-hidden">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">The Catalogue</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">A Visual Record of the Infinite</h2>
            <p className="text-lg text-muted-foreground">Frames pulled from the journey — astronauts at the edge of singularities, accretion disks burning in silence, lone figures swallowed by spacetime.</p>
          </motion.div>

          <div className="grid grid-cols-12 gap-3 md:gap-5 max-w-6xl mx-auto">
            {/* Featured branded image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1 }}
              className="col-span-12 md:col-span-7 row-span-2 relative rounded-2xl overflow-hidden border border-white/10 group aspect-square md:aspect-auto"
            >
              <img
                src={brandedAstronaut}
                alt="Cosmic Chronicles brand — astronaut floating in a purple nebula"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">Featured</p>
                <h3 className="text-2xl md:text-4xl font-bold">The Voyager</h3>
                <p className="text-muted-foreground mt-2 max-w-md">A signal from the void, signed in violet and gold.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="col-span-6 md:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 group aspect-[4/5] md:aspect-auto"
            >
              <img
                src={astronautApproach}
                alt="Astronaut approaching a luminous black hole"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/80 mb-1">No. 02</p>
                <h4 className="text-lg md:text-xl font-bold">Threshold</h4>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-6 md:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 group aspect-[4/5] md:aspect-auto"
            >
              <img
                src={astronautDrift}
                alt="Astronaut drifting through a starfield"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-secondary/90 mb-1">No. 03</p>
                <h4 className="text-lg md:text-xl font-bold">Free Fall</h4>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="col-span-12 md:col-span-12 relative rounded-2xl overflow-hidden border border-white/10 group aspect-[16/7]"
            >
              <img
                src={helmetReflection}
                alt="Astronaut helmet reflecting deep space"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-6 md:p-12 max-w-md">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-3">No. 04</p>
                <h4 className="text-2xl md:text-4xl font-bold mb-3">The Reflection</h4>
                <p className="text-muted-foreground">What the visor sees, the universe whispers back.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Now Playing — featured video */}
      <section className="relative py-32 md:py-40 z-10 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[radial-gradient(ellipse_at_center,#a855f7,transparent_55%)]" />
        <div className="container relative px-4 md:px-6 max-w-5xl mx-auto">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-rose-400">Now Playing</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Featured Release</h2>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${FEATURED_VIDEO.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition-colors shrink-0"
            >
              Watch on YouTube
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

          {/* Video embed card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9 }}
            className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-500 cosmic-glow"
          >
            {/* Cinematic top-bar chrome */}
            <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-background/80 to-transparent pointer-events-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                {FEATURED_VIDEO.channel}
              </span>
            </div>

            {/* 16:9 iframe wrapper */}
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={`https://www.youtube.com/embed/${FEATURED_VIDEO.id}?rel=0&modestbranding=1&color=white`}
                title={FEATURED_VIDEO.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </motion.div>

          {/* Title + description below the player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-col md:flex-row md:items-start gap-6 md:gap-10"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 shrink-0">
              <Play className="w-5 h-5 text-rose-400 fill-rose-400" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">{FEATURED_VIDEO.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-3xl">{FEATURED_VIDEO.description}</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Voices from the Void — quotes */}
      <section className="relative py-32 md:py-40 z-10 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[radial-gradient(circle_at_30%_20%,#a855f7,transparent_50%),radial-gradient(circle_at_80%_70%,#f97316,transparent_50%)]" />
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4">In Their Own Words</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Voices from the Void</h2>
            <p className="text-lg text-muted-foreground">
              The minds that taught us to look up — the famous, and the ones the textbooks forgot.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto">
            {QUOTES.map((q, i) => (
              <motion.figure
                key={q.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group relative flex flex-col p-7 md:p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:border-primary/40 transition-all duration-500 overflow-hidden"
              >
                <span className="absolute -top-4 -left-2 text-[120px] leading-none font-serif text-primary/10 select-none pointer-events-none group-hover:text-primary/20 transition-colors">
                  &ldquo;
                </span>
                <Quote className="relative w-5 h-5 text-primary/70 mb-5" />
                <blockquote className="relative text-base md:text-lg leading-relaxed text-foreground/90 mb-6 flex-1">
                  {q.text}
                </blockquote>
                <figcaption className="relative pt-5 border-t border-white/10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-bold text-foreground">{q.author}</div>
                      <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                        {q.role}
                      </div>
                    </div>
                    <button
                      onClick={() => setShareIdx(i)}
                      title="Share as Instagram Story"
                      className="group shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    >
                      <Share2 className="w-3.5 h-3.5 text-primary/70 group-hover:text-primary transition-colors" />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground group-hover:text-primary/80 transition-colors hidden sm:block">Story</span>
                    </button>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="relative py-24 z-10 bg-white/5 border-y border-white/10">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              {
                icon: <Eye className="w-7 h-7 text-primary" />,
                display: <><CountUp to={44} suffix="K+" /></>,
                label: "Monthly Views",
                delay: 0,
              },
              {
                icon: <Users className="w-7 h-7 text-secondary" />,
                display: <><CountUp to={12} suffix="+" /></>,
                label: "Cosmic Topics",
                delay: 0.12,
              },
              {
                icon: <Telescope className="w-7 h-7 text-cyan-400" />,
                display: <><CountUp to={5} /></>,
                label: "Mind-Bending Concepts",
                delay: 0.24,
              },
              {
                icon: <Atom className="w-7 h-7 text-fuchsia-400" />,
                display: <><CountUp to={365} suffix=" days" /></>,
                label: "Content Every Year",
                delay: 0.36,
              },
            ].map(({ icon, display, label, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay }}
                className="flex flex-col items-center gap-3"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10">
                  {icon}
                </div>
                <h4 className="text-3xl md:text-4xl font-bold tabular-nums">{display}</h4>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe to the Universe */}
      <SubscribeSection />

      {/* Contact / Collaborate */}
      <section className="relative py-32 md:py-40 z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-secondary/10" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.25),transparent_60%)]" />
        <div className="container relative z-10 px-4 md:px-6 max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5"
          >
            Direct Line · For Work, Press &amp; Collaboration
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            Got a question about the universe — or a project worth chasing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            Whether you want to discuss the work, collaborate on a film, sponsor a series, or just say hello — the inbox is open. Real replies, no auto-responders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col items-center gap-5"
          >
            <a
              href={MAILTO}
              aria-label={`Send an email to ${EMAIL}`}
              className="group relative inline-flex items-center gap-3 md:gap-4 px-7 md:px-10 py-4 md:py-5 rounded-full overflow-hidden cosmic-glow border border-primary/40 hover:border-primary transition-all"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary" />
              <span className="absolute inset-0 bg-gradient-to-r from-secondary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <Send className="relative w-5 h-5 text-white" />
              <span className="relative text-base md:text-lg font-bold text-white tracking-wide">
                Send a Signal
              </span>
              <span className="relative font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/80 hidden sm:inline">
                · Direct Inbox
              </span>
            </a>

            <a
              href={MAILTO}
              className="group inline-flex items-center gap-2 font-mono text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="border-b border-dashed border-muted-foreground/40 group-hover:border-primary pb-0.5">
                {EMAIL}
              </span>
            </a>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70 mt-2">
              Typical reply window · 24–72 hrs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-background border-t border-white/8 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_bottom,#a855f7,transparent_60%)] pointer-events-none" />

        {/* Top footer — brand + links */}
        <div className="container relative px-4 md:px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

            {/* Brand column */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/90">Cosmic Chronicles</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Where ancient light meets a new kind of intelligence. Astrophysics, cosmology, and the deepest questions — visualised for everyone.
              </p>
              <a
                href="https://cosmicchronicles.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-mono text-primary/80 hover:text-primary transition-colors mt-1"
              >
                cosmicchronicles.in <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Explore column */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 mb-1">Explore</p>
              {[
                { label: "Time Dilation", sub: "Special & General Relativity" },
                { label: "Multiverse Theory", sub: "Quantum Cosmology" },
                { label: "Simulation Hypothesis", sub: "Philosophy of Physics" },
                { label: "Fermi Paradox", sub: "Astrobiology & SETI" },
                { label: "Black Hole Paradox", sub: "Quantum Gravity" },
              ].map((item) => (
                <div key={item.label} className="group flex flex-col">
                  <span className="text-sm font-medium text-foreground/80 group-hover:text-primary transition-colors">{item.label}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/50">{item.sub}</span>
                </div>
              ))}
            </div>

            {/* Connect column */}
            <div className="flex flex-col gap-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 mb-1">Connect</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 group-hover:border-pink-500/50 transition-colors">
                  <Instagram className="w-3.5 h-3.5" />
                </span>
                Instagram
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 group-hover:border-blue-500/50 transition-colors">
                  <Facebook className="w-3.5 h-3.5" />
                </span>
                Facebook
              </a>
              <a
                href={MAILTO}
                className="group inline-flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 group-hover:border-primary/50 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8">
          <div className="container px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/50">
              &copy; {new Date().getFullYear()} Cosmic Chronicles · All rights reserved
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/40">
              Made with curiosity · cosmicchronicles.in
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
