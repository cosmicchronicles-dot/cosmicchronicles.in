import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Eye, Users, ChevronDown } from "lucide-react";
import gridImg from "@assets/Screenshot_2026-04-27-01-40-41-97_1c337646f29875672b5a61192b90_1777234315127.jpg";
import fbImg from "@assets/Screenshot_2026-04-27-01-40-12-50_a23b203fd3aafc6dcb84e438dda6_1777234315212.jpg";

function Starfield() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    container.innerHTML = "";
    
    for (let i = 0; i < 150; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.width = Math.random() * 2 + "px";
      star.style.height = star.style.width;
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      star.style.animationDuration = 2 + Math.random() * 3 + "s";
      container.appendChild(star);
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-0 pointer-events-none opacity-50 mix-blend-screen"
    />
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Starfield />

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: yBg, opacity: opacityHero }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="/images/hero-bg.png" 
            alt="Deep space nebula" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-lighten"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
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
                Exploring the wonders of the Universe through the lens of AI.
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
              <img src="/images/black-hole.png" alt="Black hole accretion disk" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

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
            <p className="text-xl text-muted-foreground">Is time relative? Is the Matrix theory dead? We break down complex astrophysics into visceral visual experiences.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Spacetime Curvature", desc: "Gravity isn't a force, it's the curving of space-time around massive objects." },
              { title: "The Matrix Theory", desc: "Are we living in a simulation? Examining the holographic principle." },
              { title: "Event Horizon", desc: "The point of no return. What happens when physics breaks down?" }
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
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Transmissions from the Void</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden border border-white/10 relative group"
            >
              <img src={gridImg} alt="Cosmic Chronicles Instagram" className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="font-mono text-primary text-sm">Visual Archive [Instagram]</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-2xl overflow-hidden border border-white/10 relative group bg-[#0a0a0a]"
            >
              <img src={fbImg} alt="Cosmic Chronicles Facebook" className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 object-top" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <p className="font-mono text-secondary text-sm">Community [Facebook]</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="relative py-24 z-10 bg-white/5 border-y border-white/10">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <Eye className="w-8 h-8 text-primary mb-4" />
                <h4 className="text-4xl font-bold mb-2">44K+</h4>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Views/Month</p>
             </motion.div>
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <Users className="w-8 h-8 text-secondary mb-4" />
                <h4 className="text-4xl font-bold mb-2">Expanding</h4>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Audience</p>
             </motion.div>
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="text-3xl mb-4">🌌</div>
                <h4 className="text-4xl font-bold mb-2">Daily</h4>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Cosmic Drops</p>
             </motion.div>
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <div className="text-3xl mb-4">⚛️</div>
                <h4 className="text-4xl font-bold mb-2">Infinite</h4>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Curiosity</p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Footer / Connect */}
      <footer className="relative py-32 z-10 bg-background overflow-hidden text-center">
        <div className="container relative z-10 px-4 md:px-6">
          <h2 className="text-4xl md:text-7xl font-bold mb-8">Join the Observer Effect.</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">Follow Cosmic Chronicles to continuously expand your understanding of the universe.</p>
          <a href="https://cosmicchronicles.in" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center text-2xl md:text-4xl font-bold hover:text-primary transition-colors cosmic-gradient-text border-b-2 border-primary/30 hover:border-primary pb-2">
            cosmicchronicles.in
          </a>
        </div>
      </footer>
    </main>
  );
}
