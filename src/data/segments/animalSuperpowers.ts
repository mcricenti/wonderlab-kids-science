import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'animal-superpowers';

export const SUPERPOWER_LESSONS: LessonSpec[] = [
  /* 1. ECHOLOCATION --------------------------------------------------------- */
  {
    id: 'as-echo',
    title: 'Echolocation: Seeing With Sound',
    subtitle: at('Bats and dolphins find food with echoes!', 'How bats, dolphins, and even some people navigate by sound'),
    emoji: '🦇',
    palette: 'purple',
    sticker: { title: 'Echo Ace', description: 'Learned how animals see with sound!' },
    slides: [
      {
        title: at('Shout and Listen', 'What Is Echolocation?'),
        narration: at(
          'Bats make squeaky sounds and listen for the echoes bouncing back. The echoes tell them where bugs and trees are, even in the dark!',
          'Echolocation means finding things using echoes. A bat sends out calls and listens to the echoes that bounce back. The timing and direction of each echo tell it how far away an insect is and which way it is moving.'
        ),
        scienceWord: {
          term: 'Echolocation',
          pronunciation: 'EK-oh-low-KAY-shun',
          meaning: at('Finding things by listening to echoes.', 'Locating objects by making sounds and listening to their echoes.'),
        },
      },
      {
        title: at('Too High to Hear', 'Ultrasound'),
        narration: at(
          'Most bat sounds are so squeaky-high that people can’t hear them at all!',
          'Many bat calls are ultrasonic, too high-pitched for human ears. Some bats call so loudly that, if we could hear them, they would be as loud as a smoke alarm.'
        ),
        tryItNow: at(
          'Clap your hands in a big empty room or a stairwell. Hear the echo come back?',
          'Clap near a big wall and then far away. Notice how the echo takes longer to return when the wall is farther away? That is the bat’s trick.'
        ),
      },
      {
        title: at('Dolphins Click Too', 'Dolphin Sonar'),
        narration: at(
          'Dolphins make clicking sounds and listen for echoes underwater. They can find fish hiding in the sand!',
          'Dolphins and other toothed whales produce rapid clicks and focus them through a fatty bump on their forehead called the melon. Echoes return through their jaw to their ears, letting them find fish even buried in sand.'
        ),
        whoaFact: at('Some blind people click their tongues to find their way!', 'Some blind people have learned to echolocate with tongue clicks, sensing walls, cars, and trees.'),
      },
      {
        title: at('Bats Can See!', 'The "Blind as a Bat" Myth'),
        narration: at(
          'People say "blind as a bat", but bats are not blind! All bats can see. Echoes just help them hunt in the dark.',
          'No bat is blind. All bats can see, and fruit bats have big eyes and a great sense of smell. Many insect-eating bats use echolocation because it works in complete darkness.'
        ),
      },
    ],
    labPrompt: at('Tap each sound-seeing animal!', 'Discover each echolocator and how it uses sound.'),
    lab: {
      title: 'Echo Detector',
      items: [
        { id: 'bat', emoji: '🦇', name: 'Bat', fact: at('Squeaks and listens to echoes to catch bugs.', 'Uses ultrasonic calls to track flying insects in the dark.') },
        { id: 'dolphin', emoji: '🐬', name: 'Dolphin', fact: at('Clicks to find fish underwater.', 'Focuses clicks through its melon and hears echoes through its jaw.') },
        { id: 'whale', emoji: '🐋', name: 'Sperm Whale', fact: at('Makes super loud clicks deep in the sea!', 'Its clicks are among the loudest sounds made by any animal.') },
        { id: 'shrew', emoji: '🐭', name: 'Shrew', fact: at('Some tiny shrews use echoes too!', 'Some shrews use simple echolocation to explore.') },
        { id: 'person', emoji: '🧑‍🦯', name: 'Human Clickers', fact: at('Some blind people click to find their way!', 'Some blind people echolocate with tongue clicks.') },
      ],
    },
    facts: [
      {
        key: 'echo',
        emoji: '🦇',
        title: 'Echolocation',
        summary: at('Bats find things by listening to echoes.', 'Echolocation: sending out sounds and using the echoes to locate things.'),
        prompt: at('How do bats find bugs in the dark?', 'What is echolocation?'),
        little: ['They listen to echoes', 'They use flashlights', 'They smell the moon'],
        big: ['Using echoes of sounds to locate things', 'Seeing heat from animals', 'Following the Moon’s light', 'Sensing Earth’s magnetism'],
        hint: at('They squeak and listen back.', 'The word has "echo" in it.'),
        explanation: at('Yes! Echoes tell them where things are.', 'Right! Sounds bounce back and reveal where things are.'),
      },
      {
        key: 'ultra',
        emoji: '🔇',
        title: 'Too High for Us',
        summary: at('Many bat sounds are too high for people to hear.', 'Many bat calls are ultrasonic: too high-pitched for human ears.'),
        prompt: at('Can people hear most bat squeaks?', 'Why can’t we hear most bat calls?'),
        little: ['No, they are too high', 'Yes, they are really loud', 'Bats make no sounds'],
        big: ['They are too high-pitched (ultrasonic)', 'Bats whisper too quietly', 'Bats only call underwater', 'Our ears are blocked at night'],
        hint: at('Super squeaky-high!', '"Ultra" means beyond.'),
        explanation: at('Right! Most are too high for our ears.', 'Correct! They are ultrasonic.'),
      },
      {
        key: 'dolphin',
        emoji: '🐬',
        title: 'Dolphins Echolocate',
        summary: at('Dolphins click and listen for echoes to find fish.', 'Dolphins focus clicks through their melon and hear echoes through their jaw.'),
        prompt: at('Which ocean animal uses echoes to find fish?', 'How do dolphins echolocate?'),
        little: ['Dolphin', 'Starfish', 'Jellyfish'],
        big: ['Clicks focused through the melon on their forehead', 'Glowing lights on their fins', 'Smelling with their blowhole', 'Feeling vibrations with whiskers only'],
        hint: at('It clicks and is super smart.', 'The melon is a fatty bump on its head.'),
        explanation: at('Yes! Dolphins click to find fish.', 'Right! The melon focuses their clicks.'),
      },
      {
        key: 'notblind',
        emoji: '👀',
        title: 'Bats Are Not Blind',
        summary: at('Bats can see. They are not blind!', 'All bats can see; "blind as a bat" is a myth.'),
        prompt: at('Are bats blind?', 'Which is true about bats?'),
        little: ['No, bats can see', 'Yes, all bats are blind', 'Bats have no eyes'],
        big: ['All bats can see', 'All bats are blind', 'Bats have no ears', 'Bats only fly in daylight'],
        hint: at('"Blind as a bat" is a silly myth.', 'Fruit bats even have big eyes.'),
        explanation: at('Yes! Bats can see just fine.', 'Correct! No bat is blind.'),
      },
    ],
  },

  /* 2. SUPER SENSES --------------------------------------------------------- */
  {
    id: 'as-senses',
    title: 'Super Senses: Mantis Shrimp & More',
    subtitle: at('Animals that see, feel, and sense amazing things!', 'Mantis shrimp eyes and punches, shark electro-sense, and bee vision'),
    emoji: '🦐',
    palette: 'fuchsia',
    sticker: { title: 'Super Sense Spotter', description: 'Discovered animal super senses!' },
    slides: [
      {
        title: at('A Rainbow of Eyes', 'Mantis Shrimp Vision'),
        narration: at(
          'Your eyes have 3 kinds of color sensors. A mantis shrimp has 12 or more! It can even see a kind of light we can’t see.',
          'Humans have three types of color receptors. Mantis shrimp have twelve or more, plus they can see ultraviolet and polarized light. Surprisingly, tests show they aren’t better than us at telling similar colors apart; they may use their many receptors to recognize colors very quickly.'
        ),
        scienceWord: {
          term: 'Ultraviolet',
          pronunciation: 'UL-truh-VY-uh-let',
          meaning: at('A kind of light our eyes can’t see.', 'Light just beyond violet that human eyes cannot detect.'),
        },
      },
      {
        title: at('The Fastest Punch', 'A Super-Speed Strike'),
        narration: at(
          'Some mantis shrimp punch so fast that the water around their claw bubbles! They can crack open snail shells.',
          'Smasher mantis shrimp swing club-like limbs at about 80 kilometers per hour, one of the fastest strikes in the animal world. The strike is so fast it makes collapsing bubbles that hit the prey a second time.'
        ),
        whoaFact: at('Aquariums keep some mantis shrimp in extra-strong tanks!', 'Large mantis shrimp have been known to crack aquarium glass.'),
      },
      {
        title: at('Sharks Feel Electricity', 'Electro-Sense'),
        narration: at(
          'Sharks have tiny holes on their snouts that feel the little electric buzz every living animal makes. They can find fish hiding under sand!',
          'Every living animal’s muscles give off weak electric signals. Sharks have jelly-filled pores on their snouts called ampullae of Lorenzini that detect these signals, so they can find prey hidden under the sand.'
        ),
      },
      {
        title: at('Bee Vision', 'Seeing Hidden Flower Patterns'),
        narration: at(
          'Bees can see ultraviolet light too. Many flowers have secret ultraviolet stripes that point bees to the sweet nectar!',
          'Bees see ultraviolet light. Many flowers have ultraviolet patterns, invisible to us, that act like landing strips guiding bees to nectar and pollen.'
        ),
        tryItNow: at(
          'Close your eyes and stay very still. How many tiny sounds can you hear? An owl can hear a mouse moving under snow!',
          'Look at a flower closely and imagine hidden UV stripes guiding a bee. Then try to find a flower’s center from far away without color clues.'
        ),
      },
    ],
    labPrompt: at('Tap each animal to discover its super sense!', 'Discover each animal’s super sense.'),
    lab: {
      title: 'Super Sense Scanner',
      items: [
        { id: 'mantis', emoji: '🦐', name: 'Mantis Shrimp', fact: at('12 or more color sensors and a super punch!', '12+ color receptor types, UV vision, and a lightning-fast strike.') },
        { id: 'shark', emoji: '🦈', name: 'Shark', fact: at('Feels the electric buzz of hiding fish.', 'Ampullae of Lorenzini detect weak electric fields.') },
        { id: 'bee', emoji: '🐝', name: 'Bee', fact: at('Sees secret ultraviolet flower patterns.', 'UV vision reveals nectar guides on flowers.') },
        { id: 'snake', emoji: '🐍', name: 'Pit Viper', fact: at('Some snakes can sense warm animals in the dark!', 'Heat-sensing pits detect the infrared warmth of prey.') },
        { id: 'owl', emoji: '🦉', name: 'Owl', fact: at('Hears a mouse moving under the snow!', 'Lopsided ears help owls pinpoint sounds in the dark.') },
      ],
    },
    facts: [
      {
        key: 'colors',
        emoji: '🌈',
        title: 'Mantis Shrimp Eyes',
        summary: at('Mantis shrimp have 12 or more kinds of color sensors; we have 3.', 'Mantis shrimp have 12+ color receptor types (we have 3) and see UV light.'),
        prompt: at('How many kinds of color sensors does a mantis shrimp have?', 'How do mantis shrimp eyes compare to ours?'),
        little: ['12 or more', 'Just 1', 'None'],
        big: ['12+ receptor types versus our 3', 'They see only black and white', 'Exactly the same as ours', 'They have no eyes'],
        hint: at('Way more than you!', 'We have three types.'),
        explanation: at('Yes! 12 or more!', 'Right! 12 or more types, plus UV vision.'),
      },
      {
        key: 'punch',
        emoji: '🥊',
        title: 'Mantis Shrimp Punch',
        summary: at('Mantis shrimp punch super fast to crack shells.', 'Smasher mantis shrimp strike at ~80 km/h, among the fastest strikes in nature.'),
        prompt: at('What can a mantis shrimp punch crack open?', 'What is special about the smasher mantis shrimp’s strike?'),
        little: ['Snail shells', 'Mountains', 'The Moon'],
        big: ['It is one of the fastest strikes in nature', 'It is completely silent and slow', 'It is used only for swimming', 'It glows in the dark'],
        hint: at('It is super, super fast!', 'The water even bubbles from the speed.'),
        explanation: at('Yes! It cracks snail shells!', 'Correct! Around 80 kilometers per hour underwater.'),
      },
      {
        key: 'shark',
        emoji: '🦈',
        title: 'Shark Electro-Sense',
        summary: at('Sharks feel the electric buzz from hidden animals.', 'Sharks’ ampullae of Lorenzini detect weak electric fields from prey.'),
        prompt: at('How can a shark find a fish hiding under sand?', 'What do a shark’s ampullae of Lorenzini detect?'),
        little: ['It feels its electric buzz', 'It asks it to come out', 'It uses a map'],
        big: ['Weak electric fields from animals', 'Sunlight through the water', 'Radio signals from boats', 'The smell of salt'],
        hint: at('All living things make a tiny electric buzz.', 'Muscles give off small electric signals.'),
        explanation: at('Yes! Sharks sense electricity.', 'Right! They detect the electric signals of living prey.'),
      },
      {
        key: 'bee',
        emoji: '🐝',
        title: 'Bees See Ultraviolet',
        summary: at('Bees see ultraviolet patterns on flowers.', 'Bees see UV light, revealing flower patterns that guide them to nectar.'),
        prompt: at('What special light can bees see?', 'Why can bees find nectar so easily?'),
        little: ['Ultraviolet', 'Only red', 'Moonbeams'],
        big: ['They see UV patterns on flowers', 'Flowers call to them', 'They follow the wind only', 'They memorize every flower on Earth'],
        hint: at('A light our eyes can’t see.', 'Flowers have hidden landing strips.'),
        explanation: at('Yes! Bees see ultraviolet.', 'Correct! UV patterns guide them to nectar.'),
      },
    ],
  },

  /* 3. MIGRATION ------------------------------------------------------------ */
  {
    id: 'as-migrate',
    title: 'Great Migrations',
    subtitle: at('Animals that travel huge distances every year!', 'Arctic terns, monarchs, sea turtles, and how animals find their way'),
    emoji: '🦋',
    palette: 'amber',
    sticker: { title: 'Migration Navigator', description: 'Followed the great animal journeys!' },
    slides: [
      {
        title: at('Pole to Pole', 'The Arctic Tern'),
        narration: at(
          'The Arctic tern is a small bird that flies from near the North Pole to near the South Pole and back every year. That is the longest trip of any animal!',
          'Arctic terns breed in the Arctic and spend the northern winter near Antarctica. Tracking shows a round trip can be about 70,000 kilometers a year, the longest known migration of any animal.'
        ),
        scienceWord: {
          term: 'Migration',
          pronunciation: 'my-GRAY-shun',
          meaning: at('A big trip animals take at the same time each year.', 'A regular, seasonal journey animals make between places.'),
        },
      },
      {
        title: at('Butterfly Family Trip', 'Monarch Butterflies'),
        narration: at(
          'Monarch butterflies fly thousands of miles to Mexico for the winter. The trip back north takes a few butterfly generations!',
          'Each fall, eastern monarch butterflies fly up to about 4,800 kilometers from Canada and the United States to mountain forests in Mexico. No single butterfly makes the whole round trip: it takes several generations to return north in spring.'
        ),
      },
      {
        title: at('Turtles Use a Magnet Map', 'Navigating by Magnetism'),
        narration: at(
          'Baby sea turtles grow up, swim all over the ocean, and then come back to the same beach where they hatched. They use Earth’s magnetism like a map!',
          'Sea turtles travel thousands of kilometers, yet many females return to nest near the beach where they hatched. Studies suggest they sense the magnetic "signature" of their home coastline, made by Earth’s magnetic field.'
        ),
        whoaFact: at('Some birds use the stars to find their way at night!', 'Some songbirds that migrate at night learn the pattern of stars around the North Star to steer.'),
      },
      {
        title: at('Why Travel So Far?', 'Food, Babies, and Weather'),
        narration: at(
          'Animals migrate to find food, to have babies in safe places, and to get away from cold winters.',
          'Animals migrate to follow food, to reach safe places to raise young, and to escape harsh seasons. For many birds, it isn’t just cold that drives them south: winter means far fewer insects and seeds to eat.'
        ),
        tryItNow: at(
          'Find north using the Sun with a grown-up: in the morning the Sun is in the east!',
          'Use a compass to find north, then check where the Sun rises tomorrow. Migrating animals use clues like these.'
        ),
      },
    ],
    labPrompt: at('Tap each traveler to see its journey!', 'Discover each migrator and how it navigates.'),
    lab: {
      title: 'World Migration Map',
      items: [
        { id: 'tern', emoji: '🕊️', name: 'Arctic Tern', fact: at('Flies pole to pole every year!', 'About 70,000 km round trip, the longest migration known.') },
        { id: 'monarch', emoji: '🦋', name: 'Monarch Butterfly', fact: at('Flies to Mexico for the winter.', 'Up to ~4,800 km south; several generations fly back.') },
        { id: 'turtle', emoji: '🐢', name: 'Sea Turtle', fact: at('Uses Earth’s magnet map to get home.', 'Senses the magnetic signature of its home beach.') },
        { id: 'whale', emoji: '🐋', name: 'Humpback Whale', fact: at('Swims from cold seas to warm seas for babies.', 'Feeds in cold waters, travels to warm waters to give birth.') },
        { id: 'wildebeest', emoji: '🐃', name: 'Wildebeest', fact: at('Huge herds follow the rain to fresh grass.', 'Over a million wildebeest circle the Serengeti following rains.') },
      ],
    },
    facts: [
      {
        key: 'tern',
        emoji: '🕊️',
        title: 'Longest Migration',
        summary: at('The Arctic tern flies farther than any other animal.', 'The Arctic tern’s ~70,000 km yearly round trip is the longest known migration.'),
        prompt: at('Which animal makes the longest trip every year?', 'Which animal has the longest known migration?'),
        little: ['Arctic tern', 'House cat', 'Goldfish'],
        big: ['The Arctic tern', 'The monarch butterfly', 'The African elephant', 'The garden snail'],
        hint: at('A small bird that goes pole to pole!', 'It sees two summers every year.'),
        explanation: at('Yes! The Arctic tern goes pole to pole.', 'Right! About 70,000 km a year.'),
      },
      {
        key: 'monarch',
        emoji: '🦋',
        title: 'Monarch Generations',
        summary: at('It takes a few butterfly generations to fly back north.', 'Monarchs fly up to ~4,800 km to Mexico; several generations make the return trip.'),
        prompt: at('Where do monarch butterflies go for winter?', 'What is unusual about the monarch migration?'),
        little: ['Mexico', 'The Moon', 'The North Pole'],
        big: ['No single butterfly makes the whole round trip', 'They swim across the ocean', 'They migrate only one mile', 'They hibernate underground'],
        hint: at('A warm country south of the United States.', 'Think about how long a butterfly lives.'),
        explanation: at('Yes! They fly to forests in Mexico.', 'Correct! It takes several generations to get back north.'),
      },
      {
        key: 'turtle',
        emoji: '🐢',
        title: 'Turtle Magnet Map',
        summary: at('Sea turtles use Earth’s magnetism to find home.', 'Sea turtles likely use Earth’s magnetic field to return to their home beach.'),
        prompt: at('What helps sea turtles find their way home?', 'How do sea turtles find their home beach?'),
        little: ['Earth’s magnetism', 'Road signs', 'A GPS phone'],
        big: ['Sensing Earth’s magnetic field', 'Following boats', 'Following the smell of sand only', 'Luck'],
        hint: at('Earth is a giant magnet!', 'Earth’s core makes a field they can sense.'),
        explanation: at('Yes! Earth’s magnetism is their map.', 'Right! They sense the magnetic signature of home.'),
      },
      {
        key: 'why',
        emoji: '🍽️',
        title: 'Why Animals Migrate',
        summary: at('Animals migrate for food, babies, and better weather.', 'Animals migrate to follow food, raise young safely, and escape harsh seasons.'),
        prompt: at('Why do birds fly south for winter?', 'What is a main reason many birds migrate south?'),
        little: ['To find food', 'To go to school', 'To visit the beach'],
        big: ['Winter means far less food', 'They get bored', 'They are chasing the Moon', 'Trees push them away'],
        hint: at('In winter, bugs and seeds are hard to find.', 'It is not only about the cold.'),
        explanation: at('Yes! They follow the food.', 'Correct! Food gets scarce in winter.'),
      },
    ],
  },
];

export const SUPERPOWERS_SEGMENT: Segment = {
  id: SEG,
  order: 7,
  title: 'Animal Superpowers',
  tagline: 'Echolocation, super senses, and epic journeys across the planet!',
  emoji: '🦇',
  accentHex: '#A855F7',
  gradientClass: 'from-purple-500 via-fuchsia-500 to-pink-500',
  status: 'live',
  lessons: SUPERPOWER_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
