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
