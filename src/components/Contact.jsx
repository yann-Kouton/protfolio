import { Mail, Phone, MapPin, Linkedin, Github, MessageCircle } from "lucide-react";
import { contact, profile, interests } from "../data/content.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-ink-500/60 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 70% 30%, rgba(231,169,61,0.10), transparent)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-mint mb-3">
                {contact.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-[2.75rem] text-cream text-balance max-w-lg leading-tight">
                {contact.title}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-muted max-w-md leading-relaxed">{contact.sub}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 grid sm:grid-cols-2 gap-3 max-w-xl">
                {[
                  [Mail, "Email", profile.email, `mailto:${profile.email}`],
                  [Phone, "Téléphone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
                  [MessageCircle, "WhatsApp", "Écrire un message", `https://wa.me/${profile.phone.replace(/\D/g, "")}`],
                  [Linkedin, "LinkedIn", "Vignon Esmel Kouton", profile.linkedin],
                  [Github, "GitHub", "yann-Kouton", profile.github],
                ].map(([Icon, label, value, href]) => (
                  <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 rounded-xl border border-ink-500 bg-ink-800/60 px-4 py-3 hover:border-gold/50 hover:-translate-y-0.5 transition-all">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-ink-700 text-gold group-hover:bg-gold group-hover:text-ink-950 transition-colors"><Icon size={16} /></span>
                    <span className="min-w-0"><span className="block font-mono text-[10px] uppercase tracking-wider text-muted">{label}</span><span className="block text-sm text-cream truncate">{value}</span></span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} />
                {profile.location}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-ink-500 bg-ink-800/60 p-6 md:p-7 h-full">
              <p className="font-mono text-[10px] tracking-wider text-muted uppercase mb-4">
                Centres d'intérêt
              </p>
              <ul className="space-y-3.5">
                {interests.map((it) => (
                  <li key={it} className="flex gap-3 text-sm text-cream/80 leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-gold shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
