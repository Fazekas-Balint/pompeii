import { motion } from 'framer-motion';
import { fadeUp, imageReveal, inViewProps } from '../lib/motion';
import type { Hour } from '../data/timeline';

/**
 * A single hour-panel. Each hour occupies at least a full viewport of scroll
 * (min-h-screen) so the reader lands on it, and the palette darkens as the
 * timeline advances — controlled by an in-view background pipe from App.
 */
export function HourSection({ hour, index }: { hour: Hour; index: number }) {
  const bare = !hour.image;   // Full-bleed text-only section (eruption chapters)

  return (
    <section
      id={hour.id}
      className={`relative py-24 md:py-32 min-h-screen flex items-center border-t border-hairline overflow-hidden`}
      style={{ background: `linear-gradient(180deg, ${hour.tint}12, transparent 60%)` }}
    >
      <div className="p-container relative z-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16 items-start">
          <motion.div
            variants={fadeUp}
            {...inViewProps}
            className={[
              bare ? 'md:col-span-8' : 'md:col-span-6',
              !bare && index % 2 === 1 ? 'md:order-2 md:col-start-7' : ''
            ].join(' ')}
          >
            <div className="flex items-baseline gap-4 mb-6">
              <span className="p-clock text-5xl md:text-6xl text-ember leading-none">{hour.clock}</span>
              <div>
                <div className="text-xs uppercase tracking-widest text-bone-50">{hour.label}</div>
              </div>
            </div>

            <h2 className="p-serif italic text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              {hour.chapter}
            </h2>

            <p className="mt-8 p-serif italic text-xl md:text-2xl text-bone leading-[1.4] max-w-xl">
              {hour.lede}
            </p>

            <p className="mt-8 text-base md:text-lg text-bone/85 leading-[1.7] max-w-lg">
              {hour.body}
            </p>

            {/* Ember intensity indicator — bare visual pulse in the eruption chapters */}
            {hour.emberIntensity > 0.3 && (
              <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-widest text-ember">
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="h-2 w-2 rounded-full bg-ember"
                />
                Ash intensity · {Math.round(hour.emberIntensity * 100)}%
              </div>
            )}
          </motion.div>

          {hour.image && (
            <motion.figure
              {...inViewProps}
              variants={imageReveal}
              className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-1 md:col-start-1' : 'md:col-start-8'} md:sticky md:top-24`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-ash-2">
                <img
                  src={hour.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={{ filter: `saturate(${1 - hour.emberIntensity * 0.6}) brightness(${1 - hour.emberIntensity * 0.4})` }}
                />
              </div>
              {hour.imageCaption && (
                <figcaption className="mt-4 text-xs text-bone-50 leading-relaxed max-w-sm">
                  <span className="uppercase tracking-widest text-ember text-[10px]">Plate · {hour.clock}</span>
                  <br />
                  {hour.imageCaption}
                </figcaption>
              )}
            </motion.figure>
          )}
        </div>
      </div>
    </section>
  );
}
