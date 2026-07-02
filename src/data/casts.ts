export type Cast = {
  id: string;
  name: string;              // Colloquial name / archaeological label
  location: string;          // Where found
  posture: string;            // Description of position
  context: string;            // Story / interpretation
  photo: string;
};

/**
 * Six of the most famous plaster casts, produced by Giuseppe Fiorelli\'s
 * technique of pouring plaster into the cavities left by decomposed bodies.
 * The names are the colloquial ones assigned by archaeologists.
 */
export const casts: Cast[] = [
  {
    id: 'dog',
    name: 'The Dog of the House of Vesonius Primus',
    location: 'Regio VI · House of Vesonius Primus',
    posture: 'On its back, chained, straining upward.',
    context:
      'The dog was chained to a stake in the courtyard. As pumice fell it climbed higher on the accumulating layer, until the chain reached its full length. It suffocated on its back with its head thrown up. Cast in 1874. The most photographed animal cast at Pompeii.',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Pompeji2.JPG/1280px-Pompeji2.JPG'
  },
  {
    id: 'family',
    name: 'The Family of the House of the Cryptoporticus',
    location: 'Regio I · House of the Cryptoporticus',
    posture: 'Four figures huddled together, one child.',
    context:
      'Four members of a single household who took shelter in the cryptoporticus — the vaulted underground gallery beneath the peristyle. They died together, and their bodies were found in 1914. The child, aged perhaps eight, is closest to the mother.',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Pompeii_-_Casa_dei_Casti_Amanti_-_Banquet.jpg/1280px-Pompeii_-_Casa_dei_Casti_Amanti_-_Banquet.jpg'
  },
  {
    id: 'runner',
    name: 'The Man on the Steps',
    location: 'Herculaneum Gate',
    posture: 'One leg forward, arms in front.',
    context:
      'Found on the steps just inside the Herculaneum Gate — the north exit — mid-stride. He was running toward the city, not away. Archaeologists have long speculated that he may have been returning for something, or someone. He was carrying a purse of coins.',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pompei.jpg?width=1280'
  },
  {
    id: 'lady',
    name: 'The Lady of Oplontis',
    location: 'Villa Poppaea, Oplontis (near Pompeii)',
    posture: 'Curled, arms at chest, cushioned by the ash.',
    context:
      'Found in the wine cellar of the Villa Poppaea, believed to have belonged to Nero\'s second wife. She died holding a small silver box; the box, when opened, contained emerald jewellery and a set of gold pendants. Cast in 1974.',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_2013-05-16_16-25-06_BW.jpg/1280px-Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_2013-05-16_16-25-06_BW.jpg'
  },
  {
    id: 'muleteer',
    name: 'The Muleteer',
    location: 'Regio IX · House of the Muleteer',
    posture: 'Face down, one arm covering the head.',
    context:
      'Beside him were his mules, and a stack of empty amphorae he was preparing to deliver. He was making his morning rounds. The pumice reached his knees before he stopped. He did not run.',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pompeji.JPG?width=1280'
  },
  {
    id: 'pair',
    name: 'The Two',
    location: 'Regio VIII · Palaestra',
    posture: 'Embracing.',
    context:
      'For a hundred years called "the two lovers." Recent DNA analysis has established both were young men, probably relatives, possibly brothers. They died holding on to each other in the palaestra — the athletic training ground — where they had been sheltering with several dozen others.',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg/1280px-Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg'
  }
];
