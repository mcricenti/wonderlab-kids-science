import type { KidProfile, Lesson, QuizQuestion } from '../types/science';
import { pickQuestion } from '../engine/spacedRepetition';
import { toQuestion } from './variants';
import { ask, type QuestionSpec } from './variants/types';

/**
 * The "your turn" question after each scene of a mini-show, so a kid tries one idea
 * before the next one is taught. A step is the id of the memory card that the scene
 * teaches, or its own question when no card covers the scene.
 */
export const LESSON_STEPS: Record<string, (string | QuestionSpec)[]> = {
  'hb-skeleton': [
    'card-skel-count',
    'card-skel-skull',
    'card-skel-joints',
    ask(
      'What soft stuff inside your bones makes new blood?', ['Bone marrow', 'Peanut butter', 'Air'], 'It starts with “bone”.',
      'What part of your bones makes new blood cells?', ['Bone marrow', 'Cartilage', 'The joints', 'The growth plates'], 'It is the spongy tissue inside.',
      ['Yes! Soft bone marrow makes brand-new blood cells.', 'Right! Red bone marrow makes millions of fresh blood cells.']
    ),
  ],
  'hb-muscles': [
    'card-musc-count',
    'card-musc-pull',
    ask(
      'Your front arm muscle pulls your arm up. What is that muscle called?', ['The bicep', 'The skull', 'The toe'], 'Make a strong arm and feel the bump!',
      'What are the two partner muscles that bend and straighten your elbow?', ['Biceps and triceps', 'Heart and lungs', 'Skull and spine', 'Tendon and cartilage'], 'One is on the front of your arm and one is on the back.',
      ['Yes! Your bicep pulls your arm up, and your tricep pulls it straight.', 'Right! The biceps bends your elbow, and the triceps straightens it.']
    ),
    'card-musc-auto',
  ],
  'hb-heart': [
    'card-heart-size',
    ask(
      'How many rooms does your heart have?', ['4', '1', '100'], '2 upstairs and 2 downstairs.',
      'What stops blood from flowing backward in your heart?', ['One-way valves', 'Red blood cells', 'Your ribs', 'Your lungs'], 'They work like little doors, and they make the “lub-dub” sound.',
      ['Yes! Your heart has 4 rooms: 2 upstairs and 2 downstairs.', 'Right! One-way valves snap shut so blood can’t flow backward.']
    ),
    'card-heart-oxygen',
    'card-heart-artery',
  ],
  'hb-lungs': [
    'card-lung-trachea',
    'card-lung-co2',
    'card-lung-diaphragm',
    ask(
      'What wiggles in your throat when you talk?', ['Your voice box', 'Your teeth', 'Your food'], 'Put your hand on your throat and hum.',
      'What vibrates in your throat to make your voice?', ['Your vocal cords', 'Your diaphragm', 'Your alveoli', 'Your ribs'], 'They are two stretchy bands in your voice box.',
      ['Yes! Two stretchy bands in your voice box wiggle when you talk.', 'Right! Air makes your vocal cords vibrate, and that makes your voice.']
    ),
  ],
  'hb-digestion': ['card-dig-esophagus', 'card-dig-stomach', 'card-dig-small', 'card-dig-large'],
  'hb-brain': [
    'card-brain-boss',
    'card-brain-nerves',
    ask(
      'Where in your brain do pictures from your eyes go?', ['To the very back', 'To your nose', 'To your feet'], 'It is the opposite side from your face!',
      'Which part of your brain makes sense of what you see?', ['The back (occipital lobe)', 'The front, behind your forehead', 'The spinal cord', 'The sides, by your ears'], 'It is as far from your eyes as it can be.',
      ['Yes! Pictures from your eyes go to the very back of your brain.', 'Right! The occipital lobe, at the back, makes sense of what you see.']
    ),
    'card-brain-sleep',
  ],
  'hb-immune': ['card-imm-skin', 'card-imm-wbc', 'card-imm-memory', 'card-imm-soap'],

  'sp-sun': ['sp-sun-c-star', 'sp-sun-c-eight', 'sp-sun-c-daynight', 'sp-sun-c-year'],
  'sp-planets': [
    ask(
      'How many planets go around our Sun?', ['Eight', 'Two', 'One hundred'], 'It is the same as the legs on a spider.',
      'Which planet is closest to the Sun?', ['Mercury', 'Earth', 'Neptune', 'Jupiter'], 'It is the first M in My Very Educated Mother.',
      ['Yes! Eight planets go around our Sun.', 'Right! Mercury is the closest of the eight planets.']
    ),
    'sp-planets-c-mars',
    'sp-planets-c-rings',
    'sp-planets-c-jupiter',
  ],
  'sp-moon': ['sp-moon-c-light', 'sp-moon-c-phases', 'sp-moon-c-eclipse', 'sp-moon-c-walkers'],
  'sp-gravity': [
    ask(
      'You drop a ball. What pulls it down?', ['Gravity', 'The wind', 'A string'], 'It keeps your feet on the ground too.',
      'What keeps the Moon in orbit around Earth?', ['Gravity', 'Wind', 'Sunlight', 'Magnets'], 'It is the same pull that makes a ball fall.',
      ['Yes! Gravity pulls the ball down.', 'Right! Earth’s gravity holds the Moon in its orbit.']
    ),
    'sp-gravity-c-float',
    'sp-gravity-c-moongrav',
    'sp-gravity-c-blackhole',
  ],

  'oc-zones': ['oc-zones-c-cover', 'oc-zones-c-sunlight', 'oc-zones-c-midnight', 'oc-zones-c-pressure'],
  'oc-trench': ['oc-trench-c-deepest', 'oc-trench-c-everest', 'oc-trench-c-trieste', 'oc-trench-c-snailfish'],
  'oc-glow': [
    'oc-glow-c-biolum',
    'oc-glow-c-angler',
    'oc-glow-c-counter',
    ask(
      'Tell me one reason sea animals glow.', ['To find food', 'To read books', 'To cook dinner'], 'Remember the anglerfish’s light.',
      'What do some deep-sea shrimp do to startle a predator?', ['Spit out glowing goo', 'Roar loudly', 'Change into a fish', 'Dig a tunnel'], 'It is a bright, messy surprise.',
      ['Yes! Animals glow to find food, to hide, and to find friends.', 'Right! A cloud of glowing goo startles the predator while the shrimp gets away.']
    ),
  ],
  'oc-giants': ['oc-giants-c-camo', 'oc-giants-c-hearts', 'oc-giants-c-bluewhale', 'oc-giants-c-air'],

  'di-fossils': ['di-fossils-c-what', 'di-fossils-c-stone', 'di-fossils-c-paleo', 'di-fossils-c-when'],
  'di-looks': ['di-looks-c-teeth', 'di-looks-c-tracks', 'di-looks-c-feathers', 'di-looks-c-color'],
  'di-birds': ['di-birds-c-living', 'di-birds-c-raptor', 'di-birds-c-archaeo', 'di-birds-c-wishbone'],
  'di-asteroid': [
    'di-asteroid-c-size',
    'di-asteroid-c-dark',
    'di-asteroid-c-survivors',
    ask(
      'The big dinosaurs were gone. Which furry animals got more room to grow?', ['Mammals', 'Teddy bears', 'Fish'], 'You are one too!',
      'What do scientists call the time since the giant dinosaurs died out?', ['The Age of Mammals', 'The Age of Robots', 'The Ice Age', 'The Age of Fishes'], 'It is named for a group that includes whales, bats, and you.',
      ['Yes! Mammals had more room to grow.', 'Right! Mammals spread out and took many new forms, so we call it the Age of Mammals.']
    ),
  ],

  'er-layers': [
    ask(
      'If you cut Earth in half, what fruit would it look like?', ['A peach', 'A banana', 'A bunch of grapes'], 'It has a thin skin and a hard pit in the middle.',
      'How many main layers does Earth have?', ['4', '1', '10', '100'], 'Count them: crust, mantle, outer core, inner core.',
      ['Yes! A thin skin, a thick middle, and a hard pit, like a peach.', 'Right! The four main layers are the crust, mantle, outer core, and inner core.']
    ),
    'er-layers-c-crust',
    'er-layers-c-mantle',
    'er-layers-c-magnet',
  ],
  'er-volcano': ['er-volcano-c-magma', 'er-volcano-c-gas', 'er-volcano-c-maunaloa', 'er-volcano-c-olympus'],
  'er-rocks': ['er-rocks-c-igneous', 'er-rocks-c-sedimentary', 'er-rocks-c-metamorphic', 'er-rocks-c-cycle'],
  'er-quakes': ['er-quakes-c-plates', 'er-quakes-c-quake', 'er-quakes-c-ring', 'er-quakes-c-safety'],

  'tl-microbes': ['tl-microbes-c-microbe', 'tl-microbes-c-leeuwenhoek', 'tl-microbes-c-helpers', 'tl-microbes-c-wash'],
  'tl-tardigrades': [
    'tl-tardigrades-c-legs',
    'tl-tardigrades-c-tun',
    'tl-tardigrades-c-space',
    ask(
      'When is a tardigrade the toughest?', ['When it is dried up', 'When it is eating', 'When it is walking'], 'Think of the tiny dry ball.',
      'Are tardigrades impossible to hurt? Explain.', ['No, they are toughest only when dried up', 'Yes, nothing can hurt them', 'Yes, they live forever', 'No, they are always weak'], 'Active ones can be harmed by heat.',
      ['Yes! Tardigrades are toughest when they are dried up.', 'Right! Their toughness mostly works in the dried tun state.']
    ),
  ],
  'tl-skin': ['tl-skin-c-microbiome', 'tl-skin-c-mites', 'tl-skin-c-renew', 'tl-skin-c-shield'],

  'as-echo': ['as-echo-c-echo', 'as-echo-c-ultra', 'as-echo-c-dolphin', 'as-echo-c-notblind'],
  'as-senses': ['as-senses-c-colors', 'as-senses-c-punch', 'as-senses-c-shark', 'as-senses-c-bee'],
  'as-migrate': ['as-migrate-c-tern', 'as-migrate-c-monarch', 'as-migrate-c-turtle', 'as-migrate-c-why'],

  'ex-hotcold': ['ex-hotcold-c-hottest', 'ex-hotcold-c-coldest', 'ex-hotcold-c-penguins', 'ex-hotcold-c-thermophile'],
  'ex-tallest': [
    'ex-tallest-c-everest',
    'ex-tallest-c-maunakea',
    'ex-tallest-c-thinair',
    ask(
      'Explorers went more than two kilometers down. What did they climb into?', ['A cave', 'A closet', 'A bathtub'], 'It is dark, with tunnels and underground water.',
      'About how deep is the deepest known cave?', ['More than 2,200 meters', 'About 20 meters', 'About 200 meters', 'About 200 kilometers'], 'It is deeper than five skyscrapers stacked up.',
      ['Yes! They climbed down into a very deep cave.', 'Right! Veryovkina Cave in Georgia goes more than 2,200 meters down.']
    ),
  ],
  'ex-weather': ['ex-weather-c-atacama', 'ex-weather-c-antdesert', 'ex-weather-c-wettest', 'ex-weather-c-camel'],

  'bs-illusions': ['bs-illusions-c-brainsees', 'bs-illusions-c-upside', 'bs-illusions-c-blindspot', 'bs-illusions-c-illusion'],
  'bs-taste': [
    'bs-taste-c-five',
    'bs-taste-c-map',
    'bs-taste-c-smell',
    ask(
      'What can a very bitter taste tell you?', ['Be careful, it might not be good to eat', 'It is candy', 'It is bedtime'], 'Tastes help keep us safe.',
      'What can a strong bitter taste warn you about?', ['Possible poison', 'Lots of energy', 'Protein', 'Very cold food'], 'It is why kids often dislike bitter foods at first.',
      ['Yes! A very bitter taste can warn you that something isn’t good to eat.', 'Right! Strong bitterness can be a warning of possible poisons.']
    ),
  ],
  'bs-dreams': ['bs-dreams-c-memory', 'bs-dreams-c-rem', 'bs-dreams-c-muscles', 'bs-dreams-c-hours'],

  // In the units below, scene 1 teaches card 1, scene 2 teaches card 2, and so on.
  'fm-push': ['fm-push-c-force', 'fm-push-c-friction', 'fm-push-c-ice', 'fm-push-c-grip'],
  'fm-ramps': ['fm-ramps-c-gravity', 'fm-ramps-c-hammer', 'fm-ramps-c-steep', 'fm-ramps-c-ramp'],
  'fm-levers': ['fm-levers-c-fulcrum', 'fm-levers-c-longarm', 'fm-levers-c-balance', 'fm-levers-c-everyday'],
  'fm-wheels': ['fm-wheels-c-wheels', 'fm-wheels-c-axle', 'fm-wheels-c-pulley', 'fm-wheels-c-ropes'],

  'me-poles': ['me-poles-c-attract', 'me-poles-c-repel', 'me-poles-c-iron', 'me-poles-c-cut'],
  'me-earth': ['me-earth-c-core', 'me-earth-c-compass', 'me-earth-c-aurora', 'me-earth-c-flip'],
  'me-static': ['me-static-c-electrons', 'me-static-c-hair', 'me-static-c-stick', 'me-static-c-zap'],
  'me-circuits': ['me-circuits-c-loop', 'me-circuits-c-switch', 'me-circuits-c-conductor', 'me-circuits-c-safety'],

  'ls-shadows': ['ls-shadows-c-straight', 'ls-shadows-c-shadow', 'ls-shadows-c-size', 'ls-shadows-c-opaque'],
  'ls-rainbow': ['ls-rainbow-c-white', 'ls-rainbow-c-order', 'ls-rainbow-c-bounce', 'ls-rainbow-c-mix'],
  'ls-mirrors': ['ls-mirrors-c-reflect', 'ls-mirrors-c-refract', 'ls-mirrors-c-lens', 'ls-mirrors-c-eyes'],
  'ls-sound': ['ls-sound-c-vibrate', 'ls-sound-c-pitch', 'ls-sound-c-echo', 'ls-sound-c-space'],

  'mk-states': ['mk-states-c-solid', 'mk-states-c-liquid', 'mk-states-c-gas', 'mk-states-c-wiggle'],
  'mk-melt': ['mk-melt-c-freeze', 'mk-melt-c-float', 'mk-melt-c-bubbles', 'mk-melt-c-mountain'],
  'mk-mix': ['mk-mix-c-mixture', 'mk-mix-c-dissolve', 'mk-mix-c-salt', 'mk-mix-c-oil'],
  'mk-fizz': ['mk-fizz-c-fizz', 'mk-fizz-c-newstuff', 'mk-fizz-c-acid', 'mk-fizz-c-safe'],

  'wx-cycle': ['wx-cycle-c-evap', 'wx-cycle-c-cond', 'wx-cycle-c-precip', 'wx-cycle-c-reuse'],
  'wx-clouds': ['wx-clouds-c-dust', 'wx-clouds-c-grow', 'wx-clouds-c-shape', 'wx-clouds-c-six'],
  'wx-storms': ['wx-storms-c-spark', 'wx-storms-c-count', 'wx-storms-c-safety', 'wx-storms-c-rainbow'],
  'wx-seasons': ['wx-seasons-c-wind', 'wx-seasons-c-tilt', 'wx-seasons-c-opposite', 'wx-seasons-c-distance'],

  'pl-seed': ['pl-seed-c-inside', 'pl-seed-c-needs', 'pl-seed-c-root', 'pl-seed-c-sleep'],
  'pl-roots': ['pl-roots-c-roots', 'pl-roots-c-xylem', 'pl-roots-c-transpire', 'pl-roots-c-tallest'],
  'pl-sun': ['pl-sun-c-recipe', 'pl-sun-c-green', 'pl-sun-c-oxygen', 'pl-sun-c-fall'],
  'pl-pollen': ['pl-pollen-c-pollen', 'pl-pollen-c-bee', 'pl-pollen-c-fruit', 'pl-pollen-c-others'],

  'ah-camo': ['ah-camo-c-blend', 'ah-camo-c-fox', 'ah-camo-c-mimic', 'ah-camo-c-warn'],
  'ah-foodweb': ['ah-foodweb-c-producer', 'ah-foodweb-c-energy', 'ah-foodweb-c-decomposer', 'ah-foodweb-c-otter'],
  'ah-winter': ['ah-winter-c-heart', 'ah-winter-c-fat', 'ah-winter-c-bear', 'ah-winter-c-frog'],
  'ah-warm': ['ah-warm-c-warm', 'ah-warm-c-cold', 'ah-warm-c-food', 'ah-warm-c-tricky'],
  'ah-morph': ['ah-morph-c-stages', 'ah-morph-c-eat', 'ah-morph-c-pupa', 'ah-morph-c-nymph'],
};

/**
 * One question per scene for this kid. A step that uses a memory card takes a different
 * wording from the one the quiz at the end will use. Steps are practice: they never
 * change a card's place in the Memory Garden.
 */
export function getStepQuestions(lesson: Lesson, profile: KidProfile): QuizQuestion[] {
  return (LESSON_STEPS[lesson.id] ?? []).flatMap((step, i) => {
    if (typeof step !== 'string') return [toQuestion(step, `${lesson.id}-step-${i + 1}`, `${lesson.id}-step-${i + 1}`)];
    const question = lesson.quiz.find((q) => q.cardId === step);
    return question ? [pickQuestion(question, profile.cardProgress[step], 2)] : [];
  });
}
