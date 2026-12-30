import type { AskWhyQuestion, AskWhyTopic } from '../types/science';
import { at } from './segments/build';

export const ASK_WHY_TOPICS: { id: AskWhyTopic; label: string; emoji: string }[] = [
  { id: 'space', label: 'Sky & Space', emoji: '🚀' },
  { id: 'earth', label: 'Earth & Weather', emoji: '🌋' },
  { id: 'ocean', label: 'Ocean', emoji: '🌊' },
  { id: 'animals', label: 'Animals', emoji: '🦁' },
  { id: 'body', label: 'My Body', emoji: '🫀' },
  { id: 'tiny', label: 'Tiny Things', emoji: '🦠' },
  { id: 'how', label: 'How Things Work', emoji: '⚙️' },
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
    relatedLessonId: 'wx-storms',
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
    relatedLessonId: 'wx-seasons',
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
    relatedLessonId: 'wx-storms',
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

  /* HOW THINGS WORK, AND MORE FROM THE NEWER UNITS --------------------------- */
  {
    id: 'why-ice-slippery',
    emoji: '🧊',
    topic: 'how',
    question: at('Why is ice so slippery?', 'Why is ice so slippery?'),
    answer: [
      at(
        'The very top of the ice is a super thin, wet, slippery layer. You can’t even see it!',
        'Even well below freezing, the top of ice is a super thin, liquid-like layer. The water molecules there aren’t locked in place as tightly as the ones below.'
      ),
      at(
        'That layer works like oil. Your boots can’t grip, so whoops, you slide!',
        'That layer cuts friction, the way oil does. With so little friction, skates and pucks glide a long way, and your boots can’t grip.'
      ),
    ],
    relatedLessonId: 'fm-push',
  },
  {
    id: 'why-things-fall',
    emoji: '🍎',
    topic: 'how',
    question: at('Why do things fall down?', 'Do heavy things fall faster than light things?'),
    answer: [
      at(
        'Earth pulls everything toward it. That pull is called gravity!',
        'It looks that way when you drop a rock and a feather. But the real reason is air: it pushes up on the feather and slows it.'
      ),
      at(
        'A big rock and a little rock fall together. A feather is slow because air gets in its way.',
        'Take the air away and they fall side by side. In 1971 an astronaut dropped a hammer and a feather on the Moon, and they landed together.'
      ),
    ],
    tryThis: at(
      'Drop a sock and a soft toy at the same time. Which lands first?',
      'Drop a flat sheet of paper, then the same paper crumpled into a ball. The weight is the same. What changed?'
    ),
    relatedLessonId: 'fm-ramps',
  },
  {
    id: 'why-magnets-stick',
    emoji: '🧲',
    topic: 'how',
    question: at('Why do magnets stick to the fridge?', 'Why do magnets stick to some metals but not others?'),
    answer: [
      at(
        'Most fridge doors have steel inside, and steel has iron in it. Magnets love iron!',
        'Iron, nickel, and cobalt atoms act like tiny magnets themselves. Near a magnet, they can all line up and get pulled in.'
      ),
      at(
        'Magnets don’t pull on wood, plastic, or a soda can.',
        'In metals like aluminum and copper the atoms don’t line up that way, so a magnet hardly pulls them. Steel sticks because it’s mostly iron.'
      ),
    ],
    tryThis: at(
      'With a grown-up, try one big fridge magnet on 5 things. Which ones stick?',
      'With one large fridge magnet, test ten things around the house and predict each one first. Never use small, strong magnets: swallowing them is very dangerous.'
    ),
    relatedLessonId: 'me-poles',
  },
  {
    id: 'why-static-shock',
    emoji: '⚡',
    topic: 'how',
    question: at('Why do I get zapped by the doorknob?', 'Why do I get a shock from the doorknob?'),
    answer: [
      at(
        'When you walk on carpet in socks, tiny bits called electrons rub onto you.',
        'Shuffling across a carpet can move electrons onto your body, so you end up with extra negative charge.'
      ),
      at(
        'When you reach for the metal doorknob, they all jump at once. Zap!',
        'Metal lets electrons move easily. When your finger gets close, the extra electrons jump through the air in a tiny spark.'
      ),
      at(
        'It happens more in winter, when the air is dry.',
        'It’s worse in winter because the air is dry. Damp air helps charge leak away before it can build up.'
      ),
    ],
    relatedLessonId: 'me-static',
  },
  {
    id: 'why-rainbow-order',
    emoji: '🌈',
    topic: 'how',
    question: at('Why is a rainbow always in the same order?', 'Why are rainbow colors always in the same order?'),
    answer: [
      at(
        'Every color of light bends a little when it goes into a raindrop. Each one bends a different amount!',
        'Light bends when it passes into water or glass. Each color bends by its own amount: red the least and violet the most.'
      ),
      at(
        'Red bends the least and violet bends the most, so they always line up the same way.',
        'Because those amounts never change, the colors always spread out in the same order: red, orange, yellow, green, blue, violet.'
      ),
    ],
    tryThis: at(
      'With a grown-up, look for a rainbow in the spray of a garden hose. Keep the Sun behind you!',
      'On a sunny day, spray a fine mist with your back to the Sun and find red and violet. Which is on the outside?'
    ),
    relatedLessonId: 'ls-rainbow',
  },
  {
    id: 'why-echo',
    emoji: '🏔️',
    topic: 'how',
    question: at('Why do I hear my voice come back?', 'What makes an echo?'),
    answer: [
      at(
        'Your voice makes the air wiggle. When the wiggles hit a big hard wall, they bounce back!',
        'Sound travels as vibrations. A hard, flat surface like a cliff or a big wall reflects them back to you.'
      ),
      at(
        'Your bedroom has soft things like pillows. They soak up sound, so there is no echo.',
        'If the wall is far enough away, the reflection arrives after you’ve stopped talking, so you hear it on its own. Soft things like carpet and curtains soak sound up.'
      ),
    ],
    tryThis: at(
      'Clap in the bathroom, then clap in a room full of pillows. How is it different?',
      'Clap in an empty gym or stairwell and then in a carpeted bedroom. Which surfaces reflect sound, and which soak it up?'
    ),
    relatedLessonId: 'ls-sound',
  },
  {
    id: 'why-ice-floats',
    emoji: '🧊',
    topic: 'how',
    question: at('Why does ice float?', 'Why does ice float in water?'),
    answer: [
      at(
        'When water freezes, it gets a little bigger. The ice is lighter than the same amount of water, so it floats!',
        'When water freezes, its molecules lock into an open pattern that takes up about 9% more space. The same amount of water is now spread out more, so ice is less dense and floats.'
      ),
      at(
        'That helps fish! Ponds freeze on top, and the fish stay in the water below.',
        'That’s unusual: most things shrink when they freeze. It means lakes freeze from the top down, so fish can live in the water underneath.'
      ),
    ],
    tryThis: at(
      'With a grown-up, mark the water line on a plastic cup, freeze it, and look again!',
      'With a grown-up, fill a plastic cup partway, mark the water line, and freeze it overnight. Where is the top of the ice? (Never freeze a full glass or a closed bottle: it can crack.)'
    ),
    relatedLessonId: 'mk-melt',
  },
  {
    id: 'why-clouds-float',
    emoji: '☁️',
    topic: 'earth',
    question: at('Why don’t clouds fall down?', 'If clouds are made of water, why don’t they fall?'),
    answer: [
      at(
        'Clouds are made of tiny, tiny drops. They are so small that the air can hold them up!',
        'A cloud is made of water droplets so tiny that they fall very slowly, and rising air keeps pushing them back up.'
      ),
      at(
        'When the drops join together and get heavy, they do fall. That’s rain!',
        'When droplets bump and merge into drops about a million times bigger, the air can’t hold them up any longer. Then they fall as rain.'
      ),
    ],
    relatedLessonId: 'wx-clouds',
  },
  {
    id: 'why-wind-blows',
    emoji: '💨',
    topic: 'earth',
    question: at('Why does the wind blow?', 'What makes the wind blow?'),
    answer: [
      at(
        'The Sun warms some places more than others. Warm air floats up.',
        'The Sun heats Earth unevenly. Land warms faster than water, and warm air is lighter, so it rises.'
      ),
      at(
        'Then cool air slides in to fill the space. That moving air is wind!',
        'Cooler air flows in to take its place, and that moving air is wind. It’s why a sunny beach gets a breeze from the sea in the afternoon.'
      ),
    ],
    relatedLessonId: 'wx-seasons',
  },
  {
    id: 'why-leaves-change',
    emoji: '🍁',
    topic: 'earth',
    question: at('Why do leaves change color?', 'Why do leaves change color in fall?'),
    answer: [
      at(
        'In summer, leaves are full of green stuff that makes food from sunshine.',
        'All summer, leaves are packed with green chlorophyll, which catches sunlight to make food.'
      ),
      at(
        'In fall, the green goes away. Yellow and orange were hiding under it the whole time!',
        'As days get shorter, trees stop making chlorophyll and it fades. The yellow and orange were there all along, just covered up. Many reds are made fresh in fall.'
      ),
    ],
    tryThis: at(
      'Find a leaf that is part green and part yellow!',
      'Collect leaves from one tree each week in fall. Can you catch the green fading?'
    ),
    relatedLessonId: 'pl-sun',
  },
  {
    id: 'why-bees-flowers',
    emoji: '🐝',
    topic: 'animals',
    question: at('Why do bees like flowers?', 'Why do flowers need bees?'),
    answer: [
      at(
        'Flowers have a sweet drink called nectar. Yum! Bees sip it for food.',
        'Flowers make sugary nectar, and bees come for a meal. While they eat, sticky pollen catches on their fuzzy bodies.'
      ),
      at(
        'Yellow dust sticks to the bee, and the bee brings it to the next flower. Then the flower can make seeds!',
        'The bee carries that pollen to the next flower. If it’s the same kind of plant, the flower can now make seeds and fruit. About a third of our crops depend on animals this way.'
      ),
    ],
    relatedLessonId: 'pl-pollen',
  },
  {
    id: 'why-bears-sleep',
    emoji: '🐻',
    topic: 'animals',
    question: at('Why do bears sleep all winter?', 'Why do some animals sleep all winter?'),
    answer: [
      at(
        'In winter there isn’t much food. So bears eat a LOT in fall and get nice and round.',
        'Winter means little food and lots of cold. So some animals eat all fall, store fat, and then slow their bodies way down.'
      ),
      at(
        'Then they rest in a cozy den and live on their fat until spring!',
        'A slowed-down body needs very little energy. A groundhog’s heart can drop to about 5 beats a minute. Bears slow down too, but their bodies stay fairly warm.'
      ),
    ],
    relatedLessonId: 'ah-winter',
  },
  {
    id: 'why-lizards-sunbathe',
    emoji: '🦎',
    topic: 'animals',
    question: at('Why do lizards sit in the sun?', 'Why do lizards sit on hot rocks?'),
    answer: [
      at(
        'A lizard can’t make its own heat like you can. So it borrows heat from the Sun!',
        'Lizards are cold-blooded: their bodies don’t make much heat, so they soak it up from sunshine and warm rocks.'
      ),
      at(
        'When it’s warm, it can run fast. When it’s too hot, it hides in the shade.',
        'A warm lizard can move and digest quickly. When it gets too hot, it goes to the shade or a burrow. It controls its temperature by moving.'
      ),
    ],
    relatedLessonId: 'ah-warm',
  },
];
