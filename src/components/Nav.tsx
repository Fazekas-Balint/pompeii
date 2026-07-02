import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hours } from '../data/timeline';

const links = [
  { label: 'Timeline',   href: '#dawn' },
  { label: 'Pliny',      href: '#pliny' },
  { label: 'Casts',      href: '#casts' },
  { label: 'Artefacts',  href: '#artefacts' },
  { label: 'Colophon',   href: '#colophon' }
];

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -60 });
  else (el as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Watches window.__pompeiiProgress and returns the current hour's clock string. */
function useCurrentClock(): string {
  const [clock, setClock] = useState(hours[0]?.clock ?? '06:00');
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = window.__pompeiiProgress ?? 0;
      // Timeline occupies roughly progress 0.12 → 0.72 of the page.
      const t = Math.min(1, Math.max(0, (p - 0.12) / 0.60));
      const idx = Math.min(hours.length - 1, Math.floor(t * hours.length));
      setClock(hours[idx]?.clock ?? '06:00');
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return clock;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const clock = useCurrentClock();

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-50 py-4 md:py-5 bg-ash/70 backdrop-blur-md border-b border-hairline"
      >
        <div className="p-container flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); scrollTo('#top'); }}
            className="flex items-center gap-2.5 text-bone"
          >
            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
              <path d="M14 4 L4 22 L24 22 Z" fill="none" stroke="#dc4a2a" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="14" cy="17" r="1.5" fill="#dc4a2a" />
            </svg>
            <span className="p-serif italic text-xl leading-none">Pompeii</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                className="text-[0.68rem] uppercase tracking-[0.24em] text-bone-70 hover:text-ember transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.22em] text-bone-50">
            <span>Day clock</span>
            <span className="p-clock text-ember text-base tracking-normal">{clock}</span>
          </div>

          <button
            className="md:hidden grid h-10 w-10 place-items-center text-bone"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-6 bg-bone transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-px w-6 bg-bone transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-6 bg-bone transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden bg-ash pt-24"
          >
            <div className="p-container flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); setOpen(false); scrollTo(l.href); }}
                  className="p-serif italic text-4xl text-bone hover:text-ember transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-4 text-xs text-bone-50 uppercase tracking-[0.24em]">
                Day clock <span className="p-clock text-ember text-lg tracking-normal ml-2">{clock}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
