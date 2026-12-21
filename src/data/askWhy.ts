import type { AskWhyQuestion, AskWhyTopic } from '../types/science';
import { at } from './segments/build';

export const ASK_WHY_TOPICS: { id: AskWhyTopic; label: string; emoji: string }[] = [
  { id: 'space', label: 'Sky & Space', emoji: '🚀' },
  { id: 'earth', label: 'Earth & Weather', emoji: '🌋' },
  { id: 'ocean', label: 'Ocean', emoji: '🌊' },
  { id: 'animals', label: 'Animals', emoji: '🦁' },
  { id: 'body', label: 'My Body', emoji: '🫀' },
  { id: 'tiny', label: 'Tiny Things', emoji: '🦠' },
];

/**
 * Kid-led "Ask Why" questions. Each answer comes in short parts the child reveals
 * one at a time; read aloud, the whole thing takes about two minutes.
 */
export const ASK_WHY_QUESTIONS: AskWhyQuestion[] = [
  /* SKY & SPACE ------------------------------------------------------------ */
  {
    id: 'why-sky-blue',
    emoji: '🌤️',
    topic: 'space',
    question: at('Why is the sky blue?', 'Why is the sky blue?'),
    answer: [
      at(
        'Sunlight looks white, but it is really all the colors of the rainbow mixed together!',
        'Sunlight looks white, but it is a mix of every color of the rainbow, each a different kind of light wave.'
      ),
      at(
        'When sunlight zooms through the air, the tiny bits of air bounce blue light all around the sky much more than red light. So blue comes at us from everywhere!',
        'The gas molecules in air scatter short, blue waves much more strongly than long, red waves. That scattered blue light reaches your eyes from every direction, so the whole sky glows blue.'
      ),
      at(
        'At sunset, the light travels through lots more air. The blue gets bounced away, and we see orange and red instead!',
        'At sunrise and sunset, sunlight crosses much more air to reach you. Most of the blue is scattered away before it arrives, leaving the oranges and reds.'
      ),
    ],
    tryThis: at(
      'Look at the sky at lunchtime and again at sunset. What colors do you see? (Never look right at the Sun!)',
      'Shine a flashlight through a glass of water with a few drops of milk. From the side it looks bluish; from the far end the light looks orange, like a sunset.'
    ),
  },
  {
    id: 'why-sun-hot',
    emoji: '☀️',
    topic: 'space',
    question: at('Why is the Sun so hot?', 'Why is the Sun so hot?'),
    answer: [
      at(
        'The Sun is a giant ball of gas, and deep in its middle it is squeezed super tight.',
        'The Sun is a gigantic ball of mostly hydrogen gas. Its own gravity squeezes its core so hard that it reaches about 15 million °C.'
      ),
      at(
        'In the middle, tiny bits smash together and make a huge amount of heat and light. That is what makes the Sun shine!',
        'In the core, hydrogen nuclei smash together and fuse into helium. This nuclear fusion releases enormous energy, which slowly travels out and leaves the Sun as light and heat.'
      ),
    ],
    relatedLessonId: 'sp-sun',
  },
  {
    id: 'why-moon-shape',
    emoji: '🌙',
    topic: 'space',
    question: at('Why does the Moon change shape?', 'Why does the Moon change shape?'),
    answer: [
      at(
        'The Moon doesn’t really change shape. It is always round!',
        'The Moon is always a round ball. Half of it is always lit by the Sun.'
      ),
      at(
        'As the Moon travels around Earth, we see more or less of its sunny side. That makes it look like a thin smile, a half, or a full circle!',
        'As the Moon orbits Earth over about a month, we see different amounts of its sunlit half. That’s why it goes from new moon to crescent to full and back. It is not Earth’s shadow!'
      ),
    ],
    relatedLessonId: 'sp-moon',
  },
  {
    id: 'why-stars-twinkle',
    emoji: '✨',
    topic: 'space',
    question: at('Why do stars twinkle?', 'Why do stars twinkle?'),
    answer: [
      at(
        'Stars are so far away that their light is just a tiny dot when it reaches us.',
        'Stars are so far away that their light reaches us as a tiny pinpoint.'
      ),
      at(
        'On the way down, the light passes through wiggly, moving air. The air bends the light a little this way and that, so the star seems to twinkle!',
        'On its way to your eye, starlight passes through layers of moving air at different temperatures. Each layer bends the light slightly, so the star seems to flicker. Astronauts above the air see stars that don’t twinkle.'
      ),
    ],
    tryThis: at(
      'On a clear night, find a star near the ground and one high up. Which twinkles more?',
      'Compare a star low on the horizon with one high overhead. The low one twinkles more because its light crosses more air. Planets usually twinkle less.'
    ),
  },
  {
    id: 'why-dont-fall-off',
    emoji: '🌍',
    topic: 'space',
    question: at('Why don’t we fall off the Earth?', 'Why don’t people on the bottom of Earth fall off?'),
    answer: [
      at(
        'Earth’s gravity pulls everything toward the middle of the Earth, like a giant invisible hug!',
        'Gravity pulls everything toward the center of Earth, not toward a "bottom".'
      ),
      at(
        'So "down" is always toward the ground, wherever you are. Kids in Australia aren’t upside down. Their feet point to the ground, just like yours!',
        'So "down" always means toward Earth’s center. People in Australia stand just like you do; from space, nobody is upside down.'
      ),
    ],
    relatedLessonId: 'sp-gravity',
  },
  {
    id: 'why-astronauts-float',
    emoji: '👩‍🚀',
    topic: 'space',
    question: at('Why do astronauts float?', 'Why do astronauts float if there is gravity in space?'),
    answer: [
      at(
        'Gravity is still pulling on astronauts in the space station!',
        'Up where the space station flies, gravity is still about 90% as strong as on the ground.'
      ),
      at(
        'But the station is falling around Earth, moving sideways super fast. The astronauts fall together with it, so they float!',
        'The station is in free fall: it moves sideways so fast that as it falls, Earth curves away beneath it. Astronauts fall at the same rate as the station, so they float inside it.'
      ),
    ],
    relatedLessonId: 'sp-gravity',
  },

  /* EARTH & WEATHER -------------------------------------------------------- */
  {
    id: 'why-volcanoes',
    emoji: '🌋',
    topic: 'earth',
    question: at('Why do volcanoes erupt?', 'Why do volcanoes erupt?'),
    answer: [
      at(
        'Deep underground, some rock is so hot that it melts into magma.',
        'Deep underground, some rock melts into magma, which is lighter than the solid rock around it, so it rises.'
      ),
      at(
        'Magma has gas bubbles in it, like a shaken soda. When the push gets too strong, it bursts out of the volcano as lava!',
        'Magma holds dissolved gases. As it rises, the gases form bubbles and build pressure, like a shaken soda, until the magma bursts out as lava, ash, and gas.'
      ),
    ],
    relatedLessonId: 'er-volcano',
  },
  {
    id: 'why-earthquakes',
    emoji: '📳',
    topic: 'earth',
    question: at('Why do earthquakes happen?', 'Why do earthquakes happen?'),
    answer: [
      at(
        'Earth’s outside is made of giant puzzle pieces called plates that move very slowly.',
        'Earth’s crust is broken into tectonic plates that slowly move a few centimeters each year.'
      ),
      at(
        'Sometimes the pieces get stuck. When they suddenly slip, the ground shakes!',
        'Where plates meet, they can stick. Stress builds until the rock suddenly slips, sending out waves that shake the ground.'
      ),
    ],
    tryThis: at(
      'Practice Drop, Cover, and Hold On under a sturdy table with a grown-up!',
      'Practice Drop, Cover, and Hold On at home, and find the safest sturdy table in each room.'
    ),
    relatedLessonId: 'er-quakes',
  },
  {
    id: 'why-thunder',
    emoji: '⛈️',
    topic: 'earth',
    question: at('Why does thunder go BOOM?', 'What makes thunder?'),
    answer: [
      at(
        'Lightning is a giant spark that makes the air super, super hot in a flash.',
        'A lightning bolt heats the air around it to about 30,000°C, roughly five times hotter than the surface of the Sun, in a split second.'
      ),
      at(
        'The hot air pushes outward so fast that it makes a huge BOOM. That is thunder!',
        'The heated air expands so violently that it makes a shock wave we hear as thunder. Light travels faster than sound, so you see the flash before you hear the boom.'
      ),
    ],
    tryThis: at(
      'Next storm, count the seconds from the flash to the boom with a grown-up, from inside!',
      'From indoors, count seconds between a flash and its thunder. Every 3 seconds is about 1 kilometer away (5 seconds is about a mile).'
    ),
  },
  {
    id: 'why-seasons',
    emoji: '🍂',
    topic: 'earth',
    question: at('Why do we have summer and winter?', 'Why do we have seasons?'),
    answer: [
      at(
        'Earth is tilted a little, like a spinning top leaning over.',
        'Earth’s spin axis is tilted about 23.5 degrees.'
      ),
      at(
        'When your half of Earth leans toward the Sun, it is summer. When it leans away, it is winter!',
        'As Earth orbits, your hemisphere spends part of the year tilted toward the Sun, with longer days and more direct sunlight (summer), and part tilted away (winter). It is not about distance: Earth is actually closest to the Sun in early January!'
      ),
    ],
    relatedLessonId: 'sp-sun',
  },
  {
    id: 'why-rainbows',
    emoji: '🌈',
    topic: 'earth',
    question: at('Why do rainbows happen?', 'How does a rainbow form?'),
    answer: [
      at(
        'Sunlight has all the colors mixed inside it.',
        'White sunlight contains every color.'
      ),
      at(
        'When sunlight shines into raindrops, the drops bend the light and split it into colors. That makes a rainbow!',
        'When sunlight enters raindrops, it bends, reflects off the back of the drop, and bends again on the way out. Each color bends a slightly different amount, spreading the light into a rainbow. The Sun is always behind you when you see one.'
      ),
    ],
    tryThis: at(
      'On a sunny day, spray a garden hose with your back to the Sun. Look for a rainbow!',
      'With the Sun behind you, spray a fine mist from a hose and look for a rainbow in the spray.'
    ),
  },

  /* OCEAN ------------------------------------------------------------------ */
  {
    id: 'why-ocean-salty',
    emoji: '🧂',
    topic: 'ocean',
    question: at('Why is the ocean salty?', 'Why is the ocean salty?'),
    answer: [
      at(
        'Rain washes over rocks and picks up tiny bits of salt. Rivers carry that salt to the ocean.',
        'Rain slowly dissolves minerals from rocks, and rivers carry them to the sea. Salts also come from openings on the seafloor.'
      ),
      at(
        'The Sun dries up ocean water into clouds, but the salt stays behind. Over a long, long time, the ocean got salty!',
        'When ocean water evaporates, the salt stays behind. Over millions of years, salt has built up, so seawater is about 3.5% salt.'
      ),
    ],
    tryThis: at(
      'With a grown-up, put salty water in a dish in a sunny spot. After it dries, look at the salt left behind!',
      'Let a dish of salt water evaporate on a sunny windowsill. The crystals left behind show why the sea stays salty.'
    ),
  },
  {
    id: 'why-waves',
    emoji: '🌊',
    topic: 'ocean',
    question: at('Why are there waves in the ocean?', 'What makes ocean waves?'),
    answer: [
      at(
        'Most waves are made by wind blowing across the water, pushing it into bumps.',
        'Most ocean waves are made by wind pushing on the water’s surface. Stronger winds blowing for longer over more water make bigger waves.'
      ),
      at(
        'The Moon also pulls on the ocean, making the water go slowly up and down on the beach every day. Those are tides!',
        'Tides are different: the Moon’s gravity (and the Sun’s) gently pulls the oceans, so sea level rises and falls along coasts about twice a day.'
      ),
    ],
  },
  {
    id: 'why-fish-glow',
    emoji: '✨',
    topic: 'ocean',
    question: at('Why do some sea animals glow?', 'Why do so many deep-sea animals glow?'),
    answer: [
      at(
        'Deep in the ocean it is totally dark, so some animals make their own light!',
        'Below about 1,000 meters, no sunlight reaches. Many deep-sea animals make their own light, called bioluminescence.'
      ),
      at(
        'They glow to catch food, to hide, to scare away hunters, and to find friends!',
        'They use light to lure prey, to hide their shadow, to startle predators, and to find mates. The anglerfish’s glowing lure is made by bacteria living inside it.'
      ),
    ],
    relatedLessonId: 'oc-glow',
  },

  /* ANIMALS ---------------------------------------------------------------- */
  {
    id: 'why-cat-eyes',
    emoji: '🐱',
    topic: 'animals',
    question: at('Why do cats’ eyes glow in the dark?', 'Why do cats’ eyes glow at night?'),
    answer: [
      at(
        'Cats have a shiny layer at the back of their eyes, like a tiny mirror!',
        'Cats have a mirror-like layer behind the retina called the tapetum lucidum.'
      ),
      at(
        'It bounces light back through their eyes, so they can see better at night. When a light hits it, their eyes shine!',
        'It reflects light back through the retina for a second chance to detect it, helping cats see in dim light. When a flashlight or headlight hits it, the reflected light makes their eyes glow. People don’t have this layer.'
      ),
    ],
  },
  {
    id: 'why-zebra-stripes',
    emoji: '🦓',
    topic: 'animals',
    question: at('Why do zebras have stripes?', 'Why do zebras have stripes?'),
    answer: [
      at(
        'Scientists have wondered about this for a long time!',
        'Scientists have tested many ideas, like camouflage and keeping cool.'
      ),
      at(
        'The best clue so far: biting flies have trouble landing on stripes, so stripes may help zebras avoid fly bites!',
        'The strongest evidence so far points to biting flies. In experiments, flies had trouble slowing down and landing on striped coats, even striped blankets on horses. Scientists are still studying it.'
      ),
    ],
  },
  {
    id: 'why-birds-south',
    emoji: '🐦',
    topic: 'animals',
    question: at('Why do birds fly south for winter?', 'Why do birds fly south in winter?'),
    answer: [
      at(
        'In winter, bugs and seeds get hard to find. Birds fly to warmer places where there is lots of food!',
        'It’s mostly about food. In winter, insects disappear and seeds are buried in snow, so many birds move to places with more to eat.'
      ),
      at(
        'In spring, they fly back to build nests and raise babies.',
        'In spring they return north, where long summer days bring plenty of food for raising chicks. They navigate using the Sun, the stars, landmarks, and Earth’s magnetism.'
      ),
    ],
    relatedLessonId: 'as-migrate',
  },
  {
    id: 'why-dogs-sniff',
    emoji: '🐶',
    topic: 'animals',
    question: at('Why do dogs sniff everything?', 'Why do dogs sniff everything?'),
    answer: [
      at(
        'A dog’s nose is super powerful, way better than yours!',
        'Dogs have hundreds of millions of smell receptors in their noses; people have only a few million.'
      ),
      at(
        'Sniffing is how dogs learn who walked by and what is around. It is like reading the news with their nose!',
        'Sniffing tells a dog who passed by, how long ago, and more. A big part of a dog’s brain is used to make sense of smells.'
      ),
    ],
  },

  /* MY BODY ---------------------------------------------------------------- */
  {
    id: 'why-yawn',
    emoji: '🥱',
    topic: 'body',
    question: at('Why do we yawn?', 'Why do we yawn?'),
    answer: [
      at(
        'Scientists are still figuring this out!',
        'Surprisingly, scientists still aren’t sure.'
      ),
      at(
        'Some think a big yawn helps cool your brain or wake you up. And yawns are catchy: seeing someone yawn can make you yawn too!',
        'One idea is that a deep yawn helps cool the brain; another is that it helps us become more alert. Yawns are also contagious: just seeing or reading about yawning can set one off. Did you yawn yet?'
      ),
    ],
  },
  {
    id: 'why-hiccup',
    emoji: '😮',
    topic: 'body',
    question: at('Why do we get hiccups?', 'What causes hiccups?'),
    answer: [
      at(
        'Under your lungs there is a big breathing muscle called the diaphragm.',
        'Hiccups start with your diaphragm, the dome-shaped muscle under your lungs that helps you breathe.'
      ),
      at(
        'Sometimes it jumps by surprise! Air rushes in and a little flap in your throat snaps shut, making a "hic"!',
        'Sometimes it suddenly tightens by itself. Air rushes in, and your vocal cords snap shut, making the "hic" sound. Eating fast or gulping fizzy drinks can trigger them, and they usually stop on their own.'
      ),
    ],
    relatedLessonId: 'hb-lungs',
  },
  {
    id: 'why-onions-cry',
    emoji: '🧅',
    topic: 'body',
    question: at('Why do onions make people cry?', 'Why does cutting onions make you cry?'),
    answer: [
      at(
        'When an onion is cut, it lets out a sneaky gas into the air.',
        'Cutting an onion breaks its cells, mixing chemicals that quickly form an irritating gas.'
      ),
      at(
        'The gas tickles your eyes, so your eyes make tears to wash it away!',
        'The gas drifts up and stings your eyes, so they make tears to rinse it away. Chilling the onion first slows the gas down.'
      ),
    ],
  },
  {
    id: 'why-goosebumps',
    emoji: '🥶',
    topic: 'body',
    question: at('Why do we get goosebumps?', 'Why do we get goosebumps?'),
    answer: [
      at(
        'Each little hair on your skin has a teeny muscle at the bottom.',
        'Each hair on your skin has a tiny muscle at its base.'
      ),
      at(
        'When you are cold or scared, the muscles pull the hairs up, and bumps pop up. Furry animals fluff up their fur this way to stay warm!',
        'When you’re cold or startled, those muscles tighten and lift the hairs, making bumps. For furry animals, fluffed fur traps warm air or makes them look bigger. We have little body hair, so we just get the bumps.'
      ),
    ],
  },
  {
    id: 'why-tummy-growl',
    emoji: '🍽️',
    topic: 'body',
    question: at('Why does my tummy growl?', 'Why does your stomach growl?'),
    answer: [
      at(
        'Your tummy and belly tubes squeeze to move food along, and that pushes air and juice around. Gurgle!',
        'Muscles in your stomach and intestines squeeze in waves to move food, liquid, and gas along. The swishing gas makes the rumbling sound.'
      ),
      at(
        'It is louder when you’re hungry, because there is no food inside to make it quiet!',
        'It happens all the time, but it’s loudest when your stomach is empty, because there is no food to muffle it. That’s why we connect growls with hunger.'
      ),
    ],
    relatedLessonId: 'hb-digestion',
  },

  /* TINY THINGS ------------------------------------------------------------ */
  {
    id: 'why-bread-rise',
    emoji: '🍞',
    topic: 'tiny',
    question: at('Why does bread get puffy?', 'Why does bread rise?'),
    answer: [
      at(
        'Bread dough has yeast in it. Yeast is a tiny living thing!',
        'Most bread dough contains yeast, a living single-celled fungus.'
      ),
      at(
        'Yeast eats sugar and makes little bubbles of gas. The dough traps the bubbles and puffs up like a balloon!',
        'Yeast eats sugars and gives off carbon dioxide gas. Stretchy gluten in the dough traps the bubbles, so the dough puffs up. The oven makes the bubbles expand even more, and the heat sets the fluffy shape.'
      ),
    ],
    relatedLessonId: 'tl-microbes',
  },
  {
    id: 'why-wash-hands',
    emoji: '🧼',
    topic: 'tiny',
    question: at('Why do we wash our hands with soap?', 'Why does soap work better than water alone?'),
    answer: [
      at(
        'Germs stick to the oily stuff on our hands, so water alone can’t wash them all off.',
        'Many germs cling to the natural oils on your skin, and oil and water don’t mix.'
      ),
      at(
        'Soap grabs the oil and germs, and the water rinses them all away. Scrub for 20 seconds!',
        'One end of a soap molecule grabs water and the other grabs oil, so soap pulls oily dirt and germs off your skin and lets water rinse them away. Scrub for at least 20 seconds.'
      ),
    ],
    relatedLessonId: 'tl-microbes',
  },
  {
    id: 'why-mold',
    emoji: '🍊',
    topic: 'tiny',
    question: at('Why does old food get fuzzy?', 'Why does food go moldy?'),
    answer: [
      at(
        'Tiny mold seeds called spores float in the air everywhere.',
        'Mold spores, too small to see, float in the air almost everywhere.'
      ),
      at(
        'When they land on old food, they grow into fuzzy mold. Don’t sniff or eat moldy food!',
        'When spores land on moist food, they grow thread-like filaments into it. The fuzzy part makes new spores. Mold grows slower in the fridge, and you shouldn’t sniff or eat moldy food.'
      ),
    ],
  },
];
