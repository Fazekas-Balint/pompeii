import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, inViewProps } from '../lib/motion';
import { plinyExtract, plinyAttribution } from '../data/pliny';

/**
 * The primary-source moment. Pliny's account types out character-by-character
 * once the section enters the viewport — the historical gravity is the point.
 */
export function PlinyLetter() {
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            setStarted(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    // 14 chars per animation frame, ~60fps → ~840 chars/sec → ~1.3s for a short paragraph.
    // The letter is ~1100 chars, so it takes ~15 seconds total.
    const step = () => {
      if (i >= plinyExtract.length) return;
      const advance = Math.min(6, plinyExtract.length - i);
      i += advance;
      setTyped(plinyExtract.slice(0, i));
      requestAnimationFrame(step);
    };
    step();
  }, [started]);

  return (
    <section id="pliny" ref={ref} className="py-24 md:py-40 border-t border-hairline relative">
      <div className="p-container-narrow">
        <motion.header variants={fadeUp} {...inViewProps} className="mb-14">
          <p className="p-eyebrow">A primary source · c. AD 106</p>
          <h2 className="mt-6 p-serif text-4xl md:text-5xl leading-[1.05]">
            The letter of <em className="text-ember">Pliny</em> the Younger.
          </h2>
          <p className="mt-6 text-bone/70 leading-relaxed">
            Seventeen years old, on the far side of the bay at Misenum, Pliny the Younger
            watched the column rise. Twenty-seven years later he sat down to describe it in
            a letter to the historian Cornelius Tacitus. His account is so accurate that
            volcanologists still call eruptions of this type <span className="italic">Plinian</span>.
          </p>
        </motion.header>

        <div className="relative border-l-2 border-ember pl-8 md:pl-10">
          <blockquote className="p-serif italic text-2xl md:text-3xl leading-[1.5] text-bone p-typewriter min-h-[400px]">
            {typed}
            {started && typed.length < plinyExtract.length && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.75 }}
                className="inline-block w-[3px] h-[1em] bg-ember align-baseline ml-1"
              />
            )}
          </blockquote>
        </div>

        <motion.p
          variants={fadeUp}
          {...inViewProps}
          className="mt-10 text-xs text-bone-50 uppercase tracking-widest"
        >
          — {plinyAttribution}
        </motion.p>
      </div>
    </section>
  );
}
