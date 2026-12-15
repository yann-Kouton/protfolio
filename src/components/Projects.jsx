import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FILTERS = [["Tous", null], ["IA & ML", /ML|IA|NLP|RAG|Deep|Vision|MLOps|Agents|Machine|Scoring|vectoriel/i], ["Full-stack", /Full|Produit|PWA|Jeu|CTO|Scraping/i]];

function Card({ p }) {
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--t", `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) scale(1.02)`);
    e.currentTarget.style.setProperty("--mx", `${x * 100}%`); e.currentTarget.style.setProperty("--my", `${y * 100}%`);
  };
  const reset = (e) => e.currentTarget.style.setProperty("--t", "perspective(900px)");
  const Tag = p.url ? "a" : "div";
  return (
    <Tag {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})} onMouseMove={tilt} onMouseLeave={reset}
      style={{ transform: "var(--t, perspective(900px))", transition: "transform .25s ease-out, border-color .3s" }}
      className="group relative flex flex-col h-full rounded-2xl border border-ink-500 bg-ink-800/70 p-6 md:p-7 overflow-hidden hover:border-gold/50 will-change-transform">
      <span aria-hidden className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: "radial-gradient(320px circle at var(--mx) var(--my), rgba(231,169,61,.16), transparent 60%)" }} />
      <div className="relative flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="font-mono text-[10px] tracking-wider text-mint uppercase">{p.tag}</span>
          <h3 className="font-display text-xl text-cream font-medium mt-1.5">{p.name}</h3>
        </div>
        {p.url && <span className="shrink-0 mt-1 flex items-center justify-center w-8 h-8 rounded-full border border-ink-500 text-muted group-hover:border-gold group-hover:text-gold group-hover:rotate-45 transition-all duration-300"><ArrowUpRight size={15} /></span>}
      </div>
      <p className="relative text-sm text-muted leading-relaxed mb-6 flex-1">{p.description}</p>
      <div className="relative flex flex-wrap gap-1.5">
        {p.stack.map((s) => <span key={s} className="text-[10px] font-mono px-2 py-1 rounded bg-ink-700 text-muted border border-ink-500/70">{s}</span>)}
      </div>
    </Tag>
  );
}

export default function Projects() {
  const [f, setF] = useState(0);
  const items = projects.items.filter((p) => !FILTERS[f][1] || FILTERS[f][1].test(p.tag + " " + p.stack.join(" ")));
  return (
    <section id="projets" className="py-24 md:py-32 border-t border-ink-500/60 bg-ink-800/30">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <SectionHeading eyebrow={projects.eyebrow} title={projects.title} />
        <div className="mt-8 flex gap-2 flex-wrap">
          {FILTERS.map(([l], i) => (
            <button key={l} onClick={() => setF(i)} className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors ${f === i ? "bg-gold text-ink-950 border-gold" : "border-ink-500 text-muted hover:text-cream hover:border-gold/40"}`}>{l}</button>
          ))}
          <span className="font-mono text-xs text-muted self-center ml-2">{items.length} projets<span className="sm:hidden"> · glisse →</span></span>
        </div>
        <motion.div layout className="mt-10 -mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0">
          <AnimatePresence mode="popLayout">
            {items.map((p) => (
              <motion.div layout key={p.name} className="shrink-0 w-[84%] snap-center sm:w-auto" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
                <Card p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
