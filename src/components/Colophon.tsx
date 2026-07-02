import { motion } from 'framer-motion';
import { fadeUp, inViewProps } from '../lib/motion';

const reading = [
  { author: 'Mary Beard',                    title: 'Pompeii · The Life of a Roman Town',                   year: 2008 },
  { author: 'Robert Harris',                 title: 'Pompeii (novel)',                                       year: 2003 },
  { author: 'Estelle Lazer',                 title: 'Resurrecting Pompeii',                                  year: 2009 },
  { author: 'Pliny the Younger · trans. Radice', title: 'Letters, Book 6 · Letters 16 and 20',              year: 106 },
  { author: 'Andrew Wallace-Hadrill',        title: 'Herculaneum · Past and Future',                        year: 2011 },
  { author: 'Sara Bisel',                    title: 'The Secrets of Vesuvius',                              year: 1990 }
];

const sources = [
  { org: 'Parco Archeologico di Pompei',                    url: 'pompeiisites.org' },
  { org: 'Museo Archeologico Nazionale di Napoli (MANN)',   url: 'mann-napoli.it' },
  { org: 'British Museum',                                  url: 'britishmuseum.org' },
  { org: 'MET Open Access',                                 url: 'metmuseum.org/art/collection' },
  { org: 'Wikimedia Commons',                               url: 'commons.wikimedia.org' }
];

export function Colophon() {
  return (
    <footer id="colophon" className="border-t border-hairline pt-24 pb-14 bg-ash">
      <div className="p-container-narrow">
        <motion.div variants={fadeUp} {...inViewProps}>
          <p className="p-eyebrow">Colophon &amp; sources</p>
          <h2 className="mt-6 p-serif italic text-4xl md:text-5xl leading-[1.05]">
            A note on how this reading was made.
          </h2>

          <p className="mt-8 text-bone/80 leading-[1.75]">
            The text above is a compression of standard scholarly accounts, principally
            those of Mary Beard, Andrew Wallace-Hadrill, and Estelle Lazer, cross-checked
            against the excavation records published by the Parco Archeologico di Pompei.
            The primary source is Pliny the Younger; the translation quoted is Betty Radice's
            for Penguin Classics.
          </p>
          <p className="mt-4 text-bone/80 leading-[1.75]">
            Ashfall physics — the pyroclastic surge speed, the collapse of the eruption
            column, the two-phase model — follows current volcanological consensus,
            summarised most accessibly in Haraldur Sigurdsson\'s 1985 study for the
            National Geographic Society.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-14 md:grid-cols-2">
          <motion.section variants={fadeUp} {...inViewProps}>
            <h3 className="text-xs uppercase tracking-widest text-ember mb-6">
              Further reading
            </h3>
            <ul className="divide-y divide-hairline">
              {reading.map((b) => (
                <li key={b.title} className="py-4 flex items-baseline justify-between gap-6">
                  <div>
                    <div className="p-serif italic text-lg leading-tight">{b.title}</div>
                    <div className="text-sm text-bone-50 mt-1">{b.author}</div>
                  </div>
                  <div className="text-xs text-bone-50 tabular-nums p-mono">
                    {b.year > 200 ? b.year : `AD ${b.year}`}
                  </div>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section variants={fadeUp} {...inViewProps}>
            <h3 className="text-xs uppercase tracking-widest text-ember mb-6">
              Museums &amp; open collections
            </h3>
            <ul className="divide-y divide-hairline">
              {sources.map((s) => (
                <li key={s.org} className="py-4">
                  <div className="p-serif italic text-lg">{s.org}</div>
                  <div className="text-sm text-bone-50 mt-1 p-mono">{s.url}</div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-bone-50 italic leading-relaxed">
              All plates are used under public-domain or open-access licences.
              Set in Cormorant Garamond, Inter, and JetBrains Mono.
              A design demonstration piece.
            </p>
          </motion.section>
        </div>

        <div className="mt-16 pt-8 border-t border-hairline flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-bone-50">
          <p>© MMXXVI · Pompeii · An editorial in eight hours</p>
          <p className="p-serif italic text-sm text-ember">Requiescant in pace.</p>
        </div>
      </div>
    </footer>
  );
}
