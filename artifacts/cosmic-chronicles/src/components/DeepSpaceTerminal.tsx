import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio } from "lucide-react";

const TRANSMISSIONS = [
  {
    source: "Voyager 1  ·  24.3 Billion km",
    origin: "Interstellar Space",
    signal: "Still transmitting after 47 years. The only human-made object beyond our solar system — drifting through the void between stars, carrying a golden record of Earth's sounds and languages.",
  },
  {
    source: "Event Horizon Telescope  ·  2019",
    origin: "Galaxy M87 — 55 Million Light-Years",
    signal: "First direct image of a black hole confirmed. M87* weighs 6.5 billion solar masses. The shadow you see is not the black hole — it is the absence of light where nothing escapes.",
  },
  {
    source: "James Webb Space Telescope  ·  2022",
    origin: "Deep Field — 13.4 Billion Light-Years",
    signal: "Infrared light captured from galaxies formed just 400 million years after the Big Bang. You are not looking into space. You are looking back in time.",
  },
  {
    source: "LIGO Gravitational Wave Detector  ·  2015",
    origin: "GW150914 — 1.3 Billion Light-Years",
    signal: "Two black holes collided. Spacetime itself rippled. The signal reached Earth as a vibration 1/10,000th the diameter of a proton — and LIGO caught it.",
  },
  {
    source: "Hubble Deep Field  ·  1995",
    origin: "Ursa Major — 12 Billion Light-Years",
    signal: "10 days of exposure on a patch of sky the size of a grain of sand at arm's length. The result: 3,000 galaxies. Every point of light a universe unto itself.",
  },
  {
    source: "Fermi Paradox Analysis  ·  Ongoing",
    origin: "Milky Way — 100,000 Light-Years Across",
    signal: "The galaxy is 13.6 billion years old. If intelligent life is common, civilisations had billions of years to reach us. The sky remains silent. This silence is the greatest unsolved problem in science.",
  },
];

function useTypewriter(text: string, speed = 22) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayed, done };
}

export default function DeepSpaceTerminal() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = TRANSMISSIONS[index];
  const { displayed, done } = useTypewriter(current.signal, 20);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % TRANSMISSIONS.length);
    }, 7500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, index]);

  const goTo = (i: number) => {
    setPaused(true);
    setIndex(i);
    setTimeout(() => setPaused(false), 12000);
  };

  return (
    <section className="relative py-32 md:py-40 z-10 bg-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[radial-gradient(ellipse_at_top,#06b6d4,transparent_55%)]" />

      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
              Incoming Transmission
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Signals from the Deep</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-2xl border border-cyan-500/20 bg-black/60 overflow-hidden backdrop-blur-sm"
          style={{ boxShadow: "0 0 60px rgba(6,182,212,0.05), inset 0 0 60px rgba(0,0,0,0.3)" }}
        >
          {/* Terminal chrome bar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-cyan-500/15 bg-white/[0.02]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            </div>
            <span className="font-mono text-[10px] text-cyan-500/50 uppercase tracking-[0.25em]">
              cosmic-chronicles  ·  deep-field-receiver
            </span>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
              </span>
              <span className="font-mono text-[9px] text-green-400/70 uppercase tracking-widest">live</span>
            </div>
          </div>

          {/* Terminal body */}
          <div className="p-6 md:p-8 min-h-[260px] flex flex-col gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-4"
              >
                {/* Header lines */}
                <div className="flex flex-col gap-1 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-500/50">SOURCE&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-cyan-300">{current.source}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-500/50">ORIGIN&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-cyan-300/70">{current.origin}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-500/50">STATUS&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-green-400">DECODING . . .</span>
                  </div>
                </div>

                <div className="border-t border-cyan-500/10 pt-4">
                  <p className="font-mono text-sm md:text-base leading-relaxed text-foreground/85">
                    <span className="text-cyan-500/60 mr-2">›</span>
                    {displayed}
                    {!done && (
                      <span className="inline-block w-[2px] h-[1em] bg-cyan-400 ml-0.5 animate-pulse align-middle" />
                    )}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation dots */}
          <div className="flex items-center justify-between px-6 md:px-8 py-4 border-t border-cyan-500/10 bg-white/[0.01]">
            <div className="flex items-center gap-2">
              {TRANSMISSIONS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-5 h-1.5 bg-cyan-400"
                      : "w-1.5 h-1.5 bg-white/20 hover:bg-cyan-400/50"
                  }`}
                  aria-label={`Transmission ${i + 1}`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest">
              {String(index + 1).padStart(2, "0")} / {String(TRANSMISSIONS.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
