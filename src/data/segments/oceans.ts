import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'oceans-marine-life';

export const OCEAN_LESSONS: LessonSpec[] = [
  /* 1. OCEAN ZONES ---------------------------------------------------------- */
  {
    id: 'oc-zones',
    title: 'Ocean Zones: Sunlight to Midnight',
    subtitle: at('Dive from the sunny top to the dark, dark bottom!', 'The ocean’s layers, from the bright sunlight zone to the black abyss'),
    emoji: '🌊',
    palette: 'sky',
    sticker: { title: 'Deep Diver', description: 'Dove through every ocean zone!' },
    slides: [
      {
        title: at('A Water Planet', 'Earth Is Mostly Ocean'),
        narration: at(
          'If you look at Earth from space, it is mostly blue! Oceans cover most of our planet.',
          'Oceans cover about 71 percent of Earth’s surface, roughly seven tenths. That is why Earth looks like a blue marble from space.'
        ),
        whoaFact: at('Tiny ocean plants make lots of the air we breathe!', 'Tiny drifting ocean algae called phytoplankton make about half of the oxygen on Earth.'),
      },
      {
        title: at('The Sunlight Zone', 'The Sunlight Zone (Top 200 Meters)'),
        narration: at(
          'At the top of the ocean, sunlight shines in. Seaweed and tiny plants grow here, and lots of fish swim in the bright water.',
          'The top 200 meters is the sunlight zone. Enough light reaches here for algae and seagrass to make food from sunlight, so most ocean life lives in this bright layer.'
        ),
        scienceWord: {
          term: 'Plankton',
          pronunciation: 'PLANK-tun',
          meaning: at('Tiny living things that drift in the water.', 'Tiny plants, algae, and animals that drift with ocean currents.'),
        },
      },
      {
        title: at('Twilight and Midnight', 'Twilight Zone and Midnight Zone'),
        narration: at(
          'Go deeper and it gets dim, then totally dark. Down in the midnight zone there is no sunlight at all!',
          'From 200 to 1,000 meters is the twilight zone, where only a faint blue glow remains. Below 1,000 meters is the midnight zone: completely dark, near-freezing, and home to strange creatures that make their own light.'
        ),
      },
      {
        title: at('A Big Squeeze', 'Pressure Grows With Depth'),
        narration: at(
          'The deeper you go, the more water presses down on you. Deep-sea submarines are built extra strong so they do not get squished!',
          'All the water above pushes down, so pressure grows the deeper you go. Every 10 meters adds about as much pressure as the whole atmosphere above us. Deep-sea animals have soft, squishy bodies with no air pockets, so the pressure doesn’t crush them.'
        ),
        tryItNow: at(
          'In the bath or pool, push a cup upside down under the water. Feel the water push back!',
          'In a pool, swim down to the bottom of the deep end with a grown-up. Feel the pressure on your ears grow as you go down.'
        ),
      },
    ],
    labPrompt: at('Tap each ocean zone, then stack them from top to bottom!', 'Discover each zone, then put them in order from the surface to the deepest.'),
    lab: {
      title: 'Ocean Depth Explorer',
      items: [
        { id: 'sunlight', emoji: '🐠', name: 'Sunlight Zone', fact: at('Bright and sunny. Most sea life lives here!', '0 to 200 m: bright enough for algae to make food.') },
        { id: 'twilight', emoji: '🦑', name: 'Twilight Zone', fact: at('Dim and blue. Many animals hide here in the day.', '200 to 1,000 m: a faint blue glow, too dim for plants.') },
        { id: 'midnight', emoji: '🐟', name: 'Midnight Zone', fact: at('Totally dark. Animals make their own light!', '1,000 to 4,000 m: no sunlight at all, near-freezing water.') },
        { id: 'abyss', emoji: '🦐', name: 'The Abyss', fact: at('The deep, flat seafloor. Very cold and dark.', '4,000 to 6,000 m: the vast, dark plains of the seafloor.') },
        { id: 'trench', emoji: '🕳️', name: 'The Trenches', fact: at('Deep cracks in the seafloor. The deepest places on Earth!', 'Below 6,000 m: deep trenches where tectonic plates meet.') },
      ],
      sort: {
        prompt: at('Stack the zones from the top of the sea to the bottom!', 'Order the zones from the surface to the deepest.'),
        order: ['sunlight', 'twilight', 'midnight', 'abyss', 'trench'],
        firstLabel: 'Surface',
        lastLabel: 'Deepest',
      },
    },
    facts: [
      {
        key: 'cover',
        emoji: '🌍',
        title: 'Earth Is Mostly Ocean',
        summary: at('Oceans cover most of Earth.', 'Oceans cover about 71% (seven tenths) of Earth’s surface.'),
        prompt: at('How much of Earth is covered by ocean?', 'About how much of Earth’s surface is ocean?'),
        little: ['Most of it', 'Just a tiny bit', 'None of it'],
        big: ['About 71%', 'About 10%', 'About 30%', 'All of it'],
        hint: at('Earth looks mostly blue from space.', 'It is a bit more than two thirds.'),
        explanation: at('Yes! Most of Earth is ocean.', 'Right! About 71% of the surface is ocean.'),
      },
      {
        key: 'sunlight',
        emoji: '🐠',
        title: 'The Sunlight Zone',
        summary: at('Sea plants grow at the top, where sunlight reaches.', 'The top 200 m is the sunlight zone, where algae can make food from light; most sea life lives there.'),
        prompt: at('Where do sea plants grow?', 'Why does most ocean life live in the top 200 meters?'),
        little: ['At the sunny top', 'In the dark bottom', 'Inside rocks'],
        big: ['Sunlight lets algae make food there', 'The water is warmest at the bottom', 'Sharks keep fish away from the deep', 'There is no salt at the top'],
        hint: at('Plants need sunshine.', 'Food chains start with things that use sunlight.'),
        explanation: at('Yes! Plants need light, so they grow near the top.', 'Correct! Sunlight powers algae, the base of the ocean food chain.'),
      },
      {
        key: 'midnight',
        emoji: '🌑',
        title: 'The Midnight Zone',
        summary: at('Deep down, the sea is completely dark.', 'Below about 1,000 m, no sunlight reaches: it is completely dark.'),
        prompt: at('What is it like in the midnight zone?', 'What is special about the midnight zone (below 1,000 m)?'),
        little: ['Totally dark', 'Sunny and warm', 'Full of sandcastles'],
        big: ['No sunlight reaches it at all', 'It is the warmest layer', 'Seaweed forests grow there', 'It is only 10 meters deep'],
        hint: at('Midnight is the darkest time of night.', 'Think about how far sunlight can travel through water.'),
        explanation: at('Yes! No sunlight reaches that deep.', 'Right! It is pitch black; the only light is made by animals.'),
      },
      {
        key: 'pressure',
        emoji: '🫧',
        title: 'Deep-Sea Pressure',
        summary: at('The deeper you go, the harder water squeezes.', 'Water pressure grows with depth: about one extra atmosphere every 10 m.'),
        prompt: at('What happens as you go deeper in the ocean?', 'What happens to water pressure as you go deeper?'),
        little: ['The water squeezes harder', 'The water gets lighter', 'Nothing changes'],
        big: ['It increases, about one atmosphere every 10 m', 'It decreases', 'It stays the same at every depth', 'It disappears below 100 m'],
        hint: at('More water is on top of you.', 'All the water above you is pushing down.'),
        explanation: at('Yes! More water on top means a bigger squeeze.', 'Correct! Pressure climbs by about one atmosphere every 10 meters.'),
      },
    ],
  },

  /* 2. THE MARIANA TRENCH --------------------------------------------------- */
  {
    id: 'oc-trench',
    title: 'The Mariana Trench',
    subtitle: at('The deepest place in the whole ocean!', 'Challenger Deep, record dives, and life at the bottom of the world'),
    emoji: '🤿',
    palette: 'blue',
    sticker: { title: 'Trench Explorer', description: 'Reached the bottom of the Mariana Trench!' },
    slides: [
      {
        title: at('The Deepest Spot on Earth', 'Challenger Deep'),
        narration: at(
          'In the Pacific Ocean there is a giant underwater valley called the Mariana Trench. Its deepest spot is the deepest place on Earth!',
          'The Mariana Trench is a long, curved canyon in the western Pacific Ocean. Its deepest point, Challenger Deep, is about 11,000 meters (about 36,000 feet) below the surface.'
        ),
      },
      {
        title: at('Deeper Than Everest Is Tall', 'Everest Would Disappear'),
        narration: at(
          'If you dropped the tallest mountain, Mount Everest, into the trench, the top would still be under the water!',
          'Mount Everest is about 8,849 meters tall. If you placed it at the bottom of Challenger Deep, its peak would still be more than 2 kilometers underwater.'
        ),
        whoaFact: at('The water at the bottom squeezes about a thousand times harder than air!', 'The pressure at the bottom is over 1,000 times the air pressure at the surface.'),
      },
      {
        title: at('Brave Trips to the Bottom', 'Record-Breaking Dives'),
        narration: at(
          'In 1960, two explorers rode a super-strong submarine all the way to the bottom. It took them hours to get down!',
          'In 1960, Jacques Piccard and Don Walsh reached the bottom in a vessel called the Trieste. The descent took nearly five hours. In 2012, filmmaker James Cameron made the first solo dive to the bottom.'
        ),
        scienceWord: {
          term: 'Submersible',
          pronunciation: 'sub-MER-sih-bul',
          meaning: at('A small, super-strong submarine for deep dives.', 'A small vessel built to dive deep and resist enormous pressure.'),
        },
      },
      {
        title: at('Life at the Bottom', 'Who Lives Down There?'),
        narration: at(
          'Even way down deep there are animals! Little shrimp-like critters crawl on the bottom, and pale snailfish swim deeper than almost any other fish.',
          'Tiny shrimp-like amphipods live at the very bottom of the trench. Snailfish, soft-bodied fish with jelly-like skin, have been filmed more than 8,000 meters down, deeper than any other fish seen.'
        ),
      },
    ],
    labPrompt: at('Tap each deep-sea stop, then dive in order!', 'Discover each depth marker, then order them from shallowest to deepest.'),
    lab: {
      title: 'Dive Depth Gauge',
      items: [
        { id: 'reef', emoji: '🪸', name: 'Coral Reef', fact: at('Shallow and sunny, near the top.', 'Most coral reefs grow in sunny water less than about 50 m deep.') },
        { id: 'whale', emoji: '🐋', name: 'Sperm Whale Dive', fact: at('Sperm whales dive way down to hunt squid!', 'Sperm whales dive 1,000 m or more to hunt squid.') },
        { id: 'titanic', emoji: '🚢', name: 'Titanic Wreck', fact: at('The sunken Titanic ship rests deep, deep down.', 'The Titanic lies about 3,800 m deep in the Atlantic.') },
        { id: 'snailfish', emoji: '🐟', name: 'Snailfish', fact: at('A squishy fish that lives super deep!', 'Filmed more than 8,000 m down, the deepest fish ever seen.') },
        { id: 'deep', emoji: '🕳️', name: 'Challenger Deep', fact: at('The deepest spot on Earth!', 'About 11,000 m: the deepest known point in the ocean.') },
      ],
      sort: {
        prompt: at('Dive down in order, from shallow to deepest!', 'Order these from shallowest to deepest.'),
        order: ['reef', 'whale', 'titanic', 'snailfish', 'deep'],
        firstLabel: 'Shallow',
        lastLabel: 'Deepest',
      },
    },
    facts: [
      {
        key: 'deepest',
        emoji: '🕳️',
        title: 'Deepest Place on Earth',
        summary: at('The Mariana Trench is the deepest place in the ocean.', 'Challenger Deep in the Mariana Trench is about 11,000 m deep, the deepest known place on Earth.'),
        prompt: at('Where is the deepest place in the ocean?', 'What is the deepest known place in the ocean?'),
        little: ['The Mariana Trench', 'A swimming pool', 'The middle of a lake'],
        big: ['Challenger Deep in the Mariana Trench', 'The middle of the Atlantic Ocean', 'The North Pole', 'The Great Barrier Reef'],
        hint: at('It is a giant underwater valley in the Pacific.', 'It is in the western Pacific Ocean.'),
        explanation: at('Yes! The Mariana Trench is the deepest.', 'Right! Challenger Deep, about 11,000 meters down.'),
      },
      {
        key: 'everest',
        emoji: '🏔️',
        title: 'Deeper Than Everest Is Tall',
        summary: at('Mount Everest would fit inside the trench with water on top!', 'Challenger Deep (~11,000 m) is deeper than Everest (8,849 m) is tall.'),
        prompt: at('If Mount Everest sat in the trench, where would its top be?', 'If Everest stood at the bottom of Challenger Deep, where would its peak be?'),
        little: ['Still under the water', 'Poking into space', 'Floating on top'],
        big: ['More than 2 km underwater', 'Exactly at the surface', '1 km above the surface', 'In the clouds'],
        hint: at('The trench is even deeper than the mountain is tall!', 'Compare 8,849 m with about 11,000 m.'),
        explanation: at('Yes! Still underwater. The trench is that deep!', 'Correct! The peak would be more than 2 kilometers below the surface.'),
      },
      {
        key: 'trieste',
        emoji: '🚤',
        title: 'First Trip to the Bottom',
        summary: at('Two explorers first reached the bottom in 1960.', 'Jacques Piccard and Don Walsh reached Challenger Deep in 1960 in the Trieste.'),
        prompt: at('How did people first reach the bottom of the trench?', 'Who first reached the bottom of Challenger Deep, and when?'),
        little: ['In a super-strong submarine', 'By swimming', 'On a pirate ship'],
        big: ['Piccard and Walsh in 1960', 'A scuba diver in 1990', 'Astronauts in 1969', 'Nobody has ever been there'],
        hint: at('It needed to be extra tough to handle the squeeze.', 'It happened before the first Moon landing.'),
        explanation: at('Yes! A super-strong sub called the Trieste.', 'Right! In 1960, aboard the Trieste.'),
      },
      {
        key: 'snailfish',
        emoji: '🐟',
        title: 'Snailfish Go Deepest',
        summary: at('Squishy snailfish live deeper than other fish.', 'Snailfish have been filmed more than 8,000 m deep, the deepest fish ever seen.'),
        prompt: at('Which fish lives super deep in the trench?', 'Which fish has been seen deeper than any other?'),
        little: ['The snailfish', 'The goldfish', 'The clownfish'],
        big: ['The snailfish', 'The great white shark', 'The tuna', 'The clownfish'],
        hint: at('Its name has a slow garden animal in it!', 'It has soft, jelly-like skin.'),
        explanation: at('Yes! Squishy snailfish live way down deep.', 'Correct! Snailfish have been filmed more than 8,000 meters down.'),
      },
    ],
  },

  /* 3. GLOWING SEA CREATURES ------------------------------------------------ */
  {
    id: 'oc-glow',
    title: 'Glowing Deep-Sea Creatures',
    subtitle: at('Meet animals that make their own light!', 'Bioluminescence: anglerfish lures, glowing bellies, and light shows'),
    emoji: '✨',
    palette: 'cyan',
    sticker: { title: 'Glow Spotter', description: 'Found the glowing creatures of the deep!' },
    slides: [
      {
        title: at('Living Light', 'Bioluminescence'),
        narration: at(
          'In the dark deep sea, many animals glow! They make their own light inside their bodies, like fireflies of the ocean.',
          'Bioluminescence is light made by living things through a chemical reaction. In the deep sea most animals can glow: one large survey found about three out of four deep-sea animals make light.'
        ),
        scienceWord: {
          term: 'Bioluminescence',
          pronunciation: 'by-oh-loo-mih-NESS-ence',
          meaning: at('Light made by a living thing.', 'Light produced by a chemical reaction inside a living thing.'),
        },
      },
      {
        title: at('The Anglerfish Fishing Rod', 'The Anglerfish Lure'),
        narration: at(
          'The anglerfish has a glowing bulb on a stick on its head! Little fish swim over to look at the light, and then, gulp!',
          'A female deep-sea anglerfish has a fishing-rod spine on her head tipped with a glowing lure. Glowing bacteria living in the lure make the light. Curious prey swim close, and her huge mouth snaps them up.'
        ),
        whoaFact: at('Some anglerfish can swallow food almost as big as themselves!', 'Some anglerfish have stretchy stomachs that can hold prey nearly as big as they are.'),
      },
      {
        title: at('Glowing to Hide', 'Belly Lights as Camouflage'),
        narration: at(
          'Some fish have little lights on their tummies. From below, the glow blends in with the light above, so hungry hunters can’t see them!',
          'Hatchetfish and lanternfish have glowing spots on their bellies. Seen from below, the glow matches the faint light coming from above and hides their shadow. This trick is called counter-illumination.'
        ),
      },
      {
        title: at('Why Glow?', 'Light for Hunting, Hiding, and Talking'),
        narration: at(
          'Ocean animals glow to find food, to hide, to scare away hunters, and to find friends in the dark!',
          'Deep-sea animals use light to lure prey, to hide, to find mates, and to escape. Some shrimp even spit out a cloud of glowing goo to startle predators while they get away.'
        ),
        tryItNow: at(
          'In a dark room, switch a flashlight on and off. Make up a secret glow code like a deep-sea fish!',
          'In a dark room, flash a flashlight in a pattern. Many glowing animals have their own flash patterns, like a secret code.'
        ),
      },
    ],
    labPrompt: at('Tap each glowing animal to see how it uses its light!', 'Discover how each animal uses bioluminescence.'),
    lab: {
      title: 'Deep-Sea Glow Gallery',
      items: [
        { id: 'angler', emoji: '🎣', name: 'Anglerfish', fact: at('Its glowing lure tricks fish into coming close.', 'Bacteria in the lure make light that attracts prey.') },
        { id: 'hatchet', emoji: '🐟', name: 'Hatchetfish', fact: at('Belly lights help it hide from below.', 'Counter-illumination hides its shadow from predators below.') },
        { id: 'jelly', emoji: '🪼', name: 'Glowing Jellyfish', fact: at('Some jellies flash when bumped!', 'Many jellies flash or glow when disturbed, which may scare predators.') },
        { id: 'shrimp', emoji: '🦐', name: 'Glow-Spitting Shrimp', fact: at('It squirts glowing goo and swims away!', 'Some deep-sea shrimp spew glowing fluid to startle attackers.') },
        { id: 'squid', emoji: '🦑', name: 'Firefly Squid', fact: at('Tiny squid that sparkle blue!', 'Covered in tiny blue light organs; they gather in huge glowing groups in Japan each spring.') },
      ],
    },
    facts: [
      {
        key: 'biolum',
        emoji: '✨',
        title: 'Bioluminescence',
        summary: at('Some animals make their own light.', 'Bioluminescence is light made by a chemical reaction inside a living thing.'),
        prompt: at('What is it called when an animal makes its own light?', 'What is bioluminescence?'),
        little: ['Bioluminescence', 'A rainbow', 'A sunburn'],
        big: ['Light made by living things', 'Light reflected from the Moon', 'Heat from underwater volcanoes', 'Electricity from power cables'],
        hint: at('It is a long word that starts with "bio".', '"Bio" means life and "lumin" means light.'),
        explanation: at('Yes! Bioluminescence means living light.', 'Right! It is light made by a chemical reaction in a living thing.'),
      },
      {
        key: 'angler',
        emoji: '🎣',
        title: 'Anglerfish Lure',
        summary: at('The anglerfish uses a glowing lure to catch food.', 'A female anglerfish’s glowing lure (lit by bacteria) attracts prey.'),
        prompt: at('What does the anglerfish’s glowing light do?', 'How does an anglerfish use its glowing lure?'),
        little: ['Tricks fish into coming close', 'Helps it read books', 'Keeps it warm'],
        big: ['It attracts prey close to its mouth', 'It scares away all other fish', 'It warms the cold water', 'It helps it see the surface'],
        hint: at('It is like a fishing rod.', 'An "angler" is someone who fishes.'),
        explanation: at('Yes! The light lures little fish closer.', 'Correct! Curious prey swim toward the light and get gobbled.'),
      },
      {
        key: 'most',
        emoji: '🌌',
        title: 'Most Deep Animals Glow',
        summary: at('Lots of deep-sea animals can glow.', 'About three out of four deep-sea animals studied can make light.'),
        prompt: at('How many deep-sea animals can glow?', 'About how many deep-sea animals can make light?'),
        little: ['Lots of them', 'Not one', 'Only one'],
        big: ['About three out of four', 'About one in a million', 'Only the anglerfish', 'None, it is all reflections'],
        hint: at('It is a lot more than half!', 'It is most of them.'),
        explanation: at('Yes! Most deep-sea animals can glow.', 'Right! About three quarters of them make light.'),
      },
      {
        key: 'counter',
        emoji: '🫥',
        title: 'Glowing to Hide',
        summary: at('Belly lights help some fish hide.', 'Counter-illumination: belly lights match light from above and hide a fish’s shadow.'),
        prompt: at('Why do some fish have lights on their tummies?', 'Why do hatchetfish have glowing bellies?'),
        little: ['To hide from hunters below', 'To show off to the Sun', 'To cook their food'],
        big: ['To hide their shadow from predators below', 'To heat the water', 'To blind divers', 'To talk to whales'],
        hint: at('It helps them blend in.', 'Picture looking up at a fish against faint light from above.'),
        explanation: at('Yes! The glow helps them blend in and hide.', 'Correct! It erases their shadow. That is counter-illumination.'),
      },
    ],
  },

  /* 4. OCTOPUS DISGUISES & GIANT WHALES ------------------------------------- */
  {
    id: 'oc-giants',
    title: 'Octopus Tricks & Giant Whales',
    subtitle: at('Color-changing octopuses and the biggest animal ever!', 'Octopus camouflage, three hearts, and the record-breaking blue whale'),
    emoji: '🐙',
    palette: 'teal',
    sticker: { title: 'Sea Giant Pal', description: 'Met the octopus and the blue whale!' },
    slides: [
      {
        title: at('Master of Disguise', 'Octopus Camouflage'),
        narration: at(
          'An octopus can change color in the blink of an eye! It can look like a rock, sand, or seaweed to hide from danger.',
          'Octopuses change color in a fraction of a second using thousands of tiny color sacs in their skin called chromatophores. They can even change the bumpiness of their skin to look like rock or coral.'
        ),
        scienceWord: {
          term: 'Camouflage',
          pronunciation: 'KAM-uh-flahzh',
          meaning: at('Blending in so you are hard to see.', 'Colors or patterns that help an animal blend into its surroundings.'),
        },
      },
      {
        title: at('Three Hearts and Blue Blood!', 'Three Hearts, Blue Blood'),
        narration: at(
          'An octopus has three hearts and blue blood! Two hearts push blood to its gills, and one pushes it around the body.',
          'Octopuses have three hearts: two pump blood through the gills, and one pumps it to the rest of the body. Their blood is blue because it uses copper, not iron, to carry oxygen.'
        ),
        whoaFact: at('An octopus can squeeze through any hole bigger than its beak!', 'With no bones, an octopus can squeeze through a gap barely bigger than its hard beak.'),
      },
      {
        title: at('The Biggest Animal Ever', 'The Blue Whale'),
        narration: at(
          'The blue whale is the biggest animal that has ever lived, even bigger than the biggest dinosaurs! It is about as long as two school buses.',
          'Blue whales can grow to about 30 meters long, longer than two school buses end to end. They are the heaviest animals known to have ever lived, heavier than any dinosaur.'
        ),
      },
      {
        title: at('Giant Whales Eat Tiny Food', 'Breathing Air, Eating Krill'),
        narration: at(
          'Whales are not fish! They breathe air through a blowhole on top of their head. And the giant blue whale eats tiny shrimp-like krill!',
          'Whales are mammals, so they breathe air through blowholes and must come up to the surface. Blue whales gulp huge mouthfuls of water and filter out tiny shrimp-like krill, eating several tonnes a day.'
        ),
        tryItNow: at(
          'Take a big breath and hold it for 5 seconds, like a whale before a dive. Then breathe out with a "whoosh"!',
          'Lie on the floor and measure your height with string. A blue whale is about 30 meters: how many of you would that be?'
        ),
      },
    ],
    labPrompt: at('Tap each sea animal to learn its trick!', 'Discover each animal’s superpower, then order them from smallest to biggest.'),
    lab: {
      title: 'Ocean Giants & Tricksters',
      items: [
        { id: 'krill', emoji: '🦐', name: 'Krill', fact: at('Tiny shrimp-like food for giant whales.', 'About as long as your finger; blue whales eat tonnes of them.') },
        { id: 'octopus', emoji: '🐙', name: 'Octopus', fact: at('Changes color in a blink to hide!', 'Chromatophores change its color in a fraction of a second.') },
        { id: 'dolphin', emoji: '🐬', name: 'Dolphin', fact: at('A smart ocean mammal that breathes air.', 'A toothed whale that breathes through a blowhole.') },
        { id: 'shark', emoji: '🦈', name: 'Whale Shark', fact: at('The biggest fish! It eats tiny food too.', 'The largest fish, a gentle filter-feeder.') },
        { id: 'bluewhale', emoji: '🐋', name: 'Blue Whale', fact: at('The biggest animal ever!', 'Up to about 30 m long, the heaviest animal known to have lived.') },
      ],
      sort: {
        prompt: at('Line them up from smallest to biggest!', 'Order them from smallest to largest.'),
        order: ['krill', 'octopus', 'dolphin', 'shark', 'bluewhale'],
        firstLabel: 'Small',
        lastLabel: 'Huge',
      },
    },
    facts: [
      {
        key: 'camo',
        emoji: '🐙',
        title: 'Octopus Camouflage',
        summary: at('An octopus changes color to hide.', 'Octopuses change color and texture in a fraction of a second using chromatophores.'),
        prompt: at('How does an octopus hide?', 'How does an octopus camouflage itself so fast?'),
        little: ['It changes color', 'It digs a hole', 'It turns into a rock'],
        big: ['Tiny color sacs in its skin', 'It sheds its skin', 'It paints itself with sand', 'It holds its breath'],
        hint: at('It can look just like a rock or seaweed.', 'The color sacs are called chromatophores.'),
        explanation: at('Yes! It changes color to blend in.', 'Right! Chromatophores let it change color in a blink.'),
      },
      {
        key: 'hearts',
        emoji: '💙',
        title: 'Three Hearts',
        summary: at('An octopus has three hearts.', 'An octopus has three hearts and blue, copper-based blood.'),
        prompt: at('How many hearts does an octopus have?', 'What is unusual about an octopus’s hearts and blood?'),
        little: ['Three', 'One', 'Ten'],
        big: ['It has three hearts and blue blood', 'It has eight hearts, one per arm', 'It has no heart', 'It has green blood and one heart'],
        hint: at('More than you have!', 'Two hearts serve the gills.'),
        explanation: at('Yes! Three hearts!', 'Correct! Three hearts, and blue blood thanks to copper.'),
      },
      {
        key: 'bluewhale',
        emoji: '🐋',
        title: 'Biggest Animal Ever',
        summary: at('The blue whale is the biggest animal ever.', 'Blue whales (up to ~30 m) are the heaviest animals known to have ever lived.'),
        prompt: at('What is the biggest animal that ever lived?', 'Which animal is the heaviest known to have ever lived?'),
        little: ['The blue whale', 'The elephant', 'T. rex'],
        big: ['The blue whale', 'Argentinosaurus', 'The African elephant', 'The whale shark'],
        hint: at('It lives in the ocean today!', 'It is still alive today, not a dinosaur.'),
        explanation: at('Yes! The blue whale is the biggest ever.', 'Right! Even heavier than the largest dinosaurs.'),
      },
      {
        key: 'air',
        emoji: '💨',
        title: 'Whales Breathe Air',
        summary: at('Whales breathe air through a blowhole.', 'Whales are mammals: they breathe air through blowholes and must surface.'),
        prompt: at('How do whales breathe?', 'Why must whales come to the surface?'),
        little: ['Air through a blowhole', 'Water through gills', 'They do not breathe'],
        big: ['They are mammals that breathe air', 'To catch sunlight for energy', 'To cool their skin', 'To drink fresh rainwater'],
        hint: at('They breathe the same stuff you do!', 'Whales have lungs, not gills.'),
        explanation: at('Yes! Whales breathe air through a blowhole.', 'Correct! They are mammals with lungs, so they breathe air.'),
      },
    ],
  },
];

export const OCEAN_SEGMENT: Segment = {
  id: SEG,
  order: 3,
  title: 'Oceans & Deep Sea Life',
  tagline: 'Dive from sunny reefs down to glowing deep-sea creatures!',
  emoji: '🐙',
  accentHex: '#0284C7',
  gradientClass: 'from-cyan-500 via-sky-500 to-indigo-600',
  status: 'live',
  lessons: OCEAN_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
