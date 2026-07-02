import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y     = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const fade  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Naples_from_the_Castello_Sant_Elmo_with_Abbazia_San_Martino_the_port_and_the_Vesuv.jpg/1280px-Naples_from_the_Castello_Sant_Elmo_with_Abbazia_San_Martino_the_port_and_the_Vesuv.jpg"
          alt="Bay of Naples with Vesuvius"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>

      {/* Vignette scrims */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-ash/50 via-ash/40 to-ash" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-ash/70 via-transparent to-transparent" />

      <motion.div style={{ opacity: fade }} className="relative z-10 min-h-screen flex flex-col justify-between pt-28 pb-16">
        <header className="p-container">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="p-eyebrow"
          >
            An hour-by-hour reading · 24 August, AD 79
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-4"
          >
            <span className="p-warning-chip">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4" /></svg>
              Contains sensitive imagery — plaster casts of the dead
            </span>
          </motion.div>
        </header>

        <div className="p-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="p-serif text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] leading-[0.94] max-w-5xl">
              The <em>last day</em>
              <br />
              of Pompeii.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-10 grid gap-6 md:grid-cols-12 items-end"
          >
            <p className="md:col-span-5 text-lg text-bone/85 leading-relaxed max-w-md">
              An hour-by-hour scroll through 24 August of the year 79, from a Tuesday
              breakfast in the forum to the pyroclastic surge that ended the city at
              seven in the evening. Set to the letter of Pliny the Younger, the
              plaster casts of the dead, and the artefacts we have because
              of what happened.
            </p>
            <div className="md:col-span-4 md:col-start-9 flex flex-wrap gap-3">
              <a href="#dawn" className="p-btn-primary">Begin at dawn</a>
              <a href="#colophon" className="p-btn-ghost">Sources</a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="p-container flex items-center gap-4 pt-14"
        >
          <span className="text-[0.65rem] uppercase tracking-[0.32em] text-bone-50">Scroll to enter</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="block h-6 w-px bg-ember"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
