import { useEffect, useRef, useState } from "react";

export default function CursorGlow() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest(
        "a, button, [data-cursor='hover'], input, textarea",
      );
      setHovering(interactive);
    };

    const tick = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      }
      requestAnimationFrame(tick);
    };
    const r = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(r);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden md:block"
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          background: "#00ff9c",
          boxShadow: "0 0 16px #00ff9c",
        }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[79] hidden md:block transition-[width,height,opacity] duration-200"
        style={{
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          marginLeft: hovering ? -10 : 0,
          marginTop: hovering ? -10 : 0,
          borderRadius: 999,
          border: "1.5px solid rgba(0,229,255,0.6)",
          boxShadow:
            "0 0 24px rgba(0,229,255,0.25), inset 0 0 12px rgba(0,229,255,0.15)",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
}
