import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { AshCanvas } from './components/AshCanvas';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { HourSection } from './components/HourSection';
import { PlinyLetter } from './components/PlinyLetter';
import { PlasterCasts } from './components/PlasterCasts';
import { Artefacts } from './components/Artefacts';
import { Colophon } from './components/Colophon';
import { hours } from './data/timeline';

gsap.registerPlugin(ScrollTrigger);

/**
 * Background-tint driver — reads window.__pompeiiProgress once per frame and
 * interpolates the `--day-tint` CSS variable between the hours' `tint` colors.
 * Everything else picks it up automatically via CSS `background: var(--day-tint)`.
 */
function useDayTint() {
  useEffect(() => {
    let raf = 0;
    const root = document.documentElement;
    const stops = hours.map((h) => h.tint);
    const rgb = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
    };
    const parsed = stops.map(rgb);

    const tick = () => {
      const p = window.__pompeiiProgress ?? 0;
      // Timeline occupies roughly progress 0.10 → 0.70.
      const t = Math.min(1, Math.max(0, (p - 0.10) / 0.60));
      const idx = Math.min(parsed.length - 2, Math.floor(t * (parsed.length - 1)));
      const local = t * (parsed.length - 1) - idx;
      const a = parsed[idx]!;
      const b = parsed[idx + 1]!;
      const r = Math.round(a[0]! + (b[0]! - a[0]!) * local);
      const g = Math.round(a[1]! + (b[1]! - a[1]!) * local);
      const bl = Math.round(a[2]! + (b[2]! - a[2]!) * local);
      // Blend heavily toward the ash canvas — the tinted hue is a wash, not a background.
      const ashR = 28, ashG = 25, ashB = 23;
      const blend = 0.72;
      root.style.setProperty(
        '--day-tint',
        `rgb(${Math.round(ashR * blend + r * (1 - blend))}, ${Math.round(ashG * blend + g * (1 - blend))}, ${Math.round(ashB * blend + bl * (1 - blend))})`
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
}

export default function App() {
  useSmoothScroll();
  useDayTint();

  return (
    <>
      <Nav />
      <AshCanvas />

      <main className="relative z-[6]">
        <Hero />

        {hours.slice(0, 6).map((h, i) => (
          <HourSection key={h.id} hour={h} index={i} />
        ))}

        <PlinyLetter />

        {hours.slice(6).map((h, i) => (
          <HourSection key={h.id} hour={h} index={i + 6} />
        ))}

        <PlasterCasts />
        <Artefacts />
      </main>

      <Colophon />
    </>
  );
}
