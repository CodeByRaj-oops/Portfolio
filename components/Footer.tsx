export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-sm font-bold">
          RA<span className="text-accent">.</span>
        </span>
        <p className="font-mono text-xs text-muted text-center">
          Built with Next.js + Tailwind CSS. Designed to be fast, honest, and
          functional.
        </p>
        <p className="font-mono text-xs text-muted">
          Secunderabad, India — {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
