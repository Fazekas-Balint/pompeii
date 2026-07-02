export type Artefact = {
  id: string;
  name: string;
  latin: string;
  found: string;
  matters: string;
  photo?: string;
};

export const artefacts: Artefact[] = [
  {
    id: 'graffito',
    name: 'The graffito of Sabinus',
    latin: '"AMPLIATE ICARUS TE SALUTAT"',
    found: 'Regio I · Insula 6 · exterior wall of a workshop.',
    matters:
      'Nearly eleven thousand pieces of graffiti have been recorded at Pompeii — election notices, love notes, drinking songs, and thousands of names. Ordinary life ordinarily writes itself onto walls, and Pompeii is the only Roman city where that record survives intact. This one is a schoolboy\'s message: "Ampliate, Icarus salutes you."'
  },
  {
    id: 'loaves',
    name: 'The carbonised loaves',
    latin: 'Panis quadratus',
    found: 'Regio VII · Bakery of Modestus · 81 loaves in one oven.',
    matters:
      'The bakery was working when the eruption began. The loaves — round, scored into eight sections — were left in the oven when the baker fled, and were sealed there under six metres of pumice. They emerged in 1862, blackened but structurally perfect. They tell us what Roman bread looked like, what it weighed, and how it was made.'
  },
  {
    id: 'jewellery',
    name: 'The Herculaneum jewellery hoard',
    latin: 'Aurum et argentum',
    found: 'Boat sheds at Herculaneum · found in the possession of the dead.',
    matters:
      'When the pyroclastic surge reached Herculaneum it caught some three hundred people in the boat sheds along the shore, waiting for rescue by sea. They had their portable wealth with them. The gold and silver — rings, bracelets, earrings, pendants — was found on their bodies. It is the largest hoard of intact Roman jewellery ever recovered.'
  }
];
