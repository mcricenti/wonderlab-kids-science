import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'animals-habitats';

export const ANIMAL_LESSONS: LessonSpec[] = [
  /* 1. CAMOUFLAGE ------------------------------------------------------------ */
  {
    id: 'ah-camo',
    title: 'Masters of Camouflage',
    subtitle: at('Can you find the hiding animal?', 'Blending in, changing coats, copycats, and warning colors'),
    emoji: '🦎',
    palette: 'green',
    sticker: { title: 'Hide-and-Seek Hero', description: 'Spotted the best hiders in nature!' },
    slides: [
      {
        title: at('Now You See Me...', 'Blending In'),
        narration: at(
          'Some animals look just like the place they live. That is camouflage! It helps them hide.',
          'Camouflage helps an animal blend in with its surroundings. A brown moth disappears on brown bark. Hiding helps prey stay safe, and it helps hunters sneak up too.'
        ),
        scienceWord: {
          term: 'Camouflage',
          pronunciation: 'KAM-uh-flahzh',
          meaning: at('Looking like the things around you so you can hide.', 'Colors or shapes that help an animal blend in.'),
        },
        tryItNow: at(
          'Hide a green toy in the grass and a red one next to it. Which one can your family find first?',
          'Cut paper moths and color them to match spots in your room. Give your family one minute to find them all.'
        ),
      },
      {
        title: at('A Coat for Every Season', 'The Arctic Fox Changes Coats'),
        narration: at(
          'The arctic fox is white in winter to match the snow. In summer it turns brown to match the rocks. New fur grows in slowly, over weeks!',
          'An arctic fox grows a thick white coat for the snowy winter and a brown one for summer. New fur takes weeks to grow in, so the fox changes with the seasons, not in a flash.'
        ),
      },
      {
        title: at('Is That a Leaf?', 'Copycat Animals'),
        narration: at(
          'A walking leaf is a bug that looks just like a leaf! It even sways like it is blowing in the wind.',
          'Mimics look like something else. A walking leaf insect has edges like a chewed leaf, and it sways as it walks, as if in a breeze. A stick insect looks like a twig.'
        ),
        scienceWord: {
          term: 'Mimic',
          pronunciation: 'MIM-ik',
          meaning: at('A copycat!', 'An animal that looks or acts like something else.'),
        },
      },
      {
        title: at('Look at Me! I’m Yucky!', 'Warning Colors'),
        narration: at(
          'Some animals don’t hide at all. Bright orange monarch butterflies are telling birds: don’t eat me, I taste bad!',
          'Bright colors can be a warning. Monarchs eat milkweed as caterpillars and store its poison. A bird that eats one gets sick and learns to leave bright orange butterflies alone.'
        ),
        whoaFact: at(
          'A harmless king snake copies the stripes of a dangerous coral snake!',
          'The harmless scarlet king snake wears bands like the dangerous coral snake’s. Bluffing works! (Never get close to a striped snake to check.)'
        ),
      },
    ],
    labPrompt: at('Tap to find each hider!', 'Discover how each animal hides, copies, or warns.'),
    lab: {
      title: 'Hide, Copy, or Warn?',
      items: [
        { id: 'moth', emoji: '🪵', name: 'Moth on Bark', fact: at('It looks just like the tree!', 'Hide: its colors match the bark.') },
        { id: 'fox', emoji: '🦊', name: 'Arctic Fox', fact: at('White in winter, brown in summer.', 'Hide: it changes its coat with the seasons.') },
        { id: 'leaf', emoji: '🍃', name: 'Walking Leaf', fact: at('A bug that looks like a leaf!', 'Copy: it even sways like a leaf in the wind.') },
        { id: 'monarch', emoji: '🦋', name: 'Monarch Butterfly', fact: at('Orange means yucky!', 'Warn: it stores poison from milkweed.') },
        { id: 'tiger', emoji: '🐅', name: 'Tiger', fact: at('Its stripes hide it in tall grass.', 'Hide: stripes break up its shape as it sneaks up.') },
        { id: 'snake', emoji: '🐍', name: 'King Snake', fact: at('It copies a dangerous snake!', 'Copy: it is harmless, but it looks like a coral snake.') },
      ],
    },
    facts: [
      {
        key: 'blend',
        emoji: '🪵',
        title: 'Camouflage',
        summary: at('Camouflage helps animals hide by matching.', 'Camouflage is colors or shapes that help an animal blend in with its surroundings.'),
        prompt: at('What do we call it when an animal matches the place it lives?', 'How does camouflage help both hunters and prey?'),
        little: ['Camouflage', 'A costume party', 'Painting'],
        big: ['Both are harder to see', 'Both run faster', 'Both get stronger', 'Both stay warmer'],
        hint: at('KAM-uh-flahzh!', 'One hides to stay safe. The other hides to sneak up.'),
        explanation: at('Yes! Camouflage helps animals hide.', 'Right! Blending in helps you hide or sneak up.'),
      },
      {
        key: 'fox',
        emoji: '🦊',
        title: 'Arctic Fox',
        summary: at('The arctic fox is white in winter and brown in summer.', 'The arctic fox grows a white coat for winter and a brown one for summer.'),
        prompt: at('What color is an arctic fox in the snowy winter?', 'Why does an arctic fox’s coat change from brown to white?'),
        little: ['White', 'Green', 'Purple'],
        big: ['To match the winter snow', 'Because it gets old', 'Because it is scared', 'To warn other foxes'],
        hint: at('It matches the snow.', 'Think about what the ground looks like.'),
        explanation: at('Yes! White like the snow.', 'Correct! White hides it in snow, and brown hides it in summer.'),
      },
      {
        key: 'mimic',
        emoji: '🍃',
        title: 'Copycats',
        summary: at('A walking leaf is a bug that looks like a leaf.', 'Mimics look or act like something else, as a walking leaf insect looks like a leaf.'),
        prompt: at('What does a walking leaf bug look like?', 'What do we call an animal that looks like something else, such as a leaf or a stick?'),
        little: ['A leaf', 'A cloud', 'A shoe'],
        big: ['A mimic', 'A mammal', 'A magnet', 'A decomposer'],
        hint: at('It is in its name!', 'It starts with M and means copycat.'),
        explanation: at('Yes! It looks just like a leaf.', 'Right! Mimics are nature’s copycats.'),
      },
      {
        key: 'warn',
        emoji: '🦋',
        title: 'Warning Colors',
        summary: at('Bright colors can say: don’t eat me!', 'Bright colors can warn hunters that an animal is poisonous or tastes bad.'),
        prompt: at('What is a bright orange monarch telling birds?', 'Why would an animal want to be bright and easy to see?'),
        little: ['Don’t eat me!', 'Come and play!', 'Happy birthday!'],
        big: ['To warn hunters that it is poisonous', 'To stay cool', 'To hide in the snow', 'To see better at night'],
        hint: at('It tastes yucky.', 'It isn’t hiding. It is sending a message.'),
        explanation: at('Yes! It tastes bad to birds.', 'Correct! Bright colors can mean danger.'),
      },
    ],
  },

  /* 2. FOOD WEBS ------------------------------------------------------------- */
  {
    id: 'ah-foodweb',
    title: 'Food Chains & Food Webs',
    subtitle: at('Who eats who?', 'Sunlight on the menu, hunters, cleanup crews, and sea otters'),
    emoji: '🕸️',
    palette: 'teal',
    sticker: { title: 'Web Weaver', description: 'Linked up a whole food web!' },
    slides: [
      {
        title: at('It Starts with Plants', 'Producers Come First'),
        narration: at(
          'Grass makes food from sunshine. A rabbit eats the grass. A fox eats the rabbit. That is a food chain!',
          'Almost every food chain starts with plants or algae. They are called producers because they make their own food from sunlight. Everything after them has to eat something.'
        ),
        scienceWord: {
          term: 'Producer',
          pronunciation: 'pruh-DOO-ser',
          meaning: at('A plant that makes its own food.', 'A living thing that makes its own food, like a plant or algae.'),
        },
      },
      {
        title: at('Eat and Be Eaten', 'Energy Gets Used Up'),
        narration: at(
          'It takes lots of grass to feed a rabbit, and lots of rabbits to feed a fox. That is why there are more rabbits than foxes!',
          'At each step, only about 10% of the energy is passed along. The rest is used for living or lost as heat. So a place needs lots of plants, fewer plant-eaters, and only a few top hunters.'
        ),
      },
      {
        title: at('The Cleanup Crew', 'Decomposers'),
        narration: at(
          'What happens to old leaves? Mushrooms and tiny microbes break them down into the soil. Then new plants can grow!',
          'Decomposers, like fungi and bacteria, break down dead plants, dead animals, and waste. They put nutrients back in the soil for plants to use again. Without them, dead stuff would pile up!'
        ),
        scienceWord: {
          term: 'Decomposer',
          pronunciation: 'dee-kum-POH-zer',
          meaning: at('A living thing that breaks down dead stuff.', 'A living thing that breaks down dead things and waste.'),
        },
        tryItNow: at(
          'With a grown-up, look under old leaves outside. Is anything getting crumbly? Look, but don’t touch mushrooms!',
          'With a grown-up, bury a leaf and a plastic lid in a pot of damp soil. Dig them up in a month. Which one is breaking down? Never touch or eat wild mushrooms.'
        ),
      },
      {
        title: at('Sea Otters Save the Forest', 'One Animal Can Change Everything'),
        narration: at(
          'Sea otters eat spiky sea urchins. Urchins eat kelp, the giant seaweed. More otters means more kelp, and more homes for fish!',
          'Food chains link up into webs, so one change spreads. Sea otters eat urchins, and urchins eat kelp. Where otters disappear, urchins can mow down a whole kelp forest, and the fish that live in it lose their home.'
        ),
        whoaFact: at('Kelp forests grow under the sea!', 'Kelp is a giant seaweed. It can grow into tall underwater forests full of fish.'),
      },
    ],
    labPrompt: at('Tap each part of the web!', 'Discover each part, then build a food chain in order.'),
    lab: {
      title: 'Build a Food Chain',
      items: [
        { id: 'grass', emoji: '🌿', name: 'Grass', fact: at('It makes its own food from sunshine.', 'Producer: it uses sunlight to make food.') },
        { id: 'rabbit', emoji: '🐇', name: 'Rabbit', fact: at('It eats grass, and lots of it!', 'Plant-eater: it gets only part of the grass’s energy.') },
        { id: 'mushroom', emoji: '🍄', name: 'Mushroom', fact: at('Part of the cleanup crew!', 'Decomposer: it breaks down dead things.') },
        { id: 'otter', emoji: '🦦', name: 'Sea Otter', fact: at('It eats urchins and saves the kelp.', 'By eating urchins, it protects the kelp forest.') },
        { id: 'fox', emoji: '🦊', name: 'Fox', fact: at('It hunts rabbits.', 'Hunter: it gets energy from animals that ate plants.') },
        { id: 'kelp', emoji: '🪸', name: 'Kelp Forest', fact: at('A home for lots of fish.', 'Giant seaweed that urchins love to eat.') },
      ],
      sort: {
        prompt: at('Who comes first in the food chain?', 'Put the food chain in order, starting with the producer.'),
        order: ['grass', 'rabbit', 'fox'],
        firstLabel: 'Starts here',
        lastLabel: 'Top hunter',
      },
    },
    facts: [
      {
        key: 'producer',
        emoji: '🌿',
        title: 'Producers',
        summary: at('Food chains start with plants.', 'Food chains start with producers, like plants and algae, that make their own food from sunlight.'),
        prompt: at('What comes first in a food chain: grass, a rabbit, or a fox?', 'What do we call living things that make their own food from sunlight?'),
        little: ['Grass', 'A rabbit', 'A fox'],
        big: ['Producers', 'Hunters', 'Decomposers', 'Consumers'],
        hint: at('It is green and grows.', 'They make, or produce, food.'),
        explanation: at('Yes! Plants come first.', 'Right! Producers feed everything else.'),
      },
      {
        key: 'energy',
        emoji: '🐇',
        title: 'Energy Runs Low',
        summary: at('There are more rabbits than foxes, because foxes need lots of food.', 'Only about 10% of the energy passes to the next step, so there are few top hunters.'),
        prompt: at('Are there more rabbits or more foxes?', 'About how much of the energy passes from one step of a food chain to the next?'),
        little: ['More rabbits', 'More foxes', 'The same'],
        big: ['About 10%', 'About 100%', 'About 90%', 'None of it'],
        hint: at('One fox eats lots of rabbits.', 'Most of it gets used up along the way.'),
        explanation: at('Yes! It takes lots of rabbits to feed a fox.', 'Correct! The rest is used for living or lost as heat.'),
      },
      {
        key: 'decomposer',
        emoji: '🍄',
        title: 'Decomposers',
        summary: at('Mushrooms and microbes break down dead things.', 'Decomposers like fungi and bacteria break down dead things and feed the soil.'),
        prompt: at('What helps turn old leaves into soil?', 'What would happen without decomposers?'),
        little: ['Mushrooms and tiny microbes', 'Foxes', 'Airplanes'],
        big: ['Dead things would pile up', 'Plants would grow faster', 'Animals would live forever', 'The Sun would go out'],
        hint: at('They are the cleanup crew.', 'Think about their job.'),
        explanation: at('Yes! They break old leaves down.', 'Right! And plants would run out of nutrients.'),
      },
      {
        key: 'otter',
        emoji: '🦦',
        title: 'Otters and Kelp',
        summary: at('Sea otters eat urchins, and that saves the kelp.', 'Sea otters eat urchins. Without otters, too many urchins can eat a whole kelp forest.'),
        prompt: at('What do sea otters eat that helps the kelp grow?', 'The otters disappear from a kelp forest. What is likely to happen?'),
        little: ['Spiky urchins', 'Popcorn', 'Kelp'],
        big: ['Urchins multiply and eat the kelp', 'The kelp grows faster', 'The urchins leave', 'Nothing changes'],
        hint: at('They are round and spiky.', 'Who keeps the urchins in check?'),
        explanation: at('Yes! Fewer urchins means more kelp.', 'Correct! One missing animal can change the whole web.'),
      },
    ],
  },

  /* 3. HIBERNATION ----------------------------------------------------------- */
  {
    id: 'ah-winter',
    title: 'Hibernation & Long Winter Sleeps',
    subtitle: at('Shhh! Animals are sleeping!', 'Slow hearts, drowsy bears, and a frog that freezes'),
    emoji: '🐻',
    palette: 'indigo',
    sticker: { title: 'Winter Napper', description: 'Tucked animals in for the winter!' },
    slides: [
      {
        title: at('A Very Slow Heart', 'What Hibernation Really Is'),
        narration: at(
          'A groundhog sleeps all winter in its burrow. Its heart goes thump... ... ... thump. Super slow! It gets very cold, too.',
          'Hibernation is much more than sleep. A groundhog’s heart slows from about 80 beats a minute to about 5, and its body cools from about 37°C to as low as 3°C. That saves energy when there is little food.'
        ),
        scienceWord: {
          term: 'Hibernate',
          pronunciation: 'HY-ber-nayt',
          meaning: at('To rest all winter with a very slow heart.', 'To spend winter with a slowed-down body to save energy.'),
        },
        tryItNow: at(
          'Clap once and wait 12 slow seconds before you clap again. That is how slow a groundhog’s winter heart is!',
          'Count your own heartbeats for a minute while you rest. A hibernating groundhog’s heart beats only about 5 times!'
        ),
      },
      {
        title: at('Fatten Up in Fall', 'Packing On Fat'),
        narration: at(
          'Before winter, animals eat and eat and eat! They get nice and fat. The fat is their food while they sleep.',
          'In summer and fall, many hibernators eat as much as they can. The fat is their winter fuel. Smaller animals, like chipmunks, also stash food and wake up now and then for a snack.'
        ),
      },
      {
        title: at('Bears Are Different', 'The Bear’s Winter Nap'),
        narration: at(
          'Bears sleep in a den for months. They don’t eat, drink, or even go potty! But they stay quite warm.',
          'Bears can go months without eating, drinking, or going to the bathroom. Their hearts slow to about 8 to 10 beats a minute, but their bodies stay warm, above 31°C. That is why some scientists don’t call them true hibernators.'
        ),
      },
      {
        title: at('The Frozen Frog', 'A Frogsicle That Comes Back'),
        narration: at(
          'The wood frog freezes in winter. Its heart stops! In spring it thaws out and hops away.',
          'A wood frog lets ice form in its body, and its heart and breathing stop for the winter. Sugar in its cells keeps them from being damaged. In spring it thaws from the inside out, and its heart starts again. Scientists still aren’t sure how!'
        ),
        whoaFact: at(
          'An arctic ground squirrel gets colder than ice!',
          'An Arctic ground squirrel’s body can drop to about −3°C (27°F), below freezing, while it hibernates.'
        ),
      },
    ],
    labPrompt: at('Tap each winter sleeper!', 'Discover each sleeper, then order them from warmest body to coldest.'),
    lab: {
      title: 'Winter Sleepers',
      items: [
        { id: 'groundhog', emoji: '🦫', name: 'Groundhog', fact: at('Its heart beats only 5 times a minute!', 'Its body cools to as low as about 3°C.') },
        { id: 'chipmunk', emoji: '🐿️', name: 'Chipmunk', fact: at('It wakes up for snacks.', 'It stores food and wakes now and then to eat.') },
        { id: 'bear', emoji: '🐻', name: 'Bear', fact: at('It naps for months and stays warm.', 'Its body stays above about 31°C.') },
        { id: 'frog', emoji: '🐸', name: 'Wood Frog', fact: at('It freezes and thaws!', 'Its heart stops for the winter and restarts in spring.') },
        { id: 'squirrel', emoji: '❄️', name: 'Arctic Ground Squirrel', fact: at('Colder than ice!', 'Its body can drop to about −3°C.') },
      ],
      sort: {
        prompt: at('Go from the warmest sleeper to the coldest!', 'Order these hibernating bodies from warmest to coldest.'),
        order: ['bear', 'groundhog', 'squirrel'],
        firstLabel: 'Warmest',
        lastLabel: 'Coldest',
      },
    },
    facts: [
      {
        key: 'heart',
        emoji: '🦫',
        title: 'Slow Hearts',
        summary: at('A hibernating groundhog’s heart beats very slowly.', 'In hibernation, a groundhog’s heart slows from about 80 beats a minute to about 5.'),
        prompt: at('What happens to a groundhog’s heart in winter?', 'A groundhog’s heart beats 80 times a minute in summer. About how many times a minute in hibernation?'),
        little: ['It beats very slowly', 'It beats super fast', 'It sings'],
        big: ['5', '50', '80', '200'],
        hint: at('Thump... ... ... thump.', 'It is fewer than 10.'),
        explanation: at('Yes! Slow, slow, slow.', 'Right! A slow heart saves energy.'),
      },
      {
        key: 'fat',
        emoji: '🥜',
        title: 'Winter Fuel',
        summary: at('Animals eat a lot in fall and live on their fat all winter.', 'Hibernators eat a lot in fall and burn the stored fat through the winter.'),
        prompt: at('What do animals do before their long winter sleep?', 'What does a hibernating bear use for energy all winter?'),
        little: ['Eat and eat', 'Go swimming', 'Paint'],
        big: ['Its stored fat', 'Snow it eats', 'Sunlight', 'Food it hunts at night'],
        hint: at('Yum, yum, yum!', 'It packed it on in the fall.'),
        explanation: at('Yes! They get nice and fat.', 'Correct! Fat is the winter fuel.'),
      },
      {
        key: 'bear',
        emoji: '🐻',
        title: 'Bear Naps',
        summary: at('Bears sleep for months but stay warm.', 'Bears go months without eating or drinking, but their bodies stay fairly warm.'),
        prompt: at('What do bears eat while they sleep in the den?', 'How is a bear’s winter sleep different from a groundhog’s?'),
        little: ['Nothing at all', 'Pancakes', 'Fish'],
        big: ['Its body stays much warmer', 'It freezes solid', 'Its heart beats faster', 'It eats every day'],
        hint: at('Their tummies wait until spring.', 'Think about body temperature.'),
        explanation: at('Yes! Nothing, for months.', 'Right! A bear stays above about 31°C, and a groundhog can drop to about 3°C.'),
      },
      {
        key: 'frog',
        emoji: '🐸',
        title: 'Frozen Wood Frog',
        summary: at('The wood frog freezes in winter and thaws in spring.', 'A wood frog freezes, its heart stops, and it thaws back to life in spring.'),
        prompt: at('Which animal freezes in winter and hops away in spring?', 'What protects a wood frog’s cells while it is frozen?'),
        little: ['The wood frog', 'The dog', 'The elephant'],
        big: ['Lots of sugar', 'Thick fur', 'A shell', 'Hot blood'],
        hint: at('Ribbit!', 'It is something sweet.'),
        explanation: at('Yes! What a cool frog.', 'Correct! Sugar keeps ice from forming inside its cells.'),
      },
    ],
  },

  /* 4. WARM & COLD BLOODED --------------------------------------------------- */
  {
    id: 'ah-warm',
    title: 'Warm-Blooded vs. Cold-Blooded',
    subtitle: at('Who needs a sunny nap to warm up?', 'Built-in heaters, sunbathing lizards, and who eats more'),
    emoji: '🌡️',
    palette: 'red',
    sticker: { title: 'Temperature Tamer', description: 'Warmed a lizard and cooled a mouse!' },
    slides: [
      {
        title: at('Your Built-In Heater', 'Warm-Blooded Animals'),
        narration: at(
          'You make your own heat! So do dogs, whales, and birds. Even in the snow, your insides stay warm.',
          'Mammals and birds are warm-blooded. They burn food to make their own heat, so their body temperature stays about the same in snow or sunshine. Yours stays around 37°C (98.6°F).'
        ),
        scienceWord: {
          term: 'Endotherm',
          pronunciation: 'EN-doh-thurm',
          meaning: at('An animal that makes its own heat.', 'A warm-blooded animal: one that makes its own body heat.'),
        },
      },
      {
        title: at('Sunbathing Lizards', 'Cold-Blooded Animals'),
        narration: at(
          'A lizard can’t make its own heat like you do. On a cool morning, it lies on a sunny rock to warm up!',
          'Reptiles, amphibians, insects, and most fish are cold-blooded. Their temperature goes up and down with their surroundings. A chilly lizard is slow, so it basks in the sun until it is warm enough to hunt.'
        ),
        scienceWord: {
          term: 'Ectotherm',
          pronunciation: 'EK-toh-thurm',
          meaning: at('An animal that gets its heat from outside.', 'A cold-blooded animal: one that gets its heat from its surroundings.'),
        },
      },
      {
        title: at('Who’s Hungry?', 'Heat Costs Food'),
        narration: at(
          'Making heat takes lots of food! A tiny hummingbird eats all day. Some snakes can wait months between meals.',
          'Making heat burns a lot of food. A hummingbird has to refuel every 10 to 15 minutes in the daytime. A snake doesn’t heat itself, so it needs far less. Some snakes can go a whole year without eating!'
        ),
      },
      {
        title: at('Cold Blood Isn’t Always Cold', 'A Tricky Name'),
        narration: at(
          'A lizard in the hot sun has warm blood! “Cold-blooded” just means it can’t make its own heat.',
          'The name is tricky. A lizard in the hot desert can have blood as warm as yours! And a few animals break the rules: tuna and some sharks can warm parts of their bodies.'
        ),
        tryItNow: at(
          'Touch a metal spoon in the shade and one in the sun. A lizard is like the spoon! Your hand stays warm either way.',
          'Leave one spoon in the shade and one in the sun, then feel both. Like a lizard, a spoon takes on the temperature around it. You don’t.'
        ),
      },
    ],
    labPrompt: at('Tap each animal. Does it make its own heat?', 'Discover each animal: built-in heater or not?'),
    lab: {
      title: 'Heater or Not?',
      items: [
        { id: 'dog', emoji: '🐶', name: 'Dog', fact: at('It makes its own heat!', 'Warm-blooded: a mammal.') },
        { id: 'lizard', emoji: '🦎', name: 'Lizard', fact: at('It warms up in the sun.', 'Cold-blooded: a reptile.') },
        { id: 'hummingbird', emoji: '🐦', name: 'Hummingbird', fact: at('It eats all day to stay warm!', 'Warm-blooded: it refuels every 10 to 15 minutes.') },
        { id: 'snake', emoji: '🐍', name: 'Snake', fact: at('It can wait a long time to eat.', 'Cold-blooded: some can go a year without food.') },
        { id: 'whale', emoji: '🐋', name: 'Whale', fact: at('Warm inside, even in icy water!', 'Warm-blooded: thick fat keeps its heat in.') },
        { id: 'frog', emoji: '🐸', name: 'Frog', fact: at('It is as cool as its pond.', 'Cold-blooded: an amphibian.') },
      ],
    },
    facts: [
      {
        key: 'warm',
        emoji: '🐶',
        title: 'Warm-Blooded',
        summary: at('Mammals and birds make their own heat.', 'Warm-blooded animals, mammals and birds, make their own body heat.'),
        prompt: at('Do you make your own heat, or do you need a sunny rock?', 'Which two groups of animals are warm-blooded?'),
        little: ['I make my own heat', 'I need a sunny rock', 'I need a battery'],
        big: ['Mammals and birds', 'Reptiles and fish', 'Insects and frogs', 'Snakes and lizards'],
        hint: at('You stay warm inside, even in the snow.', 'You are in one group. The other has feathers.'),
        explanation: at('Yes! You have a built-in heater.', 'Right! Mammals and birds make their own heat.'),
      },
      {
        key: 'cold',
        emoji: '🦎',
        title: 'Cold-Blooded',
        summary: at('A lizard warms up in the sun.', 'Cold-blooded animals, like reptiles, get their heat from their surroundings.'),
        prompt: at('How does a lizard warm up?', 'Why does a lizard lie on a sunny rock in the morning?'),
        little: ['It lies in the sun', 'It puts on a coat', 'It drinks cocoa'],
        big: ['It needs outside heat to warm its body', 'It is hiding from the shade', 'It is trying to get a tan', 'It is too hot to move'],
        hint: at('It finds a warm rock.', 'It can’t make its own heat.'),
        explanation: at('Yes! Sunbathing warms it up.', 'Correct! Once it is warm, it can move fast.'),
      },
      {
        key: 'food',
        emoji: '🐦',
        title: 'Heat Costs Food',
        summary: at('Animals that make heat need more food.', 'Making heat burns food, so warm-blooded animals need to eat much more often.'),
        prompt: at('Who needs to eat more often: a hummingbird or a snake?', 'Why can a snake go so much longer without food than a mouse?'),
        little: ['A hummingbird', 'A snake', 'Nobody eats'],
        big: ['It doesn’t burn food to stay warm', 'It has a bigger mouth', 'It eats plants', 'It sleeps in the snow'],
        hint: at('Which one makes its own heat?', 'Heat costs food.'),
        explanation: at('Yes! It needs lots of food to stay warm.', 'Right! A mouse has to feed its built-in heater.'),
      },
      {
        key: 'tricky',
        emoji: '☀️',
        title: 'A Tricky Name',
        summary: at('A cold-blooded lizard can be warm in the sun.', '“Cold-blooded” animals aren’t always cold. In hot places their blood can be as warm as yours.'),
        prompt: at('A lizard sits in the hot sun. Is its body warm or cold?', 'Is a cold-blooded animal’s blood always cold?'),
        little: ['Warm', 'Cold', 'Frozen'],
        big: ['No, it can be warm in a hot place', 'Yes, it is always cold', 'Yes, it is as cold as ice', 'No, it is always hot'],
        hint: at('The sun is heating it up.', 'Its temperature follows its surroundings.'),
        explanation: at('Yes! The sun warms it all the way through.', 'Correct! It just can’t make its own heat the way you do.'),
      },
    ],
  },

  /* 5. METAMORPHOSIS --------------------------------------------------------- */
  {
    id: 'ah-morph',
    title: 'Insect Metamorphosis',
    subtitle: at('Caterpillar to butterfly!', 'Four stages, a melted-down makeover, and bugs that skip a step'),
    emoji: '🦋',
    palette: 'fuchsia',
    sticker: { title: 'Change Artist', description: 'Raised a caterpillar into a butterfly!' },
    slides: [
      {
        title: at('Four Big Changes', 'Egg, Larva, Pupa, Adult'),
        narration: at(
          'First an egg. Then a caterpillar. Then a chrysalis. Then... a butterfly! That big change is called metamorphosis.',
          'Butterflies go through complete metamorphosis, a change with four stages: egg, larva, pupa, and adult. The larva is the caterpillar, and the pupa is the chrysalis.'
        ),
        scienceWord: {
          term: 'Metamorphosis',
          pronunciation: 'met-uh-MOR-fuh-sis',
          meaning: at('A big change from baby to grown-up.', 'A big change in body shape as an animal grows up.'),
        },
        tryItNow: at(
          'Act it out! Curl up like an egg, crawl, stand very still, then fly!',
          'Act out all four stages for your family. Can they guess which one is the pupa?'
        ),
      },
      {
        title: at('One Big Job: Eat!', 'An Eating Machine'),
        narration: at(
          'A caterpillar has one big job: eat! A monarch caterpillar eats only milkweed. It gets too big for its skin and wiggles out of it, five times!',
          'A monarch caterpillar eats only milkweed for about two weeks. It grows to nearly 2,000 times its starting weight, and it sheds its tight skin five times along the way.'
        ),
      },
      {
        title: at('Inside the Chrysalis', 'The Big Makeover'),
        narration: at(
          'Inside the chrysalis, the caterpillar’s body breaks down and builds itself again, with wings! It takes about 10 days.',
          'Inside the chrysalis, much of the caterpillar’s body breaks down and is rebuilt into wings, long legs, and a tongue for sipping nectar. For a monarch it takes about 8 to 12 days.'
        ),
        scienceWord: {
          term: 'Chrysalis',
          pronunciation: 'KRIS-uh-lis',
          meaning: at('The case where a caterpillar turns into a butterfly.', 'The hard case of a butterfly pupa.'),
        },
        whoaFact: at('Many moths spin a soft silk cocoon!', 'Many moth caterpillars spin a silk cocoon around themselves. A butterfly’s chrysalis is the pupa’s own hard outer skin.'),
      },
      {
        title: at('Bugs That Skip a Step', 'Grasshoppers Do It Differently'),
        narration: at(
          'A baby grasshopper looks like a tiny grown-up with no wings. It just gets bigger and bigger. No chrysalis!',
          'Grasshoppers and dragonflies have incomplete metamorphosis: egg, nymph, adult. There is no pupa stage. A grasshopper nymph looks like a small adult without full wings.'
        ),
        scienceWord: {
          term: 'Nymph',
          pronunciation: 'NIMF',
          meaning: at('A baby grasshopper.', 'A young insect that skips the pupa stage.'),
        },
      },
    ],
    labPrompt: at('Tap each stage!', 'Discover each stage, then put a butterfly’s life in order.'),
    lab: {
      title: 'Butterfly Life Cycle',
      items: [
        { id: 'egg', emoji: '🥚', name: 'Egg', fact: at('Tiny, on a milkweed leaf.', 'A monarch egg hatches in about 4 days.') },
        { id: 'larva', emoji: '🐛', name: 'Caterpillar', fact: at('It eats and eats!', 'The larva: it eats for about 10 to 14 days.') },
        { id: 'pupa', emoji: '🫛', name: 'Chrysalis', fact: at('A big change is happening inside.', 'The pupa: about 8 to 12 days for a monarch.') },
        { id: 'grasshopper', emoji: '🦗', name: 'Grasshopper', fact: at('It skips the chrysalis!', 'Egg, nymph, adult: only three stages.') },
        { id: 'adult', emoji: '🦋', name: 'Butterfly', fact: at('Time to fly!', 'The adult: it sips nectar and lays eggs.') },
      ],
      sort: {
        prompt: at('What comes first? Put the changes in order!', 'Put the four stages in order.'),
        order: ['egg', 'larva', 'pupa', 'adult'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'stages',
        emoji: '🦋',
        title: 'Four Stages',
        summary: at('Egg, caterpillar, chrysalis, butterfly!', 'Complete metamorphosis has four stages: egg, larva, pupa, and adult.'),
        prompt: at('What does a caterpillar turn into?', 'What are the four stages of a butterfly’s life, in order?'),
        little: ['A butterfly', 'A snake', 'A worm'],
        big: ['Egg, larva, pupa, adult', 'Egg, pupa, larva, adult', 'Larva, egg, adult, pupa', 'Egg, nymph, larva, adult'],
        hint: at('It has pretty wings.', 'The caterpillar comes before the chrysalis.'),
        explanation: at('Yes! A beautiful butterfly.', 'Right! Egg, larva, pupa, adult.'),
      },
      {
        key: 'eat',
        emoji: '🐛',
        title: 'Hungry Caterpillar',
        summary: at('A caterpillar’s job is to eat and grow.', 'A monarch caterpillar eats only milkweed and grows to nearly 2,000 times its starting weight.'),
        prompt: at('What is a caterpillar’s big job?', 'What is the only plant a monarch caterpillar eats?'),
        little: ['Eating', 'Flying', 'Singing'],
        big: ['Milkweed', 'Grass', 'Roses', 'Clover'],
        hint: at('Munch, munch, munch!', 'Its name has a drink in it.'),
        explanation: at('Yes! It eats and grows.', 'Correct! Milkweed also makes the monarch taste bad to birds.'),
      },
      {
        key: 'pupa',
        emoji: '🫛',
        title: 'Inside the Chrysalis',
        summary: at('Inside a chrysalis, a caterpillar turns into a butterfly.', 'In the chrysalis, much of the caterpillar’s body breaks down and is rebuilt as a butterfly.'),
        prompt: at('Where does a caterpillar change into a butterfly?', 'What happens to a caterpillar inside its chrysalis?'),
        little: ['In a chrysalis', 'In a shoe box', 'In a nest'],
        big: ['Its body breaks down and is rebuilt', 'It just grows wings on its old body', 'It sleeps and nothing changes', 'It lays eggs'],
        hint: at('KRIS-uh-lis!', 'It is a total makeover.'),
        explanation: at('Yes! In its chrysalis.', 'Right! It is rebuilt with wings and long legs.'),
      },
      {
        key: 'nymph',
        emoji: '🦗',
        title: 'Skipping a Step',
        summary: at('A baby grasshopper looks like a tiny grown-up.', 'Grasshoppers have three stages: egg, nymph, adult. They skip the pupa.'),
        prompt: at('What does a baby grasshopper look like?', 'Which stage does a grasshopper skip?'),
        little: ['A tiny grown-up with no wings', 'A caterpillar', 'A butterfly'],
        big: ['The pupa', 'The egg', 'The adult', 'The nymph'],
        hint: at('It just gets bigger.', 'It never makes a chrysalis.'),
        explanation: at('Yes! Like a little grown-up.', 'Correct! It goes from nymph straight to adult.'),
      },
    ],
  },
];

export const ANIMALS_SEGMENT: Segment = {
  id: SEG,
  order: 16,
  title: 'Amazing Animals & Habitats',
  tagline: 'Camouflage, food webs, hibernation, and life cycles!',
  emoji: '🦁',
  accentHex: '#F59E0B',
  gradientClass: 'from-amber-500 via-orange-500 to-red-500',
  status: 'live',
  lessons: ANIMAL_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
