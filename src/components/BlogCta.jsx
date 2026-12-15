import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";

const topics = ["Notebooks Jupyter", "Rapports PDF", "Retours d'expérience", "Machine Learning", "MLOps", "IA générative", "Data Science", "NLP"];

export default function BlogCta() {
  return (
    <section id="blog" className="py-24 md:py-32 border-t border-ink-500/60 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal y={20}>
          <Link to="/blog" className="group relative block rounded-3xl border border-ink-500 bg-gradient-to-br from-ink-700/70 to-ink-800/70 p-8 md:p-14 overflow-hidden hover:border-gold/50 transition-colors">
            <div aria-hidden className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-gold/20 blur-3xl group-hover:bg-mint/25 transition-colors duration-700" />
            <span className="font-mono text-[11px] tracking-widest text-mint uppercase">BLOG</span>
            <h2 className="font-display text-3xl md:text-5xl text-cream font-medium mt-3 max-w-2xl leading-tight">
              Mes travaux, notebooks et apprentissages — en accès libre.
            </h2>
            <span className="inline-flex items-center gap-3 mt-8 px-6 py-3 rounded-full bg-gold text-ink-950 font-medium group-hover:gap-5 transition-all">
              Lire le blog <ArrowRight size={18} />
            </span>
          </Link>
        </Reveal>
      </div>
      <div className="mt-12 flex gap-4 w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
        {[...topics, ...topics].map((t, i) => (
          <span key={i} className="font-mono text-sm px-5 py-2 rounded-full border border-ink-500 text-muted whitespace-nowrap">{t}</span>
        ))}
      </div>
    </section>
  );
}
