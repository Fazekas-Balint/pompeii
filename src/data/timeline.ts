export type Hour = {
  id: string;
  clock: string;             // "06:00"
  label: string;              // "Dawn"
  chapter: string;            // "The market opens"
  lede: string;
  body: string;
  tint: string;               // Background CSS color at this hour
  emberIntensity: number;     // 0..1 — how thick the ash-particle rendering is
  image?: string;
  imageCaption?: string;
};

/**
 * Eight timeline sections for the day of 24 August, AD 79.
 * The `tint` is the background colour the page interpolates to at that hour.
 * `emberIntensity` drives the R3F ash particle density and wind.
 */
export const hours: Hour[] = [
  {
    id: 'dawn',
    clock: '06:00',
    label: 'Dawn',
    chapter: 'The market opens.',
    lede: 'A Tuesday, late in the harvest. The forum unlocks. The fishmongers set out. The city is fifteen thousand strong.',
    body:
      'Pompeii was a mercantile town, six kilometres from the sea, with a working port and a temperate hinterland. Its wine amphorae travelled as far as Britain. Its bakeries — thirty-three of them — ground the day\'s flour before first light. At six in the morning the forum would already be moving.',
    tint: '#f5e9d5',
    emberIntensity: 0,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Aerial_image_of_Pompeii_and_Mount_Vesuvius_%28view_from_the_southeast%29.jpg/1280px-Aerial_image_of_Pompeii_and_Mount_Vesuvius_%28view_from_the_southeast%29.jpg',
    imageCaption: 'Pompeii and Vesuvius from the south-east. Aerial photograph, public domain, Wikimedia Commons.'
  },
  {
    id: 'morning',
    clock: '10:00',
    label: 'Morning',
    chapter: 'A small tremor.',
    lede: 'A shudder runs through the columns. Bowls jump on shelves. Nobody is alarmed. Pompeii shakes often.',
    body:
      'The city had lived through a much larger earthquake in AD 62, which had brought down parts of the forum and the temples. Reconstruction was still under way seventeen years later. A small tremor at breakfast on a Tuesday morning would have been noted, not feared. The Villa of the Mysteries, half a mile north, was in the middle of renovations. Its workmen carried on.',
    tint: '#e8ceaf',
    emberIntensity: 0,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Villa_of_the_Mysteries_in_Pompeii.jpg/1280px-Villa_of_the_Mysteries_in_Pompeii.jpg',
    imageCaption: 'Fresco from the Villa of the Mysteries, first century AD.'
  },
  {
    id: 'column',
    clock: '13:00',
    label: 'Early afternoon',
    chapter: 'The column rises.',
    lede: 'Vesuvius sends up a plume that is visible from twenty miles away. Pliny the Elder, admiral at Misenum, orders a ship.',
    body:
      'The eruption began some time between noon and one in the afternoon. Pliny the Younger, seventeen years old, watched the plume rise from his uncle\'s villa across the bay at Misenum. Twenty-five years later he described it in a letter to Tacitus. His description is so accurate that volcanologists still use the word "Plinian" for eruptions of this type.',
    tint: '#c99e6a',
    emberIntensity: 0.15,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Il_cratere_del_Vulcano_-_panoramio.jpg/1280px-Il_cratere_del_Vulcano_-_panoramio.jpg',
    imageCaption: 'The crater of Mount Vesuvius today, dormant. Photograph, twenty-first century.'
  },
  {
    id: 'surge',
    clock: '14:30',
    label: 'Afternoon',
    chapter: 'The ash arrives.',
    lede: 'The first ashfall reaches Pompeii. Roof tiles crack. The sky darkens from the north.',
    body:
      'The eruption column was collapsing under its own weight. Pumice — light, porous fragments of solidified magma — began to fall on Pompeii at approximately half past one, and continued for nearly seventeen hours. By late afternoon a metre of pumice had accumulated on every flat roof in the city. Buildings began to collapse under the weight.',
    tint: '#b07542',
    emberIntensity: 0.4
  },
  {
    id: 'nightfall',
    clock: '16:00',
    label: 'Nightfall at noon',
    chapter: 'The sun is gone.',
    lede: 'Pompeii is in complete darkness. Torches, tied to columns, cannot penetrate the fall.',
    body:
      'Those who fled early — perhaps two-thirds of the population — escaped through the Herculaneum Gate and along the coast. Those who stayed sheltered in cellars, in storerooms, and in the vaulted arcades along the palaestra. Many carried their household treasures with them: silver plate, jewellery, imperial coins.',
    tint: '#7a3320',
    emberIntensity: 0.65
  },
  {
    id: 'kill',
    clock: '19:00',
    label: 'Evening',
    chapter: 'The pyroclastic surge kills.',
    lede: 'A wall of hot gas and ash — 300°C, moving at a hundred kilometres per hour — reaches the north wall.',
    body:
      'The eruption column collapsed a second time, and this time it collapsed sideways. The pyroclastic surge that followed reached Pompeii shortly after seven in the evening. It killed everyone still in the city instantly — some 2,000 people whose bodies would be preserved, hollow, in the cooling ash. It flattened the upper storeys of every building. It ended the day.',
    tint: '#3a1810',
    emberIntensity: 1.0
  },
  {
    id: 'morning-after',
    clock: '06:00',
    label: '25 August · Dawn',
    chapter: 'Silence.',
    lede: 'The sun rises on a smooth grey field. A metre of ash covers everything. Pompeii will not be spoken of again for seventeen centuries.',
    body:
      'The city was buried under four to six metres of pumice and ash. In the immediate aftermath, refugees dug for possessions, but the buried streets were unreachable and the smell — sulphur, decomposition — kept them away. Within a generation the fields above were being ploughed for grapes. Pompeii would not be identified again until 1748.',
    tint: '#e6dfd2',
    emberIntensity: 0.2,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Pompeji2.JPG/1280px-Pompeji2.JPG',
    imageCaption: 'The Garden of the Fugitives — plaster casts of victims found in situ. Present day.'
  },
  {
    id: 'quiet',
    clock: '—',
    label: '1748 · Rediscovery',
    chapter: 'The workmen find a wall.',
    lede: 'Sixteen hundred and sixty-nine years pass. A Bourbon labourer digging for a canal strikes a painted wall. The excavation begins.',
    body:
      'Systematic excavation started in 1748 under Charles III of Spain and has continued, in slow phases, ever since. About two-thirds of the ancient city has now been uncovered; the remaining third is deliberately left unexcavated to preserve context for future methods. The finds — the frescoes, the plaster casts, the graffiti — make up the largest and most complete archaeological record of any Roman city.',
    tint: '#c9a961',
    emberIntensity: 0,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Antigua_ciudad_de_Pompeya%2C_Italia%2C_2023-03-27%2C_DD_210.jpg/1280px-Antigua_ciudad_de_Pompeya%2C_Italia%2C_2023-03-27%2C_DD_210.jpg',
    imageCaption: 'Excavated ruins in Regio VI, present day. Photograph, Diego Delso, 2023.'
  }
];
