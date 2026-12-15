import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Barre de progression de lecture + halo lumineux qui suit le curseur.
export default function Fx() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const glow = useRef(null);
  useEffect(() => {
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const mv = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => { x += (tx - x) * 0.12; y += (ty - y) * 0.12; if (glow.current) glow.current.style.transform = `translate(${x - 250}px,${y - 250}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("mousemove", mv); loop();
    return () => { removeEventListener("mousemove", mv); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-gold via-mint to-violet" />
      <div ref={glow} aria-hidden className="hidden md:block fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-[1] opacity-[0.13]"
        style={{ background: "radial-gradient(circle, #E7A93D 0%, #8C7CF6 40%, transparent 70%)", filter: "blur(40px)" }} />
    </>
  );
}
