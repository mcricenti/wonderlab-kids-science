import type { Lesson, Segment, UnitLink } from '../types/science';
import { at } from './segments/build';
import { findLesson } from './segments';

/**
 * Pairs of lessons from different units that build on each other. Each bridge
 * sentence reads naturally from either lesson, so links work in both directions.
 */
export const UNIT_LINKS: UnitLink[] = [
  {
    a: 'hb-skeleton',
    b: 'sp-gravity',
    aCard: 'card-skel-count',
    bCard: 'sp-gravity-c-exercise',
    bridge: at(
      'Bones stay strong by working against gravity. In space, astronauts exercise every day so their bones don’t get weak!',
      'Bones stay strong by carrying weight against gravity. Floating in space, astronauts can lose bone strength, so they exercise about 2 hours a day.'
    ),
  },
  {
    a: 'hb-muscles',
    b: 'sp-gravity',
    aCard: 'card-musc-pull',
    bCard: 'sp-gravity-c-exercise',
    bridge: at(
      'Muscles need work to stay strong. Astronauts use special exercise machines in space!',
      'Without gravity to push against, muscles shrink. Astronauts use treadmills with harnesses and resistance machines to keep them strong.'
    ),
  },
  {
    a: 'hb-lungs',
    b: 'ex-tallest',
    aCard: 'card-lung-co2',
    bCard: 'ex-tallest-c-thinair',
    bridge: at(
      'Your lungs grab oxygen from the air. High on a mountain the air is thin, so lungs have to work extra hard!',
      'Your lungs pull oxygen from every breath. At the top of Everest each breath holds only about a third as much oxygen, so climbers breathe hard or use oxygen tanks.'
    ),
  },
  {
    a: 'hb-lungs',
    b: 'oc-giants',
    aCard: 'card-lung-trachea',
    bCard: 'oc-giants-c-air',
    bridge: at(
      'Whales have lungs just like you! They hold their breath and come up to breathe air.',
      'Whales are mammals with lungs like yours. They breathe through a blowhole and hold their breath on long dives.'
    ),
  },
  {
    a: 'hb-heart',
    b: 'oc-giants',
    aCard: 'card-heart-oxygen',
    bCard: 'oc-giants-c-hearts',
    bridge: at(
      'You have one heart. An octopus has three hearts!',
      'Your one heart pumps red blood. An octopus has three hearts pumping blue, copper-based blood.'
    ),
  },
  {
    a: 'hb-digestion',
    b: 'tl-microbes',
    aCard: 'card-dig-small',
    bCard: 'tl-microbes-c-helpers',
    bridge: at(
      'Trillions of helpful bacteria live in your tummy and help you digest your food!',
      'Your gut is home to trillions of helpful bacteria that break down food and make some vitamins.'
    ),
  },
  {
    a: 'hb-immune',
    b: 'tl-microbes',
    aCard: 'card-imm-soap',
    bCard: 'tl-microbes-c-wash',
    bridge: at(
      'Your germ-fighting team keeps bad microbes out, and washing hands helps it!',
      'Your immune system fights the few microbes that cause sickness. Handwashing removes many germs before they ever get in.'
    ),
  },
  {
    a: 'hb-immune',
    b: 'tl-skin',
    aCard: 'card-imm-skin',
    bCard: 'tl-skin-c-shield',
    bridge: at(
      'Your skin is the first wall that keeps germs out!',
      'Unbroken skin is your immune system’s first barrier, and friendly skin microbes help guard it.'
    ),
  },
  {
    a: 'hb-brain',
    b: 'bs-illusions',
    aCard: 'card-brain-boss',
    bCard: 'bs-illusions-c-brainsees',
    bridge: at(
      'Your brain builds every picture you see, and illusions can trick it!',
      'Your brain interprets every signal from your eyes. Optical illusions reveal the shortcuts it uses.'
    ),
  },
  {
    a: 'hb-brain',
    b: 'bs-dreams',
    aCard: 'card-brain-sleep',
    bCard: 'bs-dreams-c-memory',
    bridge: at(
      'Your brain stays busy at night, sorting what you learned today!',
      'Even asleep, your brain is busy strengthening memories and making dreams.'
    ),
  },
  {
    a: 'hb-digestion',
    b: 'bs-taste',
    aCard: 'card-dig-esophagus',
    bCard: 'bs-taste-c-five',
    bridge: at(
      'Eating starts in your mouth, where you taste your food!',
      'Digestion starts in your mouth, the same place your taste buds check your food.'
    ),
  },
  {
    a: 'sp-planets',
    b: 'er-volcano',
    aCard: 'sp-planets-c-mars',
    bCard: 'er-volcano-c-olympus',
    bridge: at(
      'The biggest volcano of all is on the planet Mars!',
      'Olympus Mons on Mars is the largest volcano in the solar system, about two and a half times as tall as Everest.'
    ),
  },
  {
    a: 'sp-sun',
    b: 'er-layers',
    aCard: 'sp-sun-c-star',
    bCard: 'er-layers-c-inner',
    bridge: at(
      'The center of Earth is about as hot as the outside of the Sun!',
      'Earth’s inner core is roughly as hot as the surface of the Sun.'
    ),
  },
  {
    a: 'er-layers',
    b: 'as-migrate',
    aCard: 'er-layers-c-magnet',
    bCard: 'as-migrate-c-turtle',
    bridge: at(
      'Earth’s metal core makes it a magnet, and sea turtles use that magnet like a map!',
      'The swirling outer core creates Earth’s magnetic field, which sea turtles and some birds use to navigate.'
    ),
  },
  {
    a: 'di-asteroid',
    b: 'sp-moon',
    aCard: 'di-asteroid-c-crater',
    bCard: 'sp-moon-c-walkers',
    bridge: at(
      'Space rocks made the round craters on the Moon, just like the one that hit Earth!',
      'The Moon’s craters were made by impacts like the Chicxulub asteroid. With no wind or rain, the Moon keeps its craters.'
    ),
  },
  {
    a: 'di-fossils',
    b: 'er-rocks',
    aCard: 'di-fossils-c-stone',
    bCard: 'er-rocks-c-sedimentary',
    bridge: at(
      'Fossils are found in layer rocks made from mud and sand!',
      'Most fossils are found in sedimentary rock, formed from the mud and sand that buried ancient life.'
    ),
  },
  {
    a: 'di-birds',
    b: 'as-migrate',
    aCard: 'di-birds-c-living',
    bCard: 'as-migrate-c-tern',
    bridge: at(
      'The Arctic tern is a living dinosaur that flies pole to pole!',
      'Birds are living dinosaurs, and some, like the Arctic tern, make the longest journeys of any animal.'
    ),
  },
  {
    a: 'oc-trench',
    b: 'ex-tallest',
    aCard: 'oc-trench-c-everest',
    bCard: 'ex-tallest-c-everest',
    bridge: at(
      'Mount Everest could fit inside the Mariana Trench with water on top!',
      'Challenger Deep is deeper than Mount Everest is tall: Everest’s peak would sit more than 2 km underwater.'
    ),
  },
  {
    a: 'oc-trench',
    b: 'er-quakes',
    aCard: 'oc-trench-c-deepest',
    bCard: 'er-quakes-c-plates',
    bridge: at(
      'Deep ocean trenches form where Earth’s puzzle plates push together!',
      'The Mariana Trench formed where one tectonic plate dives beneath another, part of the Ring of Fire.'
    ),
  },
  {
    a: 'oc-glow',
    b: 'tl-microbes',
    aCard: 'oc-glow-c-angler',
    bCard: 'tl-microbes-c-helpers',
    bridge: at(
      'The anglerfish’s glowing light is made by tiny bacteria!',
      'The anglerfish’s lure glows because of bioluminescent bacteria living inside it.'
    ),
  },
  {
    a: 'oc-glow',
    b: 'as-senses',
    aCard: 'oc-glow-c-biolum',
    bCard: 'as-senses-c-colors',
    bridge: at(
      'Deep-sea animals flash lights to talk, and other animals have super eyes to see!',
      'Light signals only work if someone can see them: deep-sea eyes and mantis shrimp eyes are tuned to their worlds.'
    ),
  },
  {
    a: 'tl-tardigrades',
    b: 'ex-hotcold',
    aCard: 'tl-tardigrades-c-tun',
    bCard: 'ex-hotcold-c-coldest',
    bridge: at(
      'Tiny water bears can live through super cold, just like Antarctic animals!',
      'Dried tardigrades survive freezing cold, and heat-loving microbes thrive in near-boiling springs.'
    ),
  },
  {
    a: 'as-senses',
    b: 'bs-illusions',
    aCard: 'as-senses-c-bee',
    bCard: 'bs-illusions-c-brainsees',
    bridge: at(
      'Bees and mantis shrimp see colors we can’t. Every brain builds its own picture!',
      'Different animals detect different light, like UV, and each brain builds its own picture of the world.'
    ),
  },
  {
    a: 'as-echo',
    b: 'oc-giants',
    aCard: 'as-echo-c-dolphin',
    bCard: 'oc-giants-c-air',
    bridge: at(
      'Dolphins and whales use clicking echoes to find food in the ocean!',
      'Toothed whales, like dolphins and sperm whales, echolocate with clicks to hunt in dark water.'
    ),
  },
  {
    a: 'ex-weather',
    b: 'sp-planets',
    aCard: 'ex-weather-c-atacama',
    bCard: 'sp-planets-c-mars',
    bridge: at(
      'The Atacama Desert is so dry that it is like Mars!',
      'NASA tests Mars rover gear in Chile’s Atacama Desert because it is so Mars-like.'
    ),
  },
  {
    a: 'fm-ramps',
    b: 'sp-gravity',
    aCard: 'fm-ramps-c-hammer',
    bCard: 'sp-gravity-c-moongrav',
    bridge: at(
      'Gravity pulls on Earth and on the Moon. On the Moon it pulls less, and there is no air!',
      'Gravity makes things fall on both worlds. The Moon’s pull is about one sixth of Earth’s, and with no air a feather falls as fast as a hammer.'
    ),
  },
  {
    a: 'fm-levers',
    b: 'hb-muscles',
    aCard: 'fm-levers-c-everyday',
    bCard: 'card-musc-pull',
    bridge: at(
      'Your arm is a lever! Your muscle pulls, and your elbow is the turning spot.',
      'Your forearm is a lever with your elbow as the fulcrum, and your biceps can only pull, never push.'
    ),
  },
  {
    a: 'fm-push',
    b: 'ex-hotcold',
    aCard: 'fm-push-c-ice',
    bCard: 'ex-hotcold-c-coldest',
    bridge: at(
      'Ice is slippery! Antarctica is covered in it.',
      'Ice has very low friction, even far below freezing, and Antarctica is covered by a giant sheet of it.'
    ),
  },
  {
    a: 'fm-wheels',
    b: 'hb-skeleton',
    aCard: 'fm-wheels-c-pulley',
    bCard: 'card-skel-joints',
    bridge: at(
      'Pulleys and joints both help things turn and move!',
      'Your joints and tendons work with your bones a bit like ropes and pulleys, turning a muscle’s pull into motion.'
    ),
  },
  {
    a: 'me-earth',
    b: 'er-layers',
    aCard: 'me-earth-c-core',
    bCard: 'er-layers-c-magnet',
    bridge: at(
      'The melted metal deep inside Earth makes it a giant magnet!',
      'Earth’s liquid outer core is where its magnetic field is made.'
    ),
  },
  {
    a: 'me-earth',
    b: 'as-migrate',
    aCard: 'me-earth-c-compass',
    bCard: 'as-migrate-c-turtle',
    bridge: at(
      'A compass feels Earth’s magnet, and so does a sea turtle!',
      'A compass needle lines up with Earth’s magnetic field, and sea turtles can sense that field to find their way.'
    ),
  },
  {
    a: 'me-circuits',
    b: 'hb-brain',
    aCard: 'me-circuits-c-loop',
    bCard: 'card-brain-nerves',
    bridge: at(
      'Wires carry electricity, and your nerves carry tiny electric messages!',
      'Circuits send electricity along wires. Your nerves send electrical signals too, though they work in a different way.'
    ),
  },
  {
    a: 'me-static',
    b: 'wx-storms',
    aCard: 'me-static-c-zap',
    bCard: 'wx-storms-c-spark',
    bridge: at(
      'A zap from a doorknob is like a teeny tiny lightning bolt!',
      'A doorknob shock and a lightning bolt are both static electricity jumping through the air.'
    ),
  },
  {
    a: 'me-poles',
    b: 'er-rocks',
    aCard: 'me-poles-c-iron',
    bCard: 'er-rocks-c-igneous',
    bridge: at(
      'Some rocks have iron in them, and magnets pull on iron!',
      'Many dark igneous rocks hold tiny grains of magnetite, an iron mineral that a magnet can pull.'
    ),
  },
  {
    a: 'ls-mirrors',
    b: 'bs-illusions',
    aCard: 'ls-mirrors-c-eyes',
    bCard: 'bs-illusions-c-upside',
    bridge: at(
      'The lens in your eye bends light and makes an upside-down picture!',
      'The lens in your eye focuses light on your retina, and the picture lands there upside down.'
    ),
  },
  {
    a: 'ls-sound',
    b: 'as-echo',
    aCard: 'ls-sound-c-echo',
    bCard: 'as-echo-c-echo',
    bridge: at(
      'Bats use echoes to find their way in the dark!',
      'An echo is reflected sound, and bats read echoes to find their food in the dark.'
    ),
  },
  {
    a: 'ls-rainbow',
    b: 'as-senses',
    aCard: 'ls-rainbow-c-white',
    bCard: 'as-senses-c-bee',
    bridge: at(
      'We see rainbow colors, and bees can see one more that we can’t!',
      'White light spreads into the colors we see. Just past violet is ultraviolet, which bees can see and we can’t.'
    ),
  },
  {
    a: 'ls-rainbow',
    b: 'wx-storms',
    aCard: 'ls-rainbow-c-order',
    bCard: 'wx-storms-c-rainbow',
    bridge: at(
      'Raindrops split sunlight and make a rainbow in the sky!',
      'A raindrop bends and splits sunlight the way a prism does, so rainbow colors always come in the same order.'
    ),
  },
  {
    a: 'ls-shadows',
    b: 'sp-moon',
    aCard: 'ls-shadows-c-shadow',
    bCard: 'sp-moon-c-eclipse',
    bridge: at(
      'When the Moon blocks the Sun, its shadow lands on Earth!',
      'A solar eclipse is a giant shadow: the Moon blocks sunlight, and its shadow falls on Earth.'
    ),
  },
  {
    a: 'mk-melt',
    b: 'wx-cycle',
    aCard: 'mk-melt-c-freeze',
    bCard: 'wx-cycle-c-evap',
    bridge: at(
      'Water can be ice, water, or a gas, both in the kitchen and in the sky!',
      'Melting, freezing, and evaporating happen in a pot and all over the planet. Together they drive the water cycle.'
    ),
  },
  {
    a: 'mk-melt',
    b: 'ex-tallest',
    aCard: 'mk-melt-c-mountain',
    bCard: 'ex-tallest-c-thinair',
    bridge: at(
      'High on a mountain the air is thin, so water boils when it’s less hot!',
      'Thin air on Everest means less oxygen in each breath, and also a lower boiling point for water.'
    ),
  },
  {
    a: 'mk-fizz',
    b: 'er-volcano',
    aCard: 'mk-fizz-c-fizz',
    bCard: 'er-volcano-c-gas',
    bridge: at(
      'Gas makes a kitchen volcano fizz, and gas makes a real one erupt!',
      'Bubbles of gas drive both: carbon dioxide in a kitchen volcano, and trapped gases in real magma.'
    ),
  },
  {
    a: 'mk-states',
    b: 'er-layers',
    aCard: 'mk-states-c-liquid',
    bCard: 'er-layers-c-mantle',
    bridge: at(
      'Even rock and metal can melt or squish when they’re super hot!',
      'Heat changes matter deep in Earth too: the outer core is liquid metal, and the mantle’s hot rock flows very slowly.'
    ),
  },
  {
    a: 'mk-mix',
    b: 'oc-zones',
    aCard: 'mk-mix-c-salt',
    bCard: 'oc-zones-c-cover',
    bridge: at(
      'The sea is salty, and the salt is hiding in the water!',
      'Seawater is a solution: salt is dissolved all through the ocean that covers most of Earth.'
    ),
  },
  {
    a: 'wx-seasons',
    b: 'sp-sun',
    aCard: 'wx-seasons-c-tilt',
    bCard: 'sp-sun-c-year',
    bridge: at(
      'Earth goes around the Sun once a year, and its tilt makes the seasons!',
      'One trip around the Sun takes a year. Earth’s tilt, not its distance, turns that trip into seasons.'
    ),
  },
  {
    a: 'wx-seasons',
    b: 'as-migrate',
    aCard: 'wx-seasons-c-opposite',
    bCard: 'as-migrate-c-tern',
    bridge: at(
      'The Arctic tern flies from summer in the north to summer in the south!',
      'North and south have opposite seasons, so the Arctic tern gets two summers a year by flying between them.'
    ),
  },
  {
    a: 'wx-clouds',
    b: 'ex-weather',
    aCard: 'wx-clouds-c-grow',
    bCard: 'ex-weather-c-wettest',
    bridge: at(
      'Some places get lots of rain, and some get almost none!',
      'Rain falls when cloud drops grow heavy. In Mawsynram that happens so often that it’s one of the wettest places on Earth.'
    ),
  },
  {
    a: 'pl-seed',
    b: 'di-fossils',
    aCard: 'pl-seed-c-sleep',
    bCard: 'di-fossils-c-when',
    bridge: at(
      'One seed waited 2,000 years. Fossils waited millions and millions!',
      'A 2,000-year-old seed sounds ancient, but dinosaur fossils are more than 30,000 times older.'
    ),
  },
  {
    a: 'pl-roots',
    b: 'wx-cycle',
    aCard: 'pl-roots-c-transpire',
    bCard: 'wx-cycle-c-evap',
    bridge: at(
      'Plants breathe out water, and it goes up to make clouds!',
      'Water vapor leaving leaves joins the water that evaporates from the sea, so plants are part of the water cycle.'
    ),
  },
  {
    a: 'pl-sun',
    b: 'hb-lungs',
    aCard: 'pl-sun-c-oxygen',
    bCard: 'card-lung-co2',
    bridge: at(
      'Plants make the oxygen that you breathe in!',
      'You breathe in oxygen and breathe out carbon dioxide. Plants use carbon dioxide and give off oxygen.'
    ),
  },
  {
    a: 'pl-sun',
    b: 'oc-zones',
    aCard: 'pl-sun-c-green',
    bCard: 'oc-zones-c-sunlight',
    bridge: at(
      'Tiny green things in the sunny top of the sea make food from light!',
      'Photosynthesis needs light, so the ocean’s plankton can only make food in the sunlight zone.'
    ),
  },
  {
    a: 'pl-pollen',
    b: 'as-senses',
    aCard: 'pl-pollen-c-bee',
    bCard: 'as-senses-c-bee',
    bridge: at(
      'Some flowers have secret marks that only bees can see!',
      'Many flowers have ultraviolet patterns that guide bees to the nectar, and to the pollen.'
    ),
  },
  {
    a: 'ah-camo',
    b: 'oc-giants',
    aCard: 'ah-camo-c-blend',
    bCard: 'oc-giants-c-camo',
    bridge: at(
      'An octopus is a hiding champion, too!',
      'A moth can’t choose its color, but an octopus can change its color and texture in a blink.'
    ),
  },
  {
    a: 'ah-foodweb',
    b: 'pl-sun',
    aCard: 'ah-foodweb-c-producer',
    bCard: 'pl-sun-c-recipe',
    bridge: at(
      'Plants catch sunshine, and then everyone else gets to eat!',
      'Photosynthesis is where nearly every food web begins: plants turn light into food.'
    ),
  },
  {
    a: 'ah-foodweb',
    b: 'tl-microbes',
    aCard: 'ah-foodweb-c-decomposer',
    bCard: 'tl-microbes-c-helpers',
    bridge: at(
      'Tiny microbes are on nature’s cleanup crew!',
      'Bacteria aren’t only in your gut. In soil, they break down dead things and recycle nutrients.'
    ),
  },
  {
    a: 'ah-winter',
    b: 'bs-dreams',
    aCard: 'ah-winter-c-heart',
    bCard: 'bs-dreams-c-hours',
    bridge: at(
      'You sleep every night. A groundhog rests for most of the winter!',
      'Sleep and hibernation are different. Your body stays warm all night, but a hibernating groundhog cools almost to freezing.'
    ),
  },
  {
    a: 'ah-warm',
    b: 'di-birds',
    aCard: 'ah-warm-c-warm',
    bCard: 'di-birds-c-living',
    bridge: at(
      'Birds make their own heat, and birds are living dinosaurs!',
      'Birds are warm-blooded, and they are living dinosaurs. Scientists study how warm their extinct relatives ran.'
    ),
  },
  {
    a: 'ah-morph',
    b: 'as-migrate',
    aCard: 'ah-morph-c-stages',
    bCard: 'as-migrate-c-monarch',
    bridge: at(
      'The caterpillar becomes a monarch, and then it flies to Mexico!',
      'After four life stages, some monarchs fly thousands of kilometers to spend the winter in Mexico.'
    ),
  },
];

export interface LinkedLesson {
  lesson: Lesson;
  segment: Segment;
  bridge: UnitLink['bridge'];
  /** The memory card in that lesson that ties in best */
  cardId: string;
}

/** The lessons linked to this one, each with the sentence that connects them. */
export function getLinkedLessons(lessonId: string): LinkedLesson[] {
  const out: LinkedLesson[] = [];
  for (const link of UNIT_LINKS) {
    if (link.a !== lessonId && link.b !== lessonId) continue;
    const [otherId, cardId] = link.a === lessonId ? [link.b, link.bCard] : [link.a, link.aCard];
    const found = findLesson(otherId);
    if (found) out.push({ ...found, bridge: link.bridge, cardId });
  }
  return out;
}
