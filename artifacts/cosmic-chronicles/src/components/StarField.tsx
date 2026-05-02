import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  hue: number;
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const rafRef = useRef<number>(0);
  const starsRef = useRef<Star[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      starsRef.current = Array.from({ length: 220 }, () => {
        const hueRoll = Math.random();
        return {
          x: Math.random(),
          y: Math.random(),
          z: Math.random() * 0.8 + 0.05,
          size: Math.random() * 1.6 + 0.2,
          baseOpacity: Math.random() * 0.55 + 0.15,
          twinkleSpeed: Math.random() * 0.018 + 0.004,
          twinkleOffset: Math.random() * Math.PI * 2,
          hue: hueRoll < 0.15 ? 260 : hueRoll < 0.25 ? 200 : 0,
        };
      });
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    const draw = () => {
      timeRef.current += 1;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.04;
      m.y += (m.ty - m.y) * 0.04;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const star of starsRef.current) {
        const parallax = star.z * 28;
        const px = star.x * canvas.width + m.x * parallax;
        const py = star.y * canvas.height + m.y * parallax;

        const twinkle = Math.sin(timeRef.current * star.twinkleSpeed + star.twinkleOffset);
        const alpha = Math.max(0.04, star.baseOpacity + twinkle * 0.25);

        const color =
          star.hue === 260
            ? `rgba(200, 170, 255, ${alpha})`
            : star.hue === 200
            ? `rgba(160, 210, 255, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;

        ctx.beginPath();
        ctx.arc(px, py, star.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (star.size > 1.2) {
          const grd = ctx.createRadialGradient(px, py, 0, px, py, star.size * 4);
          grd.addColorStop(0, `rgba(200, 170, 255, ${alpha * 0.12})`);
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath();
          ctx.arc(px, py, star.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.65 }}
      aria-hidden="true"
    />
  );
}
