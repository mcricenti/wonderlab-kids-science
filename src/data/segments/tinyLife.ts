import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'tiny-life';

export const TINY_LESSONS: LessonSpec[] = [
  /* 1. MICROBES ------------------------------------------------------------- */
  {
    id: 'tl-microbes',
    title: 'Germs & Microbes Everywhere',
    subtitle: at('Tiny living things too small to see!', 'Bacteria, viruses, and fungi: the helpers and the troublemakers'),
    emoji: '🦠',
    palette: 'green',
    sticker: { title: 'Microbe Hunter', description: 'Found the tiny world of microbes!' },
    slides: [
      {
        title: at('Too Tiny to See', 'Meet the Microbes'),
        narration: at(
          'Microbes are living things so tiny you need a microscope to see them. They are everywhere: in the air, in dirt, in water, and even on you!',
          'Microbes are living things too small to see without a microscope. Bacteria, many fungi like yeast, and other single-celled life live almost everywhere on Earth, from soil to clouds to boiling hot springs.'
        ),
        scienceWord: {
          term: 'Microbe',
          pronunciation: 'MY-krobe',
          meaning: at('A living thing too small to see with just your eyes.', 'A microscopic living thing, like a bacterium or a yeast cell.'),
        },
      },
      {
        title: at('The First Peek', 'The Man Who Saw Them First'),
        narration: at(
          'About 350 years ago, a man named Antonie van Leeuwenhoek made his own tiny microscopes. He looked at a drop of water and saw wiggly little creatures!',
          'In the 1670s, a Dutch cloth merchant named Antonie van Leeuwenhoek built tiny single-lens microscopes and became the first person to see bacteria and other microbes. He called them "animalcules", meaning little animals.'
        ),
      },
      {
        title: at('Helpful Microbes', 'Most Microbes Are Friends'),
        narration: at(
          'Most microbes are not bad at all! Trillions of helpful bacteria live in your tummy and help you digest food. Yeast helps bread get fluffy!',
          'Most microbes are harmless or helpful. Trillions of bacteria in your gut help break down food and make some vitamins. Yeast, a fungus, makes bread rise by giving off carbon dioxide bubbles, and bacteria turn milk into yogurt.'
        ),
        whoaFact: at('Your tummy has more bacteria than there are people on Earth!', 'Your body holds roughly as many bacterial cells as human cells, tens of trillions.'),
      },
      {
        title: at('Washing Away Germs', 'Soap Versus Germs'),
        narration: at(
          'Some microbes can make us sick. Washing your hands with soap and water for 20 seconds, as long as singing Happy Birthday twice, washes them away!',
          'Germs are the microbes that can make us sick, including some bacteria and viruses. Soap molecules grab onto oils and germs so water can rinse them off. Scrubbing for at least 20 seconds works best.'
        ),
        tryItNow: at(
          'Wash your hands and sing Happy Birthday two times. Scrub between your fingers too!',
          'Sprinkle a little pepper on water in a bowl, then touch it with a soapy finger. Watch the pepper rush away from the soap!'
        ),
      },
    ],
    labPrompt: at('Tap each microbe to see if it helps or causes trouble!', 'Discover each microbe and what it does.'),
    lab: {
      title: 'Microscope Slide Viewer',
      items: [
        { id: 'gut', emoji: '🦠', name: 'Gut Bacteria', fact: at('They help your tummy digest food!', 'Trillions of gut bacteria help digest food and make vitamins.') },
        { id: 'yeast', emoji: '🍞', name: 'Yeast', fact: at('Yeast makes bread fluffy with bubbles.', 'A fungus that releases carbon dioxide, making dough rise.') },
        { id: 'yogurt', emoji: '🥛', name: 'Yogurt Bacteria', fact: at('Good bacteria turn milk into yogurt!', 'They ferment milk sugar into yogurt’s tangy taste.') },
        { id: 'virus', emoji: '🤧', name: 'Cold Virus', fact: at('A germ that gives you the sniffles.', 'Viruses need to get inside our cells to make copies.') },
        { id: 'mold', emoji: '🍊', name: 'Mold', fact: at('Fuzzy mold grows on old food. Don’t sniff it!', 'A fungus that grows on old food and spreads by spores.') },
        { id: 'soap', emoji: '🧼', name: 'Soap', fact: at('Soap and water wash germs away!', 'Soap lifts germs and oils so water can rinse them off.') },
      ],
    },
    facts: [
      {
        key: 'microbe',
        emoji: '🔬',
        title: 'What a Microbe Is',
        summary: at('Microbes are living things too small to see.', 'Microbes are living things too small to see without a microscope.'),
        prompt: at('What do you need to see a microbe?', 'What is a microbe?'),
        little: ['A microscope', 'Sunglasses', 'A telescope'],
        big: ['A living thing too small to see without a microscope', 'A kind of tiny robot', 'A grain of sand', 'A baby insect'],
        hint: at('It makes tiny things look big.', 'They are alive, but way too small for our eyes.'),
        explanation: at('Yes! Only a microscope shows them.', 'Right! Microbes are microscopic living things.'),
      },
      {
        key: 'leeuwenhoek',
        emoji: '🧔',
        title: 'The First to See Microbes',
        summary: at('Antonie van Leeuwenhoek saw microbes first, long ago.', 'In the 1670s, Antonie van Leeuwenhoek first saw bacteria through his homemade microscopes.'),
        prompt: at('Who first saw microbes?', 'Who first observed bacteria, and how?'),
        little: ['Antonie van Leeuwenhoek', 'An astronaut', 'A dinosaur'],
        big: ['Van Leeuwenhoek, with homemade microscopes', 'Isaac Newton, with a telescope', 'A doctor in 2005, with a computer', 'Nobody has ever seen one'],
        hint: at('He made his own little microscopes.', 'He was a Dutch cloth merchant in the 1670s.'),
        explanation: at('Yes! Van Leeuwenhoek saw them first.', 'Correct! He called them "animalcules".'),
      },
      {
        key: 'helpers',
        emoji: '💚',
        title: 'Helpful Bacteria',
        summary: at('Most bacteria are helpers, like the ones in your tummy.', 'Most microbes are harmless or helpful; trillions of gut bacteria help digest food.'),
        prompt: at('Are most bacteria bad?', 'Which is true about most bacteria?'),
        little: ['No, most are helpers', 'Yes, all are bad', 'Bacteria are not real'],
        big: ['Most are harmless or helpful', 'All bacteria cause disease', 'Bacteria only live on the Moon', 'Bacteria are a kind of insect'],
        hint: at('Think of your tummy helpers.', 'Your gut is full of them, and that is good.'),
        explanation: at('Right! Most bacteria help or do no harm.', 'Correct! Only some microbes cause sickness.'),
      },
      {
        key: 'wash',
        emoji: '🧼',
        title: 'Washing Hands',
        summary: at('Wash with soap for 20 seconds to wash germs away.', 'Scrubbing with soap and water for at least 20 seconds removes germs.'),
        prompt: at('How long should you scrub with soap?', 'How long should you scrub your hands with soap?'),
        little: ['20 seconds', '1 second', 'All day'],
        big: ['At least 20 seconds', '2 seconds', '10 minutes', 'Soap is not needed'],
        hint: at('Sing Happy Birthday twice!', 'About as long as singing Happy Birthday twice.'),
        explanation: at('Yes! 20 seconds of scrubbing.', 'Right! At least 20 seconds with soap.'),
      },
    ],
  },

  /* 2. TARDIGRADES ---------------------------------------------------------- */
  {
    id: 'tl-tardigrades',
    title: 'Tardigrades: Tiny Survivors',
    subtitle: at('Water bears that can survive almost anything!', 'Eight-legged micro-animals that dry up, freeze, and even survived space'),
    emoji: '🐻',
    palette: 'lime',
    sticker: { title: 'Water Bear Buddy', description: 'Met the toughest tiny animal!' },
    slides: [
      {
        title: at('Meet the Water Bear', 'Tardigrades'),
        narration: at(
          'Tardigrades are tiny animals smaller than a grain of sand. They have eight chubby legs with claws, and they look like squishy little bears!',
          'Tardigrades, or water bears, are micro-animals usually less than a millimeter long. They have eight stubby legs with tiny claws and live in damp moss, soil, ponds, and the ocean, on every continent, including Antarctica.'
        ),
        scienceWord: {
          term: 'Tardigrade',
          pronunciation: 'TAR-dih-grade',
          meaning: at('A tiny eight-legged animal called a water bear.', 'A microscopic animal; the name means "slow stepper".'),
        },
      },
      {
        title: at('Dry Little Balls', 'The Tun Trick'),
        narration: at(
          'When their home dries up, tardigrades curl into a tiny dry ball and wait. Add water later, and they wake up and walk away!',
          'When their habitat dries out, tardigrades pull in their legs, lose almost all their water, and curl into a dried-up ball called a tun. Their body nearly stops. Some have revived after years when water returned.'
        ),
      },
      {
        title: at('Tardigrades in Space!', 'Survivors of Outer Space'),
        narration: at(
          'Scientists sent dried tardigrades into outer space in 2007. Some of them came back and woke up alive!',
          'In 2007, scientists sent dried tardigrades into orbit on a satellite and exposed them to the vacuum of space. After returning to Earth, many revived, and some even had babies, though the strongest ultraviolet sunlight killed most of those exposed to it.'
        ),
        whoaFact: at('Some tardigrades lived through being frozen super cold!', 'Tardigrades in a tun have survived being chilled to nearly absolute zero in the lab.'),
      },
      {
        title: at('Tough, Not Magic', 'Tough, But Not Unbeatable'),
        narration: at(
          'Tardigrades are super tough when they are dried up, but when they are awake they are soft and can get hurt like other tiny animals.',
          'Tardigrades are not indestructible. Their amazing toughness mostly works in the dried tun state. Active tardigrades can be harmed by heat, and they do not live forever. Scientists study them to learn how to protect cells and medicines.'
        ),
        tryItNow: at(
          'With a grown-up, soak a clump of moss in water. Look at the water with a magnifier. Tiny critters might be hiding!',
          'Soak a piece of moss in water overnight, then squeeze drops onto a dish and look with a strong magnifier or microscope. Tardigrades are often found this way.'
        ),
      },
    ],
    labPrompt: at('Tap each place to see where water bears can survive!', 'Discover each place or test that tardigrades have survived.'),
    lab: {
      title: 'Tardigrade Survival Tests',
      items: [
        { id: 'moss', emoji: '🌿', name: 'Damp Moss', fact: at('Their favorite home: wet moss!', 'Common home: water films on moss and lichen.') },
        { id: 'dry', emoji: '🏜️', name: 'Drying Out', fact: at('They curl into a dry ball and wait.', 'They form a tun and can revive after years.') },
        { id: 'cold', emoji: '🧊', name: 'Super Cold', fact: at('They can survive being frozen!', 'Tuns have survived temperatures near absolute zero in labs.') },
        { id: 'space', emoji: '🚀', name: 'Outer Space', fact: at('Some survived a trip to space!', 'In 2007, dried tardigrades survived space vacuum in orbit.') },
        { id: 'antarctica', emoji: '🐧', name: 'Antarctica', fact: at('They live even near the South Pole!', 'Found on every continent, including Antarctica.') },
      ],
    },
    facts: [
      {
        key: 'legs',
        emoji: '🐻',
        title: 'What a Tardigrade Is',
        summary: at('A tardigrade is a tiny water bear with eight legs.', 'Tardigrades are micro-animals, under 1 mm, with eight clawed legs.'),
        prompt: at('How many legs does a tardigrade have?', 'Which describes a tardigrade?'),
        little: ['Eight', 'Two', 'A hundred'],
        big: ['A tiny eight-legged animal', 'A kind of bacteria', 'A baby bear', 'A small plant'],
        hint: at('Same as a spider!', 'It is an animal, smaller than a grain of sand.'),
        explanation: at('Yes! Eight chubby legs.', 'Right! A micro-animal with eight clawed legs.'),
      },
      {
        key: 'tun',
        emoji: '🟤',
        title: 'The Tun',
        summary: at('Tardigrades dry into a tiny ball to survive.', 'When dried out, tardigrades become a tun and can revive when wet again.'),
        prompt: at('What does a tardigrade do when its home dries up?', 'What is a tardigrade tun?'),
        little: ['Curls into a dry ball', 'Builds a house', 'Flies away'],
        big: ['A dried-up, nearly paused state', 'Its egg', 'A shell it finds', 'A hole it digs'],
        hint: at('It waits for water to come back.', 'It loses almost all its water.'),
        explanation: at('Yes! A dry ball that waits for water.', 'Correct! A tun is its dried, nearly paused state.'),
      },
      {
        key: 'space',
        emoji: '🚀',
        title: 'Survived Space',
        summary: at('Some tardigrades survived a trip to space in 2007.', 'In 2007, dried tardigrades survived exposure to the vacuum of space.'),
        prompt: at('Where did scientists send tardigrades in 2007?', 'What did tardigrades survive in 2007?'),
        little: ['Outer space', 'The bottom of a volcano', 'A pizza oven'],
        big: ['The vacuum of space in orbit', 'Lava inside a volcano', 'The surface of the Sun', 'A swim across the ocean'],
        hint: at('Up, up, up past the sky!', 'They rode on a satellite.'),
        explanation: at('Yes! Some came back from space alive.', 'Right! Many revived after their trip.'),
      },
      {
        key: 'everywhere',
        emoji: '🌎',
        title: 'Found Everywhere',
        summary: at('Tardigrades live all over the world, even Antarctica.', 'Tardigrades live on every continent, including Antarctica.'),
        prompt: at('Where do tardigrades live?', 'Where have tardigrades been found?'),
        little: ['All over the world', 'Only in zoos', 'Only on Mars'],
        big: ['On every continent, including Antarctica', 'Only in rainforests', 'Only in the deep sea', 'Only in labs'],
        hint: at('Even the coldest place on Earth!', 'Check the moss near you!'),
        explanation: at('Yes! Almost everywhere, even near the South Pole.', 'Correct! Every continent, even Antarctica.'),
      },
    ],
  },

  /* 3. LIFE ON YOUR SKIN ---------------------------------------------------- */
  {
    id: 'tl-skin',
    title: 'Life on Your Skin',
    subtitle: at('Tiny friends live on your skin!', 'Your skin microbiome, eyelash mites, and a skin that renews itself'),
    emoji: '🖐️',
    palette: 'pink',
    sticker: { title: 'Skin Scientist', description: 'Explored the tiny world on your skin!' },
    slides: [
      {
        title: at('Your Skin Is a Home', 'The Skin Microbiome'),
        narration: at(
          'Your skin is home to tons of tiny bacteria! Most of them are friendly and help keep bad germs away.',
          'Your skin is covered with a community of microbes called the skin microbiome. Most are harmless or helpful: they take up space and make substances that help keep harmful germs from settling in.'
        ),
        scienceWord: {
          term: 'Microbiome',
          pronunciation: 'MY-kro-BY-ome',
          meaning: at('All the tiny living things that live on or in your body.', 'The community of microbes living in a particular place, like your skin or gut.'),
        },
      },
      {
        title: at('Eyelash Mites!', 'Demodex Mites'),
        narration: at(
          'Most grown-ups have teeny tiny mites living near their eyelashes. They are much too small to see or feel, and they are harmless!',
          'Most adults have microscopic mites called Demodex living in hair follicles, especially around the eyelashes and nose. They are about a third of a millimeter long, and for most people they cause no problems at all.'
        ),
      },
      {
        title: at('Brand-New Skin', 'Skin That Renews Itself'),
        narration: at(
          'Your skin is always making new skin underneath! The old outside skin flakes off in tiny bits you can’t even see.',
          'The outer layer of your skin is made of flat, dead cells that form a tough barrier. New cells form underneath and move up, and your outer skin layer replaces itself roughly every month, shedding tiny flakes all the time.'
        ),
        whoaFact: at('Your skin is your biggest body part!', 'Skin is your body’s largest organ.'),
      },
      {
        title: at('A Germ-Blocking Wall', 'Skin as a Shield'),
        narration: at(
          'Skin works like a wall that keeps germs out. That is why we clean cuts and cover them with a bandage!',
          'Unbroken skin is one of your body’s best defenses against germs. A cut opens a door, so cleaning it and covering it with a bandage helps your immune system keep germs out while the skin heals.'
        ),
        tryItNow: at(
          'Look at your fingertips with a magnifying glass. See the swirly lines? Those are your fingerprints!',
          'Press a finger onto a pencil-scribbled patch of paper, then onto clear tape. Stick the tape on white paper to see your unique fingerprint.'
        ),
      },
    ],
    labPrompt: at('Tap each skin discovery!', 'Discover each part of the tiny world on your skin.'),
    lab: {
      title: 'Skin Zoom Lens',
      items: [
        { id: 'bacteria', emoji: '🦠', name: 'Skin Bacteria', fact: at('Friendly bacteria that help block bad germs.', 'Most skin microbes help crowd out harmful ones.') },
        { id: 'mites', emoji: '🕷️', name: 'Eyelash Mites', fact: at('Teeny mites near eyelashes. Harmless!', 'Demodex mites live in hair follicles of most adults.') },
        { id: 'cells', emoji: '🧱', name: 'Skin Cells', fact: at('Old skin flakes off, new skin grows!', 'The outer layer replaces itself roughly every month.') },
        { id: 'sweat', emoji: '💧', name: 'Sweat', fact: at('Sweat helps cool you down.', 'Evaporating sweat cools your body.') },
        { id: 'prints', emoji: '👆', name: 'Fingerprints', fact: at('Your swirly fingerprints are only yours!', 'Your fingerprint patterns are unique, even from an identical twin.') },
      ],
    },
    facts: [
      {
        key: 'microbiome',
        emoji: '🦠',
        title: 'Skin Microbiome',
        summary: at('Friendly bacteria on your skin help keep bad germs away.', 'Your skin microbiome is mostly helpful microbes that help block harmful germs.'),
        prompt: at('What do most bacteria on your skin do?', 'What is the role of most microbes on your skin?'),
        little: ['Help keep bad germs away', 'Make you itchy all day', 'Turn you green'],
        big: ['Help crowd out harmful germs', 'Cause sunburns', 'Make your hair grow', 'Nothing, skin has no microbes'],
        hint: at('Most of them are friends.', 'They take up space and defend it.'),
        explanation: at('Yes! Friendly bacteria help protect you.', 'Right! They help keep harmful germs from settling in.'),
      },
      {
        key: 'mites',
        emoji: '🕷️',
        title: 'Eyelash Mites',
        summary: at('Tiny harmless mites live near most grown-ups’ eyelashes.', 'Most adults have harmless microscopic Demodex mites in their hair follicles.'),
        prompt: at('What tiny creatures live near most grown-ups’ eyelashes?', 'What are Demodex?'),
        little: ['Tiny mites', 'Butterflies', 'Ants'],
        big: ['Microscopic mites in hair follicles', 'A kind of eyelash glue', 'Bacteria that cause colds', 'Baby spiders that bite'],
        hint: at('Too small to see or feel!', 'They live where hairs grow.'),
        explanation: at('Yes! Teeny harmless mites.', 'Correct! Microscopic mites that usually cause no trouble.'),
      },
      {
        key: 'renew',
        emoji: '🧱',
        title: 'Skin Renews Itself',
        summary: at('Your outer skin is replaced with new skin about every month.', 'Your outer skin layer replaces itself roughly every month.'),
        prompt: at('What happens to old outer skin?', 'About how often does your outer skin layer renew?'),
        little: ['It flakes off as new skin grows', 'It turns into hair', 'It stays forever'],
        big: ['Roughly every month', 'Once every 10 years', 'Every hour', 'Never'],
        hint: at('New skin grows underneath.', 'It is about the same as a month on the calendar.'),
        explanation: at('Yes! Old skin flakes off and new skin takes over.', 'Right! Roughly every month.'),
      },
      {
        key: 'shield',
        emoji: '🛡️',
        title: 'Skin Is a Shield',
        summary: at('Skin is a wall that keeps germs out.', 'Unbroken skin blocks germs; that is why we clean and cover cuts.'),
        prompt: at('Why do we cover a cut with a bandage?', 'Why is it important to clean and cover a cut?'),
        little: ['To keep germs out', 'To make it itch', 'So it turns blue'],
        big: ['A cut opens a path for germs', 'Bandages make skin grow faster than light', 'To keep the cut warm for bacteria', 'To stop the cut from talking'],
        hint: at('Skin is like a wall.', 'Broken skin is like a door left open.'),
        explanation: at('Yes! The bandage helps keep germs out.', 'Correct! It protects the opening while skin heals.'),
      },
    ],
  },
];

export const TINY_SEGMENT: Segment = {
  id: SEG,
  order: 6,
  title: 'Tiny Life',
  tagline: 'Germs, water bears, and the tiny world living on your skin!',
  emoji: '🦠',
  accentHex: '#22C55E',
  gradientClass: 'from-green-400 via-emerald-500 to-teal-500',
  status: 'live',
  lessons: TINY_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
