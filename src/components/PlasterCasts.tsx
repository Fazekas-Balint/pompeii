import { motion } from 'framer-motion';
import { fadeUp, imageReveal, staggerParent, inViewProps } from '../lib/motion';
import { casts } from '../data/casts';

/**
 * The Fiorelli method, applied. Six casts, each with the archaeological
 * story of where the body was found and what the posture implies.
 */
export function PlasterCasts() {
  return (
    <section id="casts" className="py-24 md:py-40 border-t border-hairline bg-ash">
      <div className="p-container">
        <motion.header variants={fadeUp} {...inViewProps} className="max-w-3xl mb-16">
          <p className="p-eyebrow">The Fiorelli technique · 1863</p>
          <h2 className="mt-6 p-serif text-4xl md:text-6xl leading-[1.02]">
            Six <em className="text-ember">plaster casts</em>,<br />
            six last postures.
          </h2>
          <p className="mt-8 text-bone/80 text-lg leading-[1.75]">
            In 1863 the archaeologist Giuseppe Fiorelli noticed that when a body decomposed
            inside the ash it left a hollow cavity in the exact shape of the corpse. He began
            pouring plaster into these cavities, letting it set, and chipping the surrounding
            ash away. What emerges is the last posture of the person — sometimes serene,
            sometimes not — with the fabric of their clothing and even the expression on
            their face preserved.
          </p>
          <p className="mt-4 text-sm text-bone-50 italic">
            The examples below are among the best-known. They are still on display, either
            in situ at the excavations or at the Antiquarium of Pompeii.
          </p>
        </motion.header>

        <motion.div
          variants={staggerParent}
          {...inViewProps}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {casts.map((c) => (
            <motion.article key={c.id} variants={fadeUp} className="flex flex-col">
              <motion.div
                variants={imageReveal}
                className="relative aspect-[4/5] overflow-hidden bg-ash-2"
              >
                <img
                  src={c.photo}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[40%]"
                  style={{ filter: 'sepia(0.15) contrast(0.95)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ash via-transparent to-transparent opacity-70" />
              </motion.div>

              <div className="mt-6">
                <div className="text-xs uppercase tracking-widest text-ember mb-2">
                  {c.location}
                </div>
                <h3 className="p-serif italic text-2xl md:text-3xl leading-tight">
                  {c.name}
                </h3>
                <p className="mt-3 text-sm text-bone-70 italic">
                  {c.posture}
                </p>
                <p className="mt-4 text-sm text-bone/80 leading-relaxed">
                  {c.context}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
