import { profile } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="border-t border-ink-500/60 py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <div className="flex gap-5 font-mono text-xs text-muted">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">GitHub</a>
          <a href={`mailto:${profile.email}`} className="hover:text-gold transition-colors">Email</a>
        </div>
        <p className="font-mono text-xs text-muted">Donne moi des chiffres, je te lirais l'avenir.</p>
      </div>
    </footer>
  );
}
