import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'matter-kitchen-chemistry';

export const MATTER_LESSONS: LessonSpec[] = [
  /* 1. STATES ---------------------------------------------------------------- */
  {
    id: 'mk-states',
    title: 'Solids, Liquids & Gases',
    subtitle: at('Hard, splashy, and floaty stuff!', 'What tiny particles do in a solid, a liquid, and a gas'),
    emoji: '🧊',
    palette: 'sky',
    sticker: { title: 'Matter Master', description: 'Sorted solids, liquids, and gases!' },
    slides: [
      {
        title: at('Solids Keep Their Shape', 'Solid: Packed Tight'),
        narration: at(
          'A block, a spoon, and an ice cube are solids. A solid keeps its shape, even when you put it in a cup.',
          'A solid keeps its own shape. Its tiny particles are packed tightly and held in place. They can’t slide past each other, but they do wiggle a little!'
        ),
      },
      {
        title: at('Liquids Flow', 'Liquid: Sliding Around'),
        narration: at(
          'Milk, juice, and water are liquids. A liquid flows and takes the shape of its cup.',
          'A liquid flows and takes the shape of its container, but it keeps the same amount of space. Its particles stay close together but can slide past each other.'
        ),
        tryItNow: at(
          'Pour water from a tall cup into a wide bowl. Same water, new shape!',
          'Pour one cup of water into three different containers. Does the amount change, or only the shape?'
        ),
      },
      {
        title: at('Gases Fill the Room', 'Gas: Zooming Everywhere'),
        narration: at(
          'Air is a gas. You can’t see it, but it fills up a balloon! A gas spreads out to fill all the space it can.',
          'A gas has no shape of its own and spreads out to fill any container. Its particles are far apart and zoom around freely. That is why you can smell cookies from another room!'
        ),
      },
      {
        title: at('Everything Wiggles', 'Heat Means Faster Particles'),
        narration: at(
          'Everything is made of tiny bits that never stop wiggling. Warm things wiggle faster. Cold things wiggle slower.',
          'All matter is made of tiny particles that are always moving, even in a rock. Heat makes them move faster. Add enough heat and they break free: a solid can melt, and a liquid can turn to gas.'
        ),
        scienceWord: {
          term: 'Particle',
          pronunciation: 'PAR-tih-kul',
          meaning: at('A super tiny bit of stuff.', 'A tiny piece of matter, like an atom or molecule.'),
        },
        whoaFact: at('One drop of water has more tiny bits than you could ever count!', 'A single drop of water holds more than a billion trillion water molecules.'),
      },
    ],
    labPrompt: at('Tap each one. Is it a solid, a liquid, or a gas?', 'Discover each state, then order them from slowest particles to fastest.'),
    lab: {
      title: 'State Sorter',
      items: [
        { id: 'ice', emoji: '🧊', name: 'Ice Cube', fact: at('A solid! It keeps its shape.', 'Solid: particles are locked in place and wiggle.') },
        { id: 'water', emoji: '💧', name: 'Water', fact: at('A liquid! It flows.', 'Liquid: particles slide past each other.') },
        { id: 'steam', emoji: '♨️', name: 'Water Vapor', fact: at('A gas! It spreads out.', 'Gas: particles zoom around, far apart.') },
        { id: 'wiggle', emoji: '✨', name: 'Wiggling Particles', fact: at('Tiny bits never stop moving!', 'Particles move faster when they are warmer.') },
        { id: 'honey', emoji: '🍯', name: 'Honey', fact: at('A slow, sticky liquid!', 'Liquid: it flows slowly but still takes the jar’s shape.') },
        { id: 'balloon', emoji: '🎈', name: 'Air in a Balloon', fact: at('A gas fills it up!', 'Gas particles bump the inside and keep it puffed up.') },
      ],
      sort: {
        prompt: at('Go from the slowest wiggles to the fastest!', 'Order water’s three states from slowest particles to fastest.'),
        order: ['ice', 'water', 'steam'],
        firstLabel: 'Slowest',
        lastLabel: 'Fastest',
      },
    },
    facts: [
      {
        key: 'solid',
        emoji: '🧊',
        title: 'Solids',
        summary: at('A solid keeps its own shape.', 'A solid keeps its shape because its particles are held tightly in place.'),
        prompt: at('What keeps its own shape: a solid or a liquid?', 'Why does a solid keep its shape?'),
        little: ['A solid', 'A liquid', 'A puddle'],
        big: ['Its particles are held tightly in place', 'Its particles are far apart', 'It has no particles', 'Its particles never move at all'],
        hint: at('Like a block.', 'Think of particles packed together.'),
        explanation: at('Yes! A solid keeps its shape.', 'Right! They can wiggle, but they can’t slide past each other.'),
      },
      {
        key: 'liquid',
        emoji: '💧',
        title: 'Liquids',
        summary: at('A liquid flows and takes the shape of its cup.', 'A liquid flows and takes the shape of its container, because its particles slide past each other.'),
        prompt: at('What shape is water in a round bowl?', 'What do the particles in a liquid do?'),
        little: ['Round, like the bowl', 'Always square', 'It has a star shape'],
        big: ['Slide past each other', 'Stay locked in place', 'Zoom far apart', 'Disappear'],
        hint: at('It takes the shape of what it is in.', 'That is why a liquid can pour.'),
        explanation: at('Yes! A liquid takes the shape of its cup or bowl.', 'Correct! Sliding particles let a liquid flow.'),
      },
      {
        key: 'gas',
        emoji: '🎈',
        title: 'Gases',
        summary: at('A gas spreads out to fill all the space.', 'A gas spreads out to fill its whole container, because its particles zoom freely.'),
        prompt: at('What is inside a puffed-up balloon?', 'How much of a jar does a gas fill?'),
        little: ['A gas, like air', 'A rock', 'Milk'],
        big: ['All of it', 'Only the bottom', 'Only the middle', 'None of it'],
        hint: at('You blow it in!', 'Its particles zoom everywhere.'),
        explanation: at('Yes! Air is a gas.', 'Right! A gas spreads out to fill the whole container.'),
      },
      {
        key: 'wiggle',
        emoji: '✨',
        title: 'Moving Particles',
        summary: at('Tiny bits in everything wiggle faster when they are warm.', 'All matter is made of particles that are always moving, and heat makes them move faster.'),
        prompt: at('What do tiny bits do when they get warmer?', 'What happens to the particles in water when you heat it?'),
        little: ['Wiggle faster', 'Go to sleep', 'Turn into bugs'],
        big: ['They move faster', 'They stop moving', 'They get heavier', 'They change color'],
        hint: at('Warm means wiggly!', 'Heat is about motion.'),
        explanation: at('Yes! Warm means faster wiggles.', 'Correct! More heat means faster particles.'),
      },
    ],
  },

  /* 2. MELT, FREEZE, BOIL ---------------------------------------------------- */
  {
    id: 'mk-melt',
    title: 'Melting, Freezing & Boiling',
    subtitle: at('Ice, water, and bubbling pots!', 'The temperatures where water changes, and why ice floats'),
    emoji: '🫧',
    palette: 'rose',
    sticker: { title: 'Change Champion', description: 'Melted, froze, and boiled water!' },
    slides: [
      {
        title: at('Water Turns to Ice', 'The Magic Number: 0°C'),
        narration: at(
          'When water gets very cold, it freezes into ice. When ice gets warm, it melts back into water. You can do it again and again!',
          'Fresh water freezes at 0°C (32°F), and ice melts at that same temperature. It is still water either way, so you can melt and freeze it over and over.'
        ),
        tryItNow: at(
          'Put an ice cube in a warm spot and one in the fridge. Which melts first?',
          'Race two ice cubes: one on a metal pan, one on a wooden board. The metal moves heat into the ice faster. Guess first!'
        ),
      },
      {
        title: at('Why Ice Floats', 'Water’s Strange Trick'),
        narration: at(
          'Most things shrink when they freeze. Water gets bigger! That makes ice light for its size, so it floats.',
          'Water does something unusual: it takes up about 9% more space when it freezes. The same water in more space is less dense, so ice floats. About nine tenths of an iceberg hides underwater.'
        ),
        whoaFact: at('Ice floats on top of a lake, and fish can swim below!', 'Because ice floats, lakes freeze from the top down, and fish can live in the water below.'),
      },
      {
        title: at('Bubble, Bubble, Boil', 'What’s Inside a Boiling Bubble?'),
        narration: at(
          'When water gets super hot, it boils! The big bubbles aren’t air. They are water that turned into a gas! Only grown-ups should be near a boiling pot.',
          'At sea level, water boils at 100°C (212°F). The big bubbles aren’t air. They are water vapor: liquid water turning into gas inside the pot. Boiling water and steam cause bad burns, so leave the stove to a grown-up.'
        ),
        scienceWord: {
          term: 'Water vapor',
          pronunciation: 'WAH-ter VAY-per',
          meaning: at('Water that has turned into a gas.', 'Water in the form of an invisible gas.'),
        },
      },
      {
        title: at('Boiling on a Mountain', 'Boiling Up High'),
        narration: at(
          'High on a mountain, water boils before it gets so hot. So cooking noodles takes longer up there!',
          'Up high, the air presses down less, so water can boil at a lower temperature. On top of Mount Everest it boils at about 70°C (158°F). Cooler boiling water means food takes longer to cook.'
        ),
      },
    ],
    labPrompt: at('Tap each spot on the thermometer!', 'Discover each temperature, then order them from coldest to hottest.'),
    lab: {
      title: 'Temperature Ladder',
      items: [
        { id: 'freeze', emoji: '❄️', name: 'Water Freezes', fact: at('It turns into ice!', '0°C (32°F), the same place ice melts.') },
        { id: 'berg', emoji: '🐧', name: 'Iceberg', fact: at('Most of it hides underwater!', 'Ice is less dense than water, so it floats with most of it below.') },
        { id: 'boil', emoji: '🫧', name: 'Water Boils at the Beach', fact: at('Big bubbles of water gas!', '100°C (212°F) at sea level.') },
        { id: 'everest', emoji: '🏔️', name: 'Water Boils on Everest', fact: at('It boils when it is less hot!', 'About 70°C (158°F), because the air pushes less.') },
        { id: 'body', emoji: '🧒', name: 'Your Body', fact: at('Nice and warm inside!', 'About 37°C (98.6°F).') },
      ],
      sort: {
        prompt: at('Go from the coldest to the hottest!', 'Order these temperatures from coldest to hottest.'),
        order: ['freeze', 'body', 'everest', 'boil'],
        firstLabel: 'Coldest',
        lastLabel: 'Hottest',
      },
    },
    facts: [
      {
        key: 'freeze',
        emoji: '❄️',
        title: 'Freezing Point',
        summary: at('Very cold water freezes into ice, and warm ice melts into water.', 'Fresh water freezes, and ice melts, at 0°C (32°F).'),
        prompt: at('What does water turn into when it freezes?', 'At what temperature does fresh water freeze?'),
        little: ['Ice', 'Juice', 'Sand'],
        big: ['0°C (32°F)', '10°C (50°F)', '100°C (212°F)', '−50°C (−58°F)'],
        hint: at('It is cold and hard.', 'It is a very round number in Celsius.'),
        explanation: at('Yes! Frozen water is ice.', 'Right! 0°C is where water freezes and ice melts.'),
      },
      {
        key: 'float',
        emoji: '🐧',
        title: 'Why Ice Floats',
        summary: at('Water gets bigger when it freezes, so ice floats.', 'Water takes up about 9% more space when it freezes, so ice is less dense and floats.'),
        prompt: at('Does an ice cube float or sink in water?', 'Why does ice float on water?'),
        little: ['It floats', 'It sinks', 'It flies'],
        big: ['Water spreads out as it freezes, so ice is less dense', 'Ice is full of salt', 'Ice is warmer than water', 'Fish hold it up'],
        hint: at('Look at a cold drink.', 'What does water do when it freezes: shrink or grow?'),
        explanation: at('Yes! Ice floats on top.', 'Correct! The same water takes up more space as ice.'),
      },
      {
        key: 'bubbles',
        emoji: '🫧',
        title: 'Boiling Bubbles',
        summary: at('Boiling bubbles are water that turned into a gas.', 'The bubbles in boiling water are water vapor, not air.'),
        prompt: at('What are the big bubbles in boiling water made of?', 'You see big bubbles in a pot of boiling water. What is inside them?'),
        little: ['Water that turned into a gas', 'Soap', 'Candy'],
        big: ['Water vapor', 'Air', 'Nothing at all', 'Smoke'],
        hint: at('It is still water!', 'It isn’t air.'),
        explanation: at('Yes! Hot water turns into a gas.', 'Right! Liquid water is turning into gas.'),
      },
      {
        key: 'mountain',
        emoji: '🏔️',
        title: 'Boiling Up High',
        summary: at('On a high mountain, water boils when it is less hot.', 'Up high, less air pressure lets water boil at a lower temperature, about 70°C on Everest.'),
        prompt: at('Where does it take longer to cook noodles: at the beach or on a high mountain?', 'Why does water boil at a lower temperature on a mountain?'),
        little: ['On a high mountain', 'At the beach', 'Nowhere'],
        big: ['The air presses down less', 'The fire is colder', 'The water is thicker', 'It is closer to the Sun'],
        hint: at('The boiling water is less hot up there.', 'There is less air above you.'),
        explanation: at('Yes! The water isn’t as hot, so cooking takes longer.', 'Correct! Less air pressure lets bubbles form sooner.'),
      },
    ],
  },

  /* 3. MIXTURES -------------------------------------------------------------- */
  {
    id: 'mk-mix',
    title: 'Mixtures & Solutions',
    subtitle: at('Stir it! Does it disappear?', 'Trail mix, salty water, and why oil won’t mix in'),
    emoji: '🥣',
    palette: 'lime',
    sticker: { title: 'Mix Wizard', description: 'Stirred, dissolved, and un-mixed!' },
    slides: [
      {
        title: at('Mix It Up', 'What Is a Mixture?'),
        narration: at(
          'Trail mix has nuts, raisins, and pretzels. It is a mixture! You can pick the pieces apart again.',
          'A mixture is two or more things put together without changing what they are. You can still separate them: pick out the raisins, sift out the sand, or pull out iron bits with a magnet.'
        ),
      },
      {
        title: at('Where Did the Sugar Go?', 'Dissolving Makes a Solution'),
        narration: at(
          'Stir sugar into water. It seems to disappear! It is still there, in pieces too tiny to see. Taste tells you!',
          'Stir in sugar and it dissolves: it breaks into bits too small to see and spreads evenly through the water. That even mixture is called a solution. Stirring and warm water make sugar dissolve faster.'
        ),
        scienceWord: {
          term: 'Dissolve',
          pronunciation: 'dih-ZOLV',
          meaning: at('To break into bits too tiny to see in water.', 'To break apart and spread evenly through a liquid.'),
        },
        tryItNow: at(
          'With a grown-up, stir a spoon of sugar into a cup of water. Can you still see it?',
          'With a grown-up, drop a sugar cube into cool water and one into warm water. Time them!'
        ),
      },
      {
        title: at('Getting the Salt Back', 'Un-Mixing a Solution'),
        narration: at(
          'Leave salty water in the sun. The water floats away into the air, but the salt stays behind!',
          'You can’t pick salt out of salt water, but you can let the water evaporate. The water goes into the air as a gas, and the salt is left behind as crystals. People make sea salt this way.'
        ),
      },
      {
        title: at('Oil Says No', 'Oil and Water'),
        narration: at(
          'Oil and water don’t like to mix! The oil floats on top. Soap can help them mix. That is how it washes greasy dishes!',
          'Oil doesn’t dissolve in water, and it floats because it is less dense. Soap has one end that holds on to water and one that holds on to oil, so it lets water carry the grease away.'
        ),
        whoaFact: at('Shake salad dressing and it mixes. Wait, and it splits again!', 'Shaken oil and vinegar look mixed, but the tiny oil drops soon join up and float back to the top.'),
      },
    ],
    labPrompt: at('Tap each mix!', 'Discover each one: mixture, solution, or neither?'),
    lab: {
      title: 'Mix or Dissolve?',
      items: [
        { id: 'trail', emoji: '🥜', name: 'Trail Mix', fact: at('You can pick it apart!', 'A mixture: each piece stays what it was.') },
        { id: 'sugar', emoji: '🍋', name: 'Lemonade', fact: at('The sugar is hiding in there.', 'A solution: sugar is spread evenly through the water.') },
        { id: 'salt', emoji: '🧂', name: 'Drying Salt Water', fact: at('The water leaves, and the salt stays!', 'Evaporation leaves salt crystals behind.') },
        { id: 'oil', emoji: '🫒', name: 'Oil on Water', fact: at('It floats on top.', 'Oil doesn’t dissolve in water, and it is less dense.') },
        { id: 'sand', emoji: '🏖️', name: 'Sandy Water', fact: at('The sand sinks to the bottom.', 'A mixture: sand doesn’t dissolve, so it settles.') },
        { id: 'soap', emoji: '🧼', name: 'Soapy Dish Water', fact: at('Soap helps oil and water mix.', 'Soap holds on to both oil and water.') },
      ],
    },
    facts: [
      {
        key: 'mixture',
        emoji: '🥜',
        title: 'Mixtures',
        summary: at('You can pick a mixture apart, like trail mix.', 'A mixture is things put together without changing them, so they can be separated again.'),
        prompt: at('Trail mix has nuts and raisins. Can you take it apart again?', 'What is special about the parts of a mixture?'),
        little: ['Yes, it is a mixture', 'No, never', 'Only with glue'],
        big: ['They don’t change, so you can separate them', 'They turn into something new', 'They always dissolve', 'They must all be liquids'],
        hint: at('Pick out the raisins!', 'Think of picking raisins out of trail mix.'),
        explanation: at('Yes! You can pick out the pieces.', 'Right! Each part stays what it was.'),
      },
      {
        key: 'dissolve',
        emoji: '🍋',
        title: 'Dissolving',
        summary: at('Sugar breaks into tiny bits in water. It is still there!', 'When sugar dissolves, it breaks into bits too small to see and spreads evenly through the water.'),
        prompt: at('You stir sugar into water and can’t see it. Is it gone?', 'What do we call it when sugar breaks up and spreads evenly through water?'),
        little: ['No, it is in tiny bits', 'Yes, it is gone forever', 'It flew away'],
        big: ['Dissolving', 'Melting', 'Freezing', 'Burning'],
        hint: at('How would the water taste?', 'It isn’t melting: no heat needed!'),
        explanation: at('Yes! It is still there, too tiny to see.', 'Correct! It dissolved and made a solution.'),
      },
      {
        key: 'salt',
        emoji: '🧂',
        title: 'Un-Mixing Salt Water',
        summary: at('When salty water dries up, the salt stays behind.', 'When salt water evaporates, the water leaves as a gas and the salt stays behind.'),
        prompt: at('Salty water dries up in the sun. What is left?', 'How can you get the salt back out of salt water?'),
        little: ['Salt', 'Sugar', 'Nothing'],
        big: ['Let the water evaporate', 'Pick it out with tweezers', 'Use a magnet', 'Pour it through a spoon'],
        hint: at('The water goes, but something stays.', 'Turn the water into a gas.'),
        explanation: at('Yes! The salt stays behind.', 'Right! The water leaves, and salt crystals are left.'),
      },
      {
        key: 'oil',
        emoji: '🫒',
        title: 'Oil and Water',
        summary: at('Oil floats on water. Soap helps them mix.', 'Oil doesn’t dissolve in water and floats on top. Soap holds on to both, so it washes grease away.'),
        prompt: at('You pour oil into water. Where does the oil go?', 'Why does soap wash away greasy oil when water alone can’t?'),
        little: ['It floats on top', 'It sinks to the bottom', 'It disappears'],
        big: ['Soap holds on to both oil and water', 'Soap is heavier than oil', 'Soap turns oil into sugar', 'Soap makes the water colder'],
        hint: at('They don’t mix!', 'One end grabs water. What does the other end grab?'),
        explanation: at('Yes! Oil floats on top.', 'Correct! Soap links the oil to the water, so it rinses away.'),
      },
    ],
  },

  /* 4. FIZZ ------------------------------------------------------------------ */
  {
    id: 'mk-fizz',
    title: 'Safe Fizzing Reactions',
    subtitle: at('Make a kitchen volcano!', 'Baking soda, vinegar, and how to spot a chemical change'),
    emoji: '🌋',
    palette: 'fuchsia',
    sticker: { title: 'Fizz Whiz', description: 'Set off a safe kitchen volcano!' },
    slides: [
      {
        title: at('Fizz!', 'The Baking Soda Volcano'),
        narration: at(
          'Mix baking soda and vinegar. FIZZ! The bubbles are full of a gas called carbon dioxide.',
          'Vinegar is an acid and baking soda is a base. Mix them and they react, making carbon dioxide gas. The gas makes thousands of bubbles, and up comes the foam!'
        ),
        scienceWord: {
          term: 'Carbon dioxide',
          pronunciation: 'KAR-bun dy-OK-side',
          meaning: at('The gas in fizzy bubbles. You breathe it out too!', 'A gas made in many reactions. It is also in soda bubbles and in the air you breathe out.'),
        },
        tryItNow: at(
          'With a grown-up, put a spoon of baking soda in a cup in the sink. Pour in a little vinegar!',
          'With a grown-up, do it in the sink: one spoon of baking soda, then a splash of vinegar. When the fizz stops, add more vinegar. Does it fizz again?'
        ),
      },
      {
        title: at('Something New!', 'How to Spot a Chemical Change'),
        narration: at(
          'In a chemical change, you get something brand new. Bubbles, a new color, heat, or light can be clues!',
          'In a chemical reaction, the particles rearrange into new substances. Clues include gas bubbles, a new color, a change in temperature, and light. Melting ice isn’t one: it is still water.'
        ),
        scienceWord: {
          term: 'Chemical reaction',
          pronunciation: 'KEM-ih-kul ree-AK-shun',
          meaning: at('When things mix and make something brand new.', 'A change that makes new substances.'),
        },
      },
      {
        title: at('Color-Changing Cabbage', 'Acids and Bases'),
        narration: at(
          'Purple cabbage juice changes color! Lemon juice turns it pink. Baking soda turns it blue.',
          'Red cabbage juice is an indicator: it changes color to show acids and bases. Acids, like lemon juice and vinegar, turn it pink or red. Bases, like baking soda, turn it blue or green.'
        ),
        whoaFact: at('Lemons taste sour because of acid!', 'The sour taste of lemons and vinegar comes from acids.'),
      },
      {
        title: at('Kitchen Scientist Rules', 'Stay Safe'),
        narration: at(
          'Real scientists stay safe! Ask a grown-up first. Only mix food things. Never, ever mix cleaning stuff!',
          'Safe scientists ask first and mix only foods they know. Never mix cleaning products: bleach mixed with vinegar or ammonia makes a poisonous gas. Never fizz things in a closed bottle either, because the gas can burst it.'
        ),
      },
    ],
    labPrompt: at('Tap each one. Did something new get made?', 'Discover which of these are chemical changes.'),
    lab: {
      title: 'Change Detective',
      items: [
        { id: 'volcano', emoji: '🌋', name: 'Baking Soda Volcano', fact: at('Fizz! It makes a new gas.', 'Chemical change: carbon dioxide is made.') },
        { id: 'toast', emoji: '🍞', name: 'Bread to Toast', fact: at('It turns brown and tastes new!', 'Chemical change: heat makes new brown, tasty substances.') },
        { id: 'cabbage', emoji: '🥬', name: 'Cabbage Juice', fact: at('It turns pink or blue!', 'Its color shows whether something is an acid or a base.') },
        { id: 'stop', emoji: '🛑', name: 'Cleaning Bottles', fact: at('Never touch or mix these!', 'Mixing cleaners can make poisonous gas.') },
        { id: 'icecube', emoji: '🧊', name: 'Melting Ice', fact: at('It is still water.', 'Not a chemical change: ice and water are the same stuff.') },
        { id: 'rust', emoji: '🔩', name: 'Rusty Nail', fact: at('Iron turned orange and flaky!', 'Chemical change: iron joined with oxygen to make rust.') },
      ],
    },
    facts: [
      {
        key: 'fizz',
        emoji: '🌋',
        title: 'Fizzing Gas',
        summary: at('Baking soda and vinegar make a gas called carbon dioxide.', 'Baking soda and vinegar react to make carbon dioxide gas, which makes the bubbles.'),
        prompt: at('What two kitchen things make a fizzy volcano?', 'Which gas do baking soda and vinegar make?'),
        little: ['Baking soda and vinegar', 'Milk and cereal', 'Bread and butter'],
        big: ['Carbon dioxide', 'Oxygen', 'Helium', 'Water vapor'],
        hint: at('One is a white powder, and one smells sour.', 'You breathe it out.'),
        explanation: at('Yes! Fizz, fizz, fizz!', 'Right! Carbon dioxide fills the bubbles.'),
      },
      {
        key: 'newstuff',
        emoji: '🍞',
        title: 'Chemical Change',
        summary: at('A chemical change makes something brand new.', 'A chemical reaction makes new substances. Gas, color, heat, and light are clues.'),
        prompt: at('Bread turns into brown toast. Is that something new, or the same?', 'What always happens in a chemical reaction?'),
        little: ['Something new', 'Just the same', 'It is still dough'],
        big: ['New substances are made', 'Something melts', 'Something gets wet', 'Something explodes'],
        hint: at('It looks and tastes different.', 'Melting isn’t one.'),
        explanation: at('Yes! Toasting makes something new.', 'Correct! You end up with something you didn’t start with.'),
      },
      {
        key: 'acid',
        emoji: '🥬',
        title: 'Acids and Bases',
        summary: at('Lemon juice turns cabbage juice pink, and baking soda turns it blue.', 'Red cabbage juice turns pink or red in acids and blue or green in bases.'),
        prompt: at('What makes purple cabbage juice turn pink?', 'You add something to cabbage juice and it turns blue. What did you add?'),
        little: ['Lemon juice', 'Baking soda', 'Water'],
        big: ['A base, like baking soda', 'An acid, like lemon juice', 'Plain water', 'More cabbage'],
        hint: at('It tastes sour.', 'Acids turn it pink or red.'),
        explanation: at('Yes! Sour lemon turns it pink.', 'Right! Bases turn it blue or green.'),
      },
      {
        key: 'safe',
        emoji: '🛑',
        title: 'Chemistry Safety',
        summary: at('Never mix cleaning stuff. Ask a grown-up first.', 'Never mix cleaning products, because some combinations make poisonous gas.'),
        prompt: at('What should you never mix?', 'Why must you never mix cleaning products?'),
        little: ['Cleaning stuff', 'Milk and cereal', 'Blocks and cars'],
        big: ['They can make a poisonous gas', 'They get too clean', 'They lose their smell', 'They turn into ice'],
        hint: at('It is under the sink. Hands off!', 'Think of bleach and vinegar together.'),
        explanation: at('Yes! Leave cleaning stuff alone.', 'Correct! Bleach with vinegar or ammonia makes poisonous gas.'),
      },
    ],
  },
];

export const MATTER_SEGMENT: Segment = {
  id: SEG,
  order: 13,
  title: 'States of Matter & Kitchen Chemistry',
  tagline: 'Melt, freeze, fizz baking soda volcanoes, and mix solutions!',
  emoji: '🧪',
  accentHex: '#14B8A6',
  gradientClass: 'from-teal-500 via-emerald-500 to-cyan-500',
  status: 'live',
  lessons: MATTER_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
