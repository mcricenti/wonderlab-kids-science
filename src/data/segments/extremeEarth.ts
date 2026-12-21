import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'extreme-earth';

export const EXTREME_LESSONS: LessonSpec[] = [
  /* 1. HOTTEST & COLDEST ---------------------------------------------------- */
  {
    id: 'ex-hotcold',
    title: 'The Hottest & Coldest Places',
    subtitle: at('Super hot deserts and freezing ice lands!', 'Record heat in Death Valley, record cold in Antarctica, and life that copes'),
    emoji: '🌡️',
    palette: 'rose',
    sticker: { title: 'Temperature Trekker', description: 'Visited Earth’s hottest and coldest places!' },
    slides: [
      {
        title: at('Super Hot Death Valley', 'Earth’s Hottest Air'),
        narration: at(
          'Death Valley in California is one of the hottest places on Earth. One summer day it got hotter than a really hot bath, way, way hotter!',
          'The hottest air temperature on the official world record list is 56.7°C (134°F), measured in Death Valley, California, in 1913. Its low, deep valley traps hot air, and its ground can get hot enough to burn bare feet.'
        ),
      },
      {
        title: at('Freezing Antarctica', 'Earth’s Coldest Air'),
        narration: at(
          'Antarctica, at the bottom of the world, is the coldest place on Earth. It is so cold that a cup of hot water thrown in the air turns into snow!',
          'The coldest air temperature ever measured at a weather station is −89.2°C (−128.6°F) at Vostok Station, Antarctica, in 1983. Satellites have spotted even colder spots on the high ice sheet, around −94°C.'
        ),
        whoaFact: at('Antarctica is covered by ice more than a mile thick!', 'Antarctica’s ice sheet averages about 2 kilometers thick and holds most of Earth’s fresh water.'),
      },
      {
        title: at('Penguin Huddles', 'How Animals Survive the Cold'),
        narration: at(
          'Emperor penguins stay warm in the freezing winter by snuggling together in a giant huddle. They take turns standing in the warm middle!',
          'Emperor penguins breed during the Antarctic winter. Thousands huddle together and slowly shuffle so each bird gets a turn in the warm center. Thick fat and tightly packed feathers help too.'
        ),
        tryItNow: at(
          'Hold an ice cube in a mitten, then without. Which hand stays warmer? Penguins have feathers like a warm mitten!',
          'Fill two zip bags with ice water. Coat the inside of one with a layer of vegetable shortening, then put your hand in each. The fat layer works like penguin blubber.'
        ),
      },
      {
        title: at('Life Loves Hot Water Too', 'Heat-Loving Microbes'),
        narration: at(
          'Some tiny microbes live in hot springs that would be way too hot for us. They love the heat!',
          'Microbes called thermophiles thrive in hot springs, like those in Yellowstone, where the water can be close to boiling. Their colorful mats paint the springs in bright oranges and yellows. Some deep-sea vent microbes survive even hotter water.'
        ),
        scienceWord: {
          term: 'Thermophile',
          pronunciation: 'THUR-moh-file',
          meaning: at('A tiny living thing that loves heat.', 'An organism that thrives at high temperatures.'),
        },
      },
    ],
    labPrompt: at('Tap each place, then order them from coldest to hottest!', 'Discover each extreme spot, then order them from coldest to hottest.'),
    lab: {
      title: 'Thermometer Tour',
      items: [
        { id: 'vostok', emoji: '🧊', name: 'Vostok, Antarctica', fact: at('The coldest place ever measured!', 'Record low: −89.2°C at a weather station.') },
        { id: 'north', emoji: '❄️', name: 'Arctic Winter', fact: at('Very cold, with lots of sea ice.', 'Winter temperatures often fall below −30°C.') },
        { id: 'home', emoji: '🏡', name: 'Your Room', fact: at('Nice and comfy!', 'Around 20°C: just right for people.') },
        { id: 'desert', emoji: '🏜️', name: 'Death Valley', fact: at('The hottest air ever recorded!', 'Record high air temperature: 56.7°C in 1913.') },
        { id: 'spring', emoji: '♨️', name: 'Yellowstone Hot Spring', fact: at('Water almost hot enough to boil!', 'Close to boiling, yet full of colorful heat-loving microbes.') },
      ],
      sort: {
        prompt: at('Order the places from coldest to hottest!', 'Order these from coldest to hottest.'),
        order: ['vostok', 'north', 'home', 'desert', 'spring'],
        firstLabel: 'Coldest',
        lastLabel: 'Hottest',
      },
    },
    facts: [
      {
        key: 'hottest',
        emoji: '🏜️',
        title: 'Hottest Air Ever',
        summary: at('Death Valley had the hottest air ever measured.', 'The official record high is 56.7°C (134°F), in Death Valley, California, in 1913.'),
        prompt: at('Where was the hottest air ever measured?', 'Where is the official hottest air temperature on record?'),
        little: ['Death Valley', 'Antarctica', 'The North Pole'],
        big: ['Death Valley, California', 'The Sahara, at the equator', 'Mount Everest', 'Hawaii'],
        hint: at('It is a desert valley in California.', 'It was 56.7°C (134°F) in 1913.'),
        explanation: at('Yes! Super hot Death Valley.', 'Right! Death Valley holds the official record.'),
      },
      {
        key: 'coldest',
        emoji: '🧊',
        title: 'Coldest Place',
        summary: at('Antarctica is the coldest place on Earth.', 'The record low, −89.2°C, was measured at Vostok Station, Antarctica.'),
        prompt: at('What is the coldest place on Earth?', 'Where was the coldest temperature measured at a weather station?'),
        little: ['Antarctica', 'A beach', 'The desert'],
        big: ['Vostok Station, Antarctica', 'The North Pole', 'Siberia in summer', 'The top of Mount Kilimanjaro'],
        hint: at('At the very bottom of the world.', 'It is a research station on the Antarctic ice sheet.'),
        explanation: at('Yes! Freezing Antarctica.', 'Correct! −89.2°C at Vostok Station.'),
      },
      {
        key: 'penguins',
        emoji: '🐧',
        title: 'Penguin Huddles',
        summary: at('Emperor penguins huddle and take turns in the warm middle.', 'Emperor penguins huddle in the Antarctic winter, shuffling so each gets time in the warm center.'),
        prompt: at('How do emperor penguins stay warm?', 'How do emperor penguins survive the Antarctic winter?'),
        little: ['They huddle together', 'They wear jackets', 'They fly to the beach'],
        big: ['Huddling and taking turns in the warm middle', 'Flying north for winter', 'Sleeping in caves', 'Building fires'],
        hint: at('They snuggle in a big group.', 'They take turns in the center.'),
        explanation: at('Yes! A big cozy huddle.', 'Right! Huddling shares warmth.'),
      },
      {
        key: 'thermophile',
        emoji: '♨️',
        title: 'Heat-Loving Microbes',
        summary: at('Some microbes live in super hot springs.', 'Thermophiles thrive in near-boiling hot springs like Yellowstone’s.'),
        prompt: at('Can anything live in super hot springs?', 'What are thermophiles?'),
        little: ['Yes, heat-loving microbes', 'No, nothing can', 'Only fish'],
        big: ['Microbes that thrive in very hot places', 'Animals that hate heat', 'Hot rocks', 'Thermometers'],
        hint: at('Tiny things that love heat.', '"Thermo" means heat and "phile" means lover.'),
        explanation: at('Yes! Tiny heat-lovers live there.', 'Correct! Thermophiles love the heat.'),
      },
    ],
  },

  /* 2. TALLEST & DEEPEST ---------------------------------------------------- */
  {
    id: 'ex-tallest',
    title: 'Tallest Mountains & Thin Air',
    subtitle: at('The tallest mountains and why the air gets thin!', 'Everest, Mauna Kea, Chimborazo, and breathing up high'),
    emoji: '🏔️',
    palette: 'sky',
    sticker: { title: 'Summit Seeker', description: 'Climbed to the top of the world!' },
    slides: [
      {
        title: at('The Highest Mountain', 'Mount Everest'),
        narration: at(
          'Mount Everest is the highest mountain on Earth. Its top is higher than some airplanes fly!',
          'Mount Everest, on the border of Nepal and China, rises about 8,849 meters above sea level, the highest point on Earth. Its summit is almost as high as the cruising height of many passenger jets.'
        ),
      },
      {
        title: at('A Hidden Giant', 'Mauna Kea: Tallest From Base to Top'),
        narration: at(
          'In Hawaii there is a mountain called Mauna Kea. Most of it is hidden under the ocean! From the seafloor to its top, it is even taller than Everest.',
          'Mauna Kea in Hawaii rises about 4,200 meters above sea level, but it starts deep on the ocean floor. Measured from its base to its peak, it is over 10,000 meters, taller than Everest.'
        ),
        whoaFact: at('Earth is a little bit fat around the middle!', 'Because Earth bulges at the equator, the top of Chimborazo in Ecuador is the point farthest from Earth’s center.'),
      },
      {
        title: at('Thin Air', 'Why Climbers Carry Oxygen'),
        narration: at(
          'High up on a mountain, the air is thin. Each breath has less oxygen, so climbers get tired fast. Many carry tanks of oxygen to help them breathe!',
          'Air gets thinner the higher you go. At Everest’s summit, each breath holds only about a third as much oxygen as at sea level. Most climbers use bottled oxygen, and they spend weeks getting used to the height.'
        ),
        scienceWord: {
          term: 'Altitude',
          pronunciation: 'AL-tih-tood',
          meaning: at('How high up something is.', 'Height above sea level.'),
        },
      },
      {
        title: at('Deep Caves', 'The Deepest Cave'),
        narration: at(
          'Explorers have climbed down into a cave more than two kilometers deep, deeper than five skyscrapers stacked up! They squeeze through tunnels and swim through underground water.',
          'The deepest known cave, Veryovkina Cave in the country of Georgia, goes more than 2,200 meters down. Cavers spend days underground, climbing ropes and diving through flooded passages.'
        ),
        tryItNow: at(
          'Run in place for 20 seconds, then feel your fast breathing. On a high mountain, breathing feels hard like that even when you walk!',
          'Count your breaths in one minute while sitting, then after jogging in place. Climbers at high altitude breathe fast even when resting.'
        ),
      },
    ],
    labPrompt: at('Tap each extreme place, then order them from lowest to highest!', 'Discover each place, then order them from lowest to highest point.'),
    lab: {
      title: 'Up and Down the World',
      items: [
        { id: 'cave', emoji: '🕳️', name: 'Deepest Cave', fact: at('A cave more than 2 kilometers deep!', 'Veryovkina Cave: more than 2,200 m deep.') },
        { id: 'sea', emoji: '🏖️', name: 'Sea Level', fact: at('The beach is where we start measuring!', 'Heights are measured from sea level.') },
        { id: 'maunakea', emoji: '🌺', name: 'Mauna Kea', fact: at('Mostly hidden under the ocean!', '~4,200 m above sea level, over 10,000 m from its base.') },
        { id: 'everest', emoji: '🏔️', name: 'Mount Everest', fact: at('The highest mountain on Earth!', '8,849 m above sea level: the highest point on Earth.') },
        { id: 'jet', emoji: '✈️', name: 'Jet Cruising Height', fact: at('Airplanes fly up near the top of Everest!', 'Many airliners cruise around 10,000 to 12,000 m.') },
      ],
      sort: {
        prompt: at('Order from the lowest place to the highest!', 'Order these from lowest to highest above sea level.'),
        order: ['cave', 'sea', 'maunakea', 'everest', 'jet'],
        firstLabel: 'Lowest',
        lastLabel: 'Highest',
      },
    },
    facts: [
      {
        key: 'everest',
        emoji: '🏔️',
        title: 'Highest Mountain',
        summary: at('Mount Everest is the highest mountain.', 'Everest (8,849 m) is the highest point above sea level.'),
        prompt: at('What is the highest mountain on Earth?', 'Which mountain reaches highest above sea level?'),
        little: ['Mount Everest', 'A sand dune', 'A hill in the park'],
        big: ['Mount Everest', 'Mauna Kea', 'Mount Fuji', 'Mount Kilimanjaro'],
        hint: at('It is in the Himalaya mountains.', 'It is about 8,849 meters high.'),
        explanation: at('Yes! Everest is the highest.', 'Right! Everest is the highest above sea level.'),
      },
      {
        key: 'maunakea',
        emoji: '🌺',
        title: 'Mauna Kea',
        summary: at('Mauna Kea is taller than Everest from bottom to top, but most is underwater.', 'Measured base to peak (over 10,000 m), Mauna Kea is taller than Everest.'),
        prompt: at('Which mountain is mostly hidden under the ocean?', 'Why can Mauna Kea be called taller than Everest?'),
        little: ['Mauna Kea', 'Mount Everest', 'A snowman'],
        big: ['Its base starts deep on the ocean floor', 'It is higher above sea level', 'It keeps growing every second', 'It is measured in feet, not meters'],
        hint: at('It is in Hawaii.', 'Think about where the mountain starts.'),
        explanation: at('Yes! Mauna Kea’s bottom is deep underwater.', 'Correct! From base to peak it beats Everest.'),
      },
      {
        key: 'thinair',
        emoji: '🫁',
        title: 'Thin Air Up High',
        summary: at('High up, the air has less oxygen in each breath.', 'At high altitude each breath holds less oxygen; on Everest about a third as much.'),
        prompt: at('Why do climbers carry oxygen tanks?', 'Why is it hard to breathe at the top of Everest?'),
        little: ['The air is thin up high', 'To make bubbles', 'To cook food'],
        big: ['Each breath has much less oxygen', 'The air is full of smoke', 'It is too windy to open your mouth', 'There is no air at all'],
        hint: at('Less air in each breath.', 'The air gets thinner as you go up.'),
        explanation: at('Yes! Thin air means less oxygen.', 'Right! About a third as much oxygen per breath.'),
      },
      {
        key: 'bulge',
        emoji: '🌐',
        title: 'Earth’s Bulge',
        summary: at('Earth is a bit wider at the middle.', 'Earth bulges at the equator, so Chimborazo’s peak is farthest from Earth’s center.'),
        prompt: at('What shape is Earth, really?', 'Which mountaintop is farthest from Earth’s center, and why?'),
        little: ['A bit wider in the middle', 'A perfect cube', 'Flat like a pancake'],
        big: ['Chimborazo, because Earth bulges at the equator', 'Everest, because it is highest', 'Mauna Kea, because it is in the ocean', 'K2, because it is coldest'],
        hint: at('It spins, so its middle bulges a little.', 'It is near the equator in Ecuador.'),
        explanation: at('Yes! A little wider at the middle.', 'Correct! The equator bulge lifts Chimborazo farthest out.'),
      },
    ],
  },

  /* 3. DRIEST, WETTEST & WINDIEST ------------------------------------------- */
  {
    id: 'ex-weather',
    title: 'Driest, Wettest & Windiest',
    subtitle: at('Deserts with no rain and towns with tons of rain!', 'The Atacama, Antarctica’s secret desert, Mawsynram rain, and record wind'),
    emoji: '🌪️',
    palette: 'teal',
    sticker: { title: 'Weather Wizard', description: 'Explored Earth’s wildest weather!' },
    slides: [
      {
        title: at('Driest Desert', 'The Atacama Desert'),
        narration: at(
          'The Atacama Desert in South America is so dry that some spots have almost never had rain. Scientists test Mars rovers there because it is like Mars!',
          'The Atacama Desert in Chile is the driest non-polar desert. Some weather stations there have barely ever recorded rain. Its dry soil is so Mars-like that NASA tests rover equipment there.'
        ),
      },
      {
        title: at('Antarctica Is a Desert!', 'A Frozen Desert'),
        narration: at(
          'A desert is a place with very little rain or snow. Antarctica gets so little snowfall that it is the biggest desert in the world, even though it is icy!',
          'Deserts are defined by how little precipitation they get, not by heat. Antarctica gets so little new snow each year that it is the largest desert on Earth. Its ice built up slowly over hundreds of thousands of years.'
        ),
        scienceWord: {
          term: 'Desert',
          pronunciation: 'DEZ-ert',
          meaning: at('A place that gets very little rain or snow.', 'A region that gets very little precipitation, hot or cold.'),
        },
      },
      {
        title: at('So Much Rain!', 'The Wettest Places'),
        narration: at(
          'A village in India called Mawsynram gets more rain than almost anywhere. It rains so much that people use big umbrella-hats!',
          'Mawsynram in northeast India averages nearly 12 meters of rain a year, mostly during the monsoon. Locals use full-body woven umbrellas called knups to work outside.'
        ),
        whoaFact: at('The windiest gust ever measured was faster than a race car!', 'The fastest wind gust measured outside a tornado was 408 km/h, on Barrow Island, Australia, during a 1996 cyclone.'),
      },
      {
        title: at('Desert Survival Tricks', 'How Life Copes With Dryness'),
        narration: at(
          'Cactus plants store water in their thick stems. And camel humps are full of fat, not water!',
          'Cacti store water in thick stems and have spines instead of leaves to lose less water. Camels store fat in their humps, not water; they survive by losing very little water and drinking huge amounts when they can.'
        ),
        tryItNow: at(
          'Put a wet paper towel in the sun and another in the shade. Which dries first? Deserts dry things out fast!',
          'Wrap one wet sponge in plastic wrap and leave another open in the sun. The wrapped one stays wet longer, like a cactus’s waxy skin.'
        ),
      },
    ],
    labPrompt: at('Tap each wild weather place!', 'Discover each weather record and survival trick.'),
    lab: {
      title: 'Wild Weather Records',
      items: [
        { id: 'atacama', emoji: '🏜️', name: 'Atacama Desert', fact: at('So dry it is like Mars!', 'Driest non-polar desert; NASA tests rover gear there.') },
        { id: 'antarctica', emoji: '🧊', name: 'Antarctica', fact: at('An icy desert, the biggest one!', 'Largest desert on Earth because so little snow falls.') },
        { id: 'mawsynram', emoji: '☔', name: 'Mawsynram, India', fact: at('Tons and tons of rain!', 'Averages nearly 12 meters of rain per year.') },
        { id: 'wind', emoji: '🌬️', name: 'Barrow Island', fact: at('The fastest wind gust ever measured!', '408 km/h gust in 1996, outside a tornado.') },
        { id: 'cactus', emoji: '🌵', name: 'Cactus', fact: at('Stores water in its thick stem.', 'Water-storing stems and spines instead of leaves.') },
        { id: 'camel', emoji: '🐪', name: 'Camel', fact: at('Its hump is full of fat, not water!', 'Humps store fat; camels save water in many clever ways.') },
      ],
    },
    facts: [
      {
        key: 'antdesert',
        emoji: '🧊',
        title: 'Antarctica Is a Desert',
        summary: at('Antarctica is the biggest desert because so little snow falls.', 'Deserts are defined by low precipitation; Antarctica is the largest desert.'),
        prompt: at('What is the biggest desert in the world?', 'Why is Antarctica called a desert?'),
        little: ['Antarctica', 'A sandbox', 'The rainforest'],
        big: ['It gets very little precipitation', 'It is very hot', 'It is covered in sand', 'It has no animals'],
        hint: at('A desert can be icy!', 'Deserts are about how little rain or snow falls.'),
        explanation: at('Yes! Icy Antarctica is the biggest desert.', 'Right! Very little snow falls there each year.'),
      },
      {
        key: 'atacama',
        emoji: '🏜️',
        title: 'Atacama Desert',
        summary: at('The Atacama Desert is so dry it is used to test Mars rovers.', 'The Atacama is the driest non-polar desert, so Mars-like that NASA tests rover gear there.'),
        prompt: at('Which desert is so dry that it is like Mars?', 'Why does NASA test Mars rover equipment in the Atacama?'),
        little: ['The Atacama', 'The beach', 'A swimming pool'],
        big: ['Its super-dry soil is very Mars-like', 'It is on Mars', 'It has the tallest mountains', 'It is always cloudy'],
        hint: at('It is in South America.', 'Mars is extremely dry.'),
        explanation: at('Yes! The Atacama is Mars-dry.', 'Correct! Its dryness makes it a Mars stand-in.'),
      },
      {
        key: 'wettest',
        emoji: '☔',
        title: 'Wettest Place',
        summary: at('Mawsynram in India gets tons of rain.', 'Mawsynram, India, averages nearly 12 meters of rain a year.'),
        prompt: at('Where is one of the rainiest places on Earth?', 'Which place averages nearly 12 meters of rain a year?'),
        little: ['Mawsynram, India', 'The Sahara Desert', 'The Moon'],
        big: ['Mawsynram, India', 'The Atacama Desert', 'Death Valley', 'Antarctica'],
        hint: at('People there wear big umbrella-hats.', 'It is in northeast India, soaked by the monsoon.'),
        explanation: at('Yes! Rainy Mawsynram.', 'Right! Nearly 12 meters of rain a year.'),
      },
      {
        key: 'camel',
        emoji: '🐪',
        title: 'Camel Humps',
        summary: at('Camel humps hold fat, not water.', 'Camel humps store fat, not water; camels conserve water in other ways.'),
        prompt: at('What is inside a camel’s hump?', 'What do camel humps store?'),
        little: ['Fat', 'Water', 'Sand'],
        big: ['Fat', 'Water', 'Air', 'Extra bones'],
        hint: at('It is not water!', 'It is a store of energy.'),
        explanation: at('Yes! Fat, not water.', 'Correct! The hump is fat, a store of energy.'),
      },
    ],
  },
];

export const EXTREME_SEGMENT: Segment = {
  id: SEG,
  order: 8,
  title: 'Extreme Earth',
  tagline: 'The hottest, coldest, tallest, driest, and wildest places on Earth!',
  emoji: '🌡️',
  accentHex: '#F43F5E',
  gradientClass: 'from-rose-500 via-orange-400 to-sky-500',
  status: 'live',
  lessons: EXTREME_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
