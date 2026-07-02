import { motion } from 'framer-motion';
import { fadeUp, staggerParent, inViewProps } from '../lib/motion';
import { artefacts } from '../data/artefacts';

/**
 * Three artefacts, each with a "why it matters" that turns the object into
 * a small argument for why Pompeii is the most complete Roman archaeological
 * record we have.
 */
export function Artefacts() {
  return (
    <section id="artefacts" className="py-24 md:py-40 border-t border-hairline">
      <div className="p-container">
        <motion.header variants={fadeUp} {...inViewProps} className="max-w-3xl mb-16">
          <p className="p-eyebrow">What we learned</p>
          <h2 className="mt-6 p-serif text-4xl md:text-6xl leading-[1.02]">
            Three <em className="text-ember">things</em>
            <br />
            we would not otherwise know.
          </h2>
          <p className="mt-8 text-bone/80 text-lg leading-[1.75] max-w-2xl">
            Pompeii is the most complete surviving Roman city because it was buried before
            it was abandoned. Ordinary objects — bread, jewellery, wall-graffiti — are
            usually the first things to disappear. Here they were sealed.
          </p>
        </motion.header>

        <motion.div variants={staggerParent} {...inViewProps} className="grid gap-4 border-t border-hairline">
          {artefacts.map((a, i) => (
            <motion.article
              key={a.id}
              variants={fadeUp}
              className="grid gap-6 md:grid-cols-12 py-10 border-b border-hairline"
            >
              <div className="md:col-span-1 p-serif italic text-6xl text-ember leading-none">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="md:col-span-5">
                <h3 className="p-serif italic text-3xl md:text-4xl leading-tight">
                  {a.name}
                </h3>
                <p className="mt-3 p-serif italic text-ember text-lg">
                  {a.latin}
                </p>
                <p className="mt-3 text-xs uppercase tracking-widest text-bone-50">
                  {a.found}
                </p>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <p className="text-bone/85 leading-[1.75]">
                  {a.matters}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
