import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'plants-pollinators';

export const PLANT_LESSONS: LessonSpec[] = [
  /* 1. SEEDS ----------------------------------------------------------------- */
  {
    id: 'pl-seed',
    title: 'Inside a Sprouting Seed',
    subtitle: at('A baby plant is hiding inside!', 'The baby plant, its lunch box, and what wakes it up'),
    emoji: '🌱',
    palette: 'lime',
    sticker: { title: 'Seed Starter', description: 'Woke up a sleeping seed!' },
    slides: [
      {
        title: at('A Baby in a Box', 'What’s Inside a Seed'),
        narration: at(
          'Inside a seed is a tiny baby plant and its lunch! A hard coat keeps them both safe.',
          'A seed has three main parts: a tiny baby plant called an embryo, a store of food for it to use, and a tough seed coat to protect them both.'
        ),
        scienceWord: {
          term: 'Embryo',
          pronunciation: 'EM-bree-oh',
          meaning: at('The baby plant inside a seed.', 'The tiny young plant inside a seed.'),
        },
        tryItNow: at(
          'With a grown-up, soak a dry lima bean overnight. Peel it and open it. Can you find the baby plant?',
          'With a grown-up, soak a dry lima bean overnight, slip off the coat, and split it open. Find the tiny leaves. (Don’t eat it: dry beans have to be cooked.)'
        ),
      },
      {
        title: at('Wake Up, Seed!', 'What a Seed Needs'),
        narration: at(
          'A seed can sleep for a long time. Water, air, and the right warmth wake it up!',
          'To sprout, a seed needs water, oxygen from the air, and the right temperature. Most seeds don’t need light to sprout, because they carry their own food. A few kinds, like lettuce, do sprout better with light.'
        ),
        scienceWord: {
          term: 'Germinate',
          pronunciation: 'JUR-mih-nayt',
          meaning: at('To wake up and start to grow.', 'To sprout and begin growing from a seed.'),
        },
      },
      {
        title: at('Root First!', 'Down Before Up'),
        narration: at(
          'The first thing to pop out is a root. It grows down to find water. Then the green shoot grows up!',
          'The seed soaks up water, swells, and splits its coat. The root comes out first and grows down to drink and hold on. Then the shoot pushes up toward the light, even if the seed was planted upside down!'
        ),
      },
      {
        title: at('Sleepy Seeds', 'A 2,000-Year Nap'),
        narration: at(
          'Some seeds can wait a very, very long time. One date seed slept for about 2,000 years. Then it grew into a tree!',
          'Some seeds can stay alive for ages while they wait. Scientists planted a date palm seed about 2,000 years old, found at an ancient fortress in Israel. In 2005 it sprouted! They named the tree Methuselah.'
        ),
        whoaFact: at('Seeds travel! Some fly, some float, and some stick to socks.', 'Seeds travel to find room to grow: dandelions ride the wind, coconuts float, and burrs hitch a ride on fur.'),
      },
    ],
    labPrompt: at('Tap each seed secret!', 'Discover each secret, then put a sprouting bean in order.'),
    lab: {
      title: 'Seed Secrets',
      items: [
        { id: 'inside', emoji: '🫘', name: 'Inside a Bean', fact: at('A baby plant and its lunch!', 'An embryo, a food store, and a seed coat.') },
        { id: 'water', emoji: '💧', name: 'Water Wakes It', fact: at('The seed drinks and swells up.', 'Water starts the seed growing.') },
        { id: 'root', emoji: '🥕', name: 'Root Pops Out', fact: at('The root comes out first.', 'It grows down to find water and hold on.') },
        { id: 'palm', emoji: '🌴', name: 'Methuselah the Palm', fact: at('It grew from a 2,000-year-old seed!', 'A date palm sprouted from an ancient seed in 2005.') },
        { id: 'shoot', emoji: '🌱', name: 'Shoot Grows Up', fact: at('The green shoot reaches for the light.', 'Once it has leaves, it can make its own food.') },
        { id: 'dandelion', emoji: '🌬️', name: 'Dandelion Fluff', fact: at('Its seeds fly on the wind!', 'Each seed has its own tiny parachute.') },
      ],
      sort: {
        prompt: at('What happens first when a seed sprouts?', 'Put the sprouting steps in order.'),
        order: ['water', 'root', 'shoot'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'inside',
        emoji: '🫘',
        title: 'Inside a Seed',
        summary: at('A seed has a baby plant and its food inside.', 'A seed holds a tiny plant (the embryo), stored food, and a protective coat.'),
        prompt: at('What is hiding inside a seed?', 'Besides a coat and stored food, what is inside a seed?'),
        little: ['A baby plant', 'A bug', 'A candy'],
        big: ['A tiny plant, the embryo', 'A flower', 'A drop of nectar', 'A tiny rock'],
        hint: at('It will grow up one day!', 'It will grow into the whole plant.'),
        explanation: at('Yes! A tiny baby plant.', 'Right! The embryo is the baby plant.'),
      },
      {
        key: 'needs',
        emoji: '💧',
        title: 'What Seeds Need',
        summary: at('Seeds need water, air, and warmth to wake up.', 'Seeds need water, oxygen, and the right temperature to sprout. Most don’t need light.'),
        prompt: at('What does a dry seed need to wake up?', 'Most seeds can sprout in the dark. Why?'),
        little: ['Water', 'A blanket', 'A story'],
        big: ['They carry their own food', 'They glow', 'They can’t see', 'Soil makes light'],
        hint: at('Plants get thirsty.', 'What is packed inside with the baby plant?'),
        explanation: at('Yes! Water, plus air and warmth.', 'Correct! Stored food feeds the seedling until it has leaves.'),
      },
      {
        key: 'root',
        emoji: '🥕',
        title: 'Root First',
        summary: at('The root comes out of the seed first.', 'The root comes out first and grows down. Then the shoot grows up.'),
        prompt: at('What pops out of a seed first?', 'Which part of the baby plant comes out of the seed first?'),
        little: ['A root', 'A flower', 'An apple'],
        big: ['The root', 'The leaves', 'The flower', 'The fruit'],
        hint: at('It grows down.', 'It goes looking for water.'),
        explanation: at('Yes! Root first, then the shoot.', 'Right! It gets water and anchors the plant.'),
      },
      {
        key: 'sleep',
        emoji: '🌴',
        title: 'Seeds Can Wait',
        summary: at('A seed slept for about 2,000 years and then grew!', 'A date palm sprouted from a seed about 2,000 years old.'),
        prompt: at('Can a seed sleep for a very long time and still grow?', 'About how old was the date seed that sprouted in 2005?'),
        little: ['Yes, some can', 'No, never', 'Only until lunch'],
        big: ['2,000 years', '2 years', '20 years', '2 million years'],
        hint: at('One slept longer than your great-great-grandma has been around!', 'It is from the time of ancient Rome.'),
        explanation: at('Yes! One waited about 2,000 years.', 'Correct! The tree is named Methuselah.'),
      },
    ],
  },

  /* 2. ROOTS, STEMS, LEAVES -------------------------------------------------- */
  {
    id: 'pl-roots',
    title: 'Roots, Stems & Thirsty Leaves',
    subtitle: at('How a plant drinks!', 'Roots that grip, tiny pipes, and leaves that pull water up'),
    emoji: '🥬',
    palette: 'green',
    sticker: { title: 'Thirsty Tracker', description: 'Followed water up a plant!' },
    slides: [
      {
        title: at('Roots Drink and Hold', 'Two Jobs for Roots'),
        narration: at(
          'Roots do two big jobs. They drink water from the soil, and they hold the plant so it doesn’t fall over!',
          'Roots take in water and minerals from the soil, and they anchor the plant. Near their tips are thousands of tiny root hairs that soak up water like little straws.'
        ),
      },
      {
        title: at('Tiny Straws Inside', 'Xylem: A Plant’s Pipes'),
        narration: at(
          'Inside the stem are tiny tubes, like straws. Water goes up, up, up to the leaves!',
          'Stems hold the plant up and carry water. The water moves through thin tubes called xylem, from the roots all the way to the highest leaf.'
        ),
        scienceWord: {
          term: 'Xylem',
          pronunciation: 'ZY-lum',
          meaning: at('Tiny tubes that carry water up a plant.', 'Tubes that carry water from the roots to the leaves.'),
        },
        tryItNow: at(
          'With a grown-up, put a celery stalk with leaves in water with food coloring. Look again tomorrow!',
          'With a grown-up, stand celery in colored water overnight, then cut the stalk across. The colored dots are the xylem.'
        ),
      },
      {
        title: at('Leaves Breathe Out Water', 'Transpiration: The Big Pull'),
        narration: at(
          'Leaves have teeny holes. Water floats out of them into the air. That pulls more water up from the roots!',
          'Leaves have tiny pores called stomata that let water vapor out. As water leaves, it pulls more up behind it, like sipping a straw. More than 95% of the water that roots take in goes back out into the air.'
        ),
        scienceWord: {
          term: 'Transpiration',
          pronunciation: 'tran-spih-RAY-shun',
          meaning: at('Water floating out of leaves.', 'Water vapor leaving a plant through its leaves.'),
        },
      },
      {
        title: at('The Tallest Drink', 'No Pump Needed'),
        narration: at(
          'The tallest tree in the world is a redwood. It is taller than a 30-story building! Water goes all the way up, with no pump.',
          'A coast redwood named Hyperion is the tallest known living tree, at about 116 meters (380 feet). It has no heart to pump. Water leaving the leaves pulls the water up, because water molecules cling to each other in a long chain.'
        ),
      },
    ],
    labPrompt: at('Tap each plant part!', 'Discover each part, then follow the water from bottom to top.'),
    lab: {
      title: 'Water Elevator',
      items: [
        { id: 'root', emoji: '🥕', name: 'Roots', fact: at('They drink and hold on tight.', 'Root hairs soak up water, and roots anchor the plant.') },
        { id: 'stem', emoji: '🎋', name: 'Stem', fact: at('Full of tiny straws!', 'Xylem tubes carry water up.') },
        { id: 'leaf', emoji: '🍃', name: 'Leaf', fact: at('Water floats out of tiny holes.', 'Water vapor leaves through stomata and pulls more up.') },
        { id: 'redwood', emoji: '🌲', name: 'Hyperion the Redwood', fact: at('The tallest tree in the world!', 'About 116 meters (380 feet) tall.') },
        { id: 'cactus', emoji: '🌵', name: 'Cactus', fact: at('Its stem saves water.', 'Spines instead of leaves mean less water is lost.') },
      ],
      sort: {
        prompt: at('Where does water go first? Start at the bottom!', 'Follow the water through the plant.'),
        order: ['root', 'stem', 'leaf'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'roots',
        emoji: '🥕',
        title: 'What Roots Do',
        summary: at('Roots drink water and hold the plant in place.', 'Roots take in water and minerals and anchor the plant.'),
        prompt: at('Which part of a plant drinks water from the soil?', 'What are the two main jobs of roots?'),
        little: ['The roots', 'The flower', 'The petals'],
        big: ['Take in water and hold the plant in place', 'Make seeds and smell nice', 'Catch sunlight and make fruit', 'Attract bees and make nectar'],
        hint: at('They are under the ground.', 'One is drinking. The other keeps it from falling over.'),
        explanation: at('Yes! Roots drink for the plant.', 'Right! Roots drink and anchor.'),
      },
      {
        key: 'xylem',
        emoji: '🎋',
        title: 'Plant Pipes',
        summary: at('Tiny tubes in the stem carry water up.', 'Tubes called xylem carry water from the roots to the leaves.'),
        prompt: at('How does water get from the roots to the leaves?', 'What are the water-carrying tubes in a plant called?'),
        little: ['Through tiny tubes in the stem', 'In a bucket', 'Ants carry it'],
        big: ['Xylem', 'Veins of blood', 'Pollen', 'Stomata'],
        hint: at('They are like little straws.', 'It starts with X!'),
        explanation: at('Yes! Little straws inside the stem.', 'Correct! Xylem carries water up.'),
      },
      {
        key: 'transpire',
        emoji: '🍃',
        title: 'Thirsty Leaves',
        summary: at('Water floats out of tiny holes in leaves.', 'Water vapor leaves through stomata in the leaves, and that pulls more water up.'),
        prompt: at('What floats out of the teeny holes in leaves?', 'What pulls water up a plant?'),
        little: ['Water', 'Smoke', 'Glitter'],
        big: ['Water leaving through the leaves', 'A pump in the roots like a heart', 'Worms pushing from below', 'The Moon’s gravity'],
        hint: at('It goes up into the air, and you can’t see it.', 'It is like sipping on a straw from the top.'),
        explanation: at('Yes! Water goes into the air.', 'Right! As water leaves the leaves, it pulls more up behind it.'),
      },
      {
        key: 'tallest',
        emoji: '🌲',
        title: 'Tallest Tree',
        summary: at('The tallest tree in the world is a redwood.', 'Hyperion, a coast redwood about 116 meters tall, is the tallest known living tree.'),
        prompt: at('What kind of tree is the tallest in the world?', 'The tallest known living tree is about how tall?'),
        little: ['A redwood', 'An apple tree', 'A Christmas tree'],
        big: ['116 meters', '16 meters', '1,160 meters', '46 meters'],
        hint: at('Its name has a color in it.', 'It is about 380 feet.'),
        explanation: at('Yes! A giant redwood.', 'Correct! Hyperion is a coast redwood in California.'),
      },
    ],
  },

  /* 3. PHOTOSYNTHESIS -------------------------------------------------------- */
  {
    id: 'pl-sun',
    title: 'Photosynthesis: Eating Sunlight',
    subtitle: at('Leaves cook with sunshine!', 'Light, water, and air turn into sugar and oxygen'),
    emoji: '☀️',
    palette: 'yellow',
    sticker: { title: 'Sunlight Chef', description: 'Cooked up sugar from sunshine!' },
    slides: [
      {
        title: at('A Leaf Is a Kitchen', 'The Recipe'),
        narration: at(
          'Plants make their own food! They take sunlight, water, and air, and cook up sugar. Yum!',
          'Plants make their own food by photosynthesis. The recipe: sunlight, water from the roots, and carbon dioxide gas from the air. Out comes sugar, which the plant uses to live and grow.'
        ),
        scienceWord: {
          term: 'Photosynthesis',
          pronunciation: 'foh-toh-SIN-thuh-sis',
          meaning: at('How plants make food from sunlight.', 'How plants use light, water, and carbon dioxide to make sugar.'),
        },
      },
      {
        title: at('Why Leaves Are Green', 'Chlorophyll Catches the Light'),
        narration: at(
          'Leaves have green stuff inside called chlorophyll. It catches the sunshine! It bounces green light to your eyes.',
          'A green pigment called chlorophyll catches sunlight. It soaks up mostly red and blue light and reflects more of the green, which is why leaves look green to us.'
        ),
        scienceWord: {
          term: 'Chlorophyll',
          pronunciation: 'KLOR-uh-fil',
          meaning: at('The green stuff that catches sunlight.', 'The green pigment in plants that captures light.'),
        },
      },
      {
        title: at('Thank You for the Air!', 'The Oxygen Bonus'),
        narration: at(
          'When plants make food, they let out oxygen. That is the air we need to breathe! Tiny ocean plants make lots of it too.',
          'Photosynthesis also gives off oxygen, the gas you need to breathe. Land plants aren’t the only makers: scientists estimate that about half of Earth’s oxygen is made in the ocean, mostly by tiny drifting plankton.'
        ),
        tryItNow: at(
          'With a grown-up, put a fresh leaf in a bowl of water in the sun. Look for tiny bubbles in an hour!',
          'Put a fresh green leaf underwater in a clear bowl in the sun. After an hour, look for tiny bubbles on it. Some of that gas is oxygen from the leaf!'
        ),
      },
      {
        title: at('Fall Colors Were Hiding', 'Why Leaves Change'),
        narration: at(
          'In fall, the green goes away. Then you see the yellow and orange that were hiding there all along!',
          'In fall, many trees stop making chlorophyll and the green fades. The yellow and orange were there all summer, hidden under the green. Reds are different: many trees make them fresh in the fall.'
        ),
        whoaFact: at('A big tree is made mostly from air and water!', 'Most of a tree’s dry wood comes from carbon dioxide in the air, not from the soil.'),
      },
    ],
    labPrompt: at('Tap each thing in the leaf kitchen!', 'Discover what goes into the recipe and what comes out.'),
    lab: {
      title: 'Leaf Kitchen',
      items: [
        { id: 'recipe', emoji: '👩‍🍳', name: 'The Recipe', fact: at('Sunlight, water, and air make sugar!', 'Light + water + carbon dioxide make sugar + oxygen.') },
        { id: 'green', emoji: '🟢', name: 'Chlorophyll', fact: at('Green stuff that catches sunshine.', 'It absorbs red and blue light and reflects green.') },
        { id: 'oxygen', emoji: '🫧', name: 'Oxygen', fact: at('The air we breathe comes out!', 'A gas that plants give off as they make sugar.') },
        { id: 'fall', emoji: '🍂', name: 'Fall Leaf', fact: at('Yellow was hiding under the green!', 'When chlorophyll fades, yellow and orange show.') },
        { id: 'plankton', emoji: '🌊', name: 'Ocean Plankton', fact: at('Tiny drifters that make oxygen!', 'They help make about half of Earth’s oxygen.') },
        { id: 'potato', emoji: '🥔', name: 'Potato', fact: at('Plant food, saved for later!', 'Potatoes store energy the leaves made from sunlight.') },
      ],
    },
    facts: [
      {
        key: 'recipe',
        emoji: '👩‍🍳',
        title: 'The Leaf Recipe',
        summary: at('Plants make food from sunlight, water, and air.', 'In photosynthesis, plants use light, water, and carbon dioxide to make sugar and oxygen.'),
        prompt: at('What do plants use to make their own food?', 'What three things does a plant need for photosynthesis?'),
        little: ['Sunlight, water, and air', 'Pizza and juice', 'Rocks and mud'],
        big: ['Light, water, and carbon dioxide', 'Soil, worms, and oxygen', 'Sugar, salt, and water', 'Heat, wind, and sand'],
        hint: at('One of them is shining on you.', 'One is a gas you breathe out.'),
        explanation: at('Yes! Sunshine, water, and air.', 'Right! Those three make sugar and oxygen.'),
      },
      {
        key: 'green',
        emoji: '🟢',
        title: 'Chlorophyll',
        summary: at('Green stuff in leaves catches sunlight.', 'Chlorophyll is the green pigment that catches sunlight for photosynthesis.'),
        prompt: at('What does the green stuff in a leaf catch?', 'What is the green pigment that catches light in leaves?'),
        little: ['Sunlight', 'Flies', 'Balls'],
        big: ['Chlorophyll', 'Chlorine', 'Nectar', 'Xylem'],
        hint: at('It comes from the sky in the daytime.', 'It starts with “chloro”.'),
        explanation: at('Yes! It catches sunshine.', 'Correct! Chlorophyll captures light.'),
      },
      {
        key: 'oxygen',
        emoji: '🫧',
        title: 'Making Oxygen',
        summary: at('Plants let out oxygen, the air we need.', 'Photosynthesis gives off oxygen. About half of Earth’s oxygen is made in the ocean.'),
        prompt: at('What do plants let out that we need to breathe?', 'Which gas does a leaf give off as it makes sugar?'),
        little: ['Oxygen', 'Perfume', 'Fog'],
        big: ['Oxygen', 'Carbon dioxide', 'Helium', 'Smoke'],
        hint: at('It is in the air. Take a deep breath!', 'You breathe it in.'),
        explanation: at('Yes! Thank you, plants!', 'Right! Oxygen is the bonus.'),
      },
      {
        key: 'fall',
        emoji: '🍂',
        title: 'Fall Colors',
        summary: at('Yellow and orange were hiding under the green.', 'In fall the green fades, and the yellow and orange that were there all along show.'),
        prompt: at('Where was the yellow in a leaf all summer?', 'Why do many leaves turn yellow in fall?'),
        little: ['Hiding under the green', 'In a paint can', 'In the clouds'],
        big: ['The green fades and shows the yellow already there', 'Someone paints them', 'They soak up yellow light', 'They get rusty'],
        hint: at('The green covered it up.', 'What happens to the chlorophyll?'),
        explanation: at('Yes! It was there all along.', 'Correct! With the chlorophyll gone, you can see the yellow.'),
      },
    ],
  },

  /* 4. POLLINATION ----------------------------------------------------------- */
  {
    id: 'pl-pollen',
    title: 'Bees, Butterflies & Pollination',
    subtitle: at('Buzz from flower to flower!', 'Why flowers feed bees, and how pollen turns into fruit'),
    emoji: '🐝',
    palette: 'orange',
    sticker: { title: 'Pollen Pilot', description: 'Flew pollen from flower to flower!' },
    slides: [
      {
        title: at('Flower Dust', 'What Pollen Does'),
        narration: at(
          'Flowers make a yellow dust called pollen. When pollen gets to another flower like it, that flower can make seeds!',
          'Pollen is a fine powder made by flowers. When pollen from one flower lands on the right part of another flower of the same kind, that flower can make seeds. That is pollination.'
        ),
        scienceWord: {
          term: 'Pollen',
          pronunciation: 'POL-un',
          meaning: at('Yellow dust from flowers.', 'A fine powder from flowers that helps make seeds.'),
        },
      },
      {
        title: at('Bees Get a Snack', 'A Fair Trade'),
        narration: at(
          'Bees visit flowers to drink sweet nectar. Pollen sticks to their fuzzy bodies, and they carry it to the next flower!',
          'Flowers trade food for a delivery. A bee comes for sweet nectar and pollen to eat. Sticky pollen clings to its fuzzy body and rubs off on the next flower. The bee has no idea it is helping!'
        ),
        scienceWord: {
          term: 'Nectar',
          pronunciation: 'NEK-ter',
          meaning: at('Sweet juice inside a flower.', 'A sugary liquid flowers make to attract animals.'),
        },
        tryItNow: at(
          'Dip a cotton ball in flour and dab it on dark paper, spot to spot. That is how pollen travels!',
          'Watch a flower patch for five minutes from a safe distance. Count the visitors. Do bees stick to one kind of flower?'
        ),
      },
      {
        title: at('Flower to Fruit', 'Where Apples Come From'),
        narration: at(
          'After pollen comes, the flower’s petals fall off. Then part of it grows into a fruit with seeds inside. That is how we get apples!',
          'After pollination, the petals drop and part of the flower swells into a fruit with seeds inside. Apples, pumpkins, and blueberries all start as flowers. About 35% of the world’s food crops depend on animal pollinators.'
        ),
      },
      {
        title: at('Not Just Bees', 'Bats, Birds, and Wind'),
        narration: at(
          'Butterflies, hummingbirds, and even bats carry pollen too! And grass uses the wind.',
          'About three quarters of all flowering plants rely on animals: bees, butterflies, moths, beetles, birds, and bats. Others use the wind. Grasses and many trees let loose clouds of light, dusty pollen, and that is the kind that can make you sneeze.'
        ),
        whoaFact: at('Some flowers open at night, just for bats and moths!', 'Some flowers open at night. Many are pale and strong-smelling, so bats and moths can find them in the dark.'),
      },
    ],
    labPrompt: at('Tap each pollen carrier!', 'Discover each step, then order how a flower becomes an apple.'),
    lab: {
      title: 'Pollen Post Office',
      items: [
        { id: 'pollen', emoji: '🌼', name: 'Pollen', fact: at('Yellow dust that helps make seeds.', 'It has to reach a flower of the same kind.') },
        { id: 'bee', emoji: '🐝', name: 'Fuzzy Bee', fact: at('Pollen sticks to its fuzz!', 'It comes for nectar and leaves with pollen.') },
        { id: 'apple', emoji: '🍎', name: 'Apple', fact: at('It used to be a flower!', 'Part of the flower swells into fruit with seeds inside.') },
        { id: 'bat', emoji: '🦇', name: 'Bat', fact: at('It visits flowers at night.', 'Some bats sip nectar and spread pollen in the dark.') },
        { id: 'blossom', emoji: '🌸', name: 'Apple Blossom', fact: at('A pretty flower waiting for pollen.', 'With no pollen, it won’t become an apple.') },
        { id: 'grass', emoji: '🌾', name: 'Grass in the Wind', fact: at('Wind blows its pollen around.', 'Light, dusty pollen floats on the breeze.') },
      ],
      sort: {
        prompt: at('What comes first? Then what?', 'Put the steps from flower to fruit in order.'),
        order: ['blossom', 'bee', 'apple'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'pollen',
        emoji: '🌼',
        title: 'What Pollen Does',
        summary: at('Pollen helps flowers make seeds.', 'When pollen reaches another flower of the same kind, that flower can make seeds.'),
        prompt: at('What does pollen help a flower make?', 'What can a flower do after the right pollen lands on it?'),
        little: ['Seeds', 'Shoes', 'Rain'],
        big: ['Make seeds', 'Grow roots from its petals', 'Turn into a leaf', 'Fly away'],
        hint: at('New plants grow from them.', 'It is how plants make new plants.'),
        explanation: at('Yes! Pollen helps make seeds.', 'Right! Pollination leads to seeds.'),
      },
      {
        key: 'bee',
        emoji: '🐝',
        title: 'Bees Carry Pollen',
        summary: at('Pollen sticks to fuzzy bees, and they carry it.', 'Bees visit flowers for food, and sticky pollen rides on their fuzzy bodies to the next flower.'),
        prompt: at('What sticks to a bee’s fuzzy body?', 'Why does a bee visit a flower?'),
        little: ['Pollen', 'Honey jars', 'Snow'],
        big: ['To get nectar and pollen to eat', 'To help the flower on purpose', 'To drink rain', 'To sleep in it'],
        hint: at('It is yellow and dusty.', 'What is in it for the bee?'),
        explanation: at('Yes! Then the bee takes it to the next flower.', 'Correct! It comes for food and carries pollen by accident.'),
      },
      {
        key: 'fruit',
        emoji: '🍎',
        title: 'Flowers Become Fruit',
        summary: at('An apple grows from a flower.', 'After pollination, part of the flower swells into a fruit with seeds inside.'),
        prompt: at('What was an apple before it was an apple?', 'What part of the plant turns into a fruit?'),
        little: ['A flower', 'A rock', 'A carrot'],
        big: ['Part of the flower', 'A leaf', 'The root', 'The bark'],
        hint: at('It was pink and white and smelled nice.', 'It happens after the petals drop.'),
        explanation: at('Yes! It started as a flower.', 'Right! Fruits grow from pollinated flowers.'),
      },
      {
        key: 'others',
        emoji: '🦇',
        title: 'Other Pollen Carriers',
        summary: at('Butterflies, birds, bats, and wind carry pollen too.', 'Besides bees, pollen travels with butterflies, birds, bats, beetles, and the wind.'),
        prompt: at('Which animal carries pollen at night?', 'Grass flowers don’t attract animals. How does their pollen travel?'),
        little: ['A bat', 'A fish', 'A cow'],
        big: ['On the wind', 'On bees', 'Down the roots', 'In raindrops'],
        hint: at('It flies in the dark.', 'It is the kind that makes you sneeze.'),
        explanation: at('Yes! Some bats visit flowers at night.', 'Correct! Light, dusty pollen blows on the wind.'),
      },
    ],
  },
];

export const PLANTS_SEGMENT: Segment = {
  id: SEG,
  order: 15,
  title: 'Plants, Seeds & Pollinators',
  tagline: 'Discover how tiny seeds wake up, drink, and feed the world!',
  emoji: '🌱',
  accentHex: '#10B981',
  gradientClass: 'from-emerald-500 via-green-500 to-lime-500',
  status: 'live',
  lessons: PLANT_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
