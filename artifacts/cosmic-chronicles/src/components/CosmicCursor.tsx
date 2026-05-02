import { useEffect, useRef, useState } from "react";

interface TrailDot {
  x: number;
  y: number;
  id: number;
}

export default function CosmicCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const counterRef = useRef(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    setVisible(true);

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      setPos({ x, y });
      counterRef.current += 1;
      const id = counterRef.current;
      setTrail((prev) => [...prev.slice(-10), { x, y, id }]);

      const target = e.target as HTMLElement;
      setIsHovering(
        !!(
          target.closest("a") ||
          target.closest("button") ||
          target.tagName === "A" ||
          target.tagName === "BUTTON"
        )
      );
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!visible) return null;

  return (
    <>
      {trail.map((dot, i) => {
        const scale = (i + 1) / trail.length;
        return (
          <div
            key={dot.id}
            className="fixed pointer-events-none z-[9997] rounded-full"
            style={{
              left: dot.x,
              top: dot.y,
              width: 6 * scale,
              height: 6 * scale,
              transform: "translate(-50%, -50%)",
              background: `rgba(168, 85, 247, ${scale * 0.35})`,
              transition: "opacity 0.3s ease-out",
            }}
            aria-hidden="true"
          />
        );
      })}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-150"
        style={{
          left: pos.x,
          top: pos.y,
          width: isHovering ? 18 : 10,
          height: isHovering ? 18 : 10,
          transform: "translate(-50%, -50%)",
          background: isHovering
            ? "rgba(168, 85, 247, 0.5)"
            : "rgba(168, 85, 247, 0.95)",
          boxShadow: isHovering
            ? "0 0 20px 6px rgba(168, 85, 247, 0.3)"
            : "0 0 10px 3px rgba(168, 85, 247, 0.35)",
          border: isHovering ? "1px solid rgba(168,85,247,0.6)" : "none",
        }}
        aria-hidden="true"
      />
    </>
  );
}
