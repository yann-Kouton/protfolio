import { useEffect, useRef } from "react";

// Réseau de particules qui réagit à la souris (canvas, 60 fps, respecte prefers-reduced-motion).
export default function NetworkBg() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf, pts = [], m = { x: -999, y: -999 };
    const size = () => {
      const r = c.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2);
      w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      pts = Array.from({ length: Math.min(90, Math.floor((w * h) / 14000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        c: ["#E7A93D", "#35D28A", "#8C7CF6"][Math.floor(Math.random() * 3)],
      }));
    };
    const move = (e) => { const r = c.getBoundingClientRect(); m = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { const f = (1 - d2 / 22000) * 0.9; p.vx += (dx / Math.sqrt(d2 + 1)) * f * 0.06; p.vy += (dy / Math.sqrt(d2 + 1)) * f * 0.06; }
        p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.strokeStyle = `rgba(140,150,190,${0.22 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = a.c; ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 7); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    size(); frame();
    addEventListener("resize", size); addEventListener("mousemove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("mousemove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />;
}
