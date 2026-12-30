import { ask, type VariantTable } from './types';

export const PLANT_VARIANTS: VariantTable = {
  'pl-seed-c-inside': [
    ask(
      'What keeps the baby plant in a seed safe?', ['A hard coat', 'A tiny hat', 'A lock'], 'It wears it on the outside.',
      'What is the job of the seed coat?', ['To protect what’s inside', 'To make food', 'To catch sunlight', 'To smell sweet'], 'A coat keeps you safe, too.',
      ['Yes! The seed coat keeps it safe.', 'Right! It protects the embryo and its food.']
    ),
    ask(
      'What does the baby plant in a seed eat?', ['The food packed inside', 'Bugs', 'Sandwiches'], 'It has its own lunch box.',
      'Why does a seed carry stored food?', ['The baby plant has no leaves to make food yet', 'To feed worms', 'To make it heavy', 'To stay warm'], 'Leaves are the kitchen.',
      ['Yes! It comes with lunch.', 'Right! The food lasts until the first leaves open.']
    ),
  ],
  'pl-seed-c-needs': [
    ask(
      'You keep dry seeds in a drawer. Do they grow?', ['No, they need water', 'Yes, very fast', 'They turn into bugs'], 'They are still asleep.',
      'What three things does nearly every seed need to sprout?', ['Water, oxygen, and the right temperature', 'Light, wind, and music', 'Soil, salt, and shade', 'Sugar, water, and sunlight'], 'Light isn’t on the list for most seeds.',
      ['Yes, you’re right! No water, no sprout.', 'Right! Most seeds can sprout in the dark.']
    ),
    ask(
      'Will a seed sprout better in the freezer or in a warm room?', ['In a warm room', 'In the freezer', 'Both are the same'], 'It likes to be cozy.',
      'What does “germinate” mean?', ['To start growing from a seed', 'To get full of germs', 'To dry out', 'To lose leaves'], 'It has nothing to do with being sick!',
      ['Yes! Warmth helps wake it up.', 'Right! It means to sprout.']
    ),
  ],
  'pl-seed-c-root': [
    ask(
      'Which way does the root grow: up or down?', ['Down', 'Up', 'In a circle'], 'It is looking for water.',
      'You plant a seed upside down. Which way does the shoot grow?', ['Up', 'Down', 'Sideways forever', 'It can’t grow'], 'Plants can sense which way is down.',
      ['Yes! Down into the soil.', 'Right! The shoot still finds its way up.']
    ),
    ask(
      'First comes the root. What comes next?', ['The green shoot', 'An apple', 'A bee'], 'It pops up out of the soil.',
      'Why is it helpful for the root to come out first?', ['It can drink water and hold the plant', 'It can catch sunlight', 'It can attract bees', 'It can make seeds'], 'Think about what roots do.',
      ['Yes! Up comes the shoot.', 'Right! A thirsty seedling needs water right away.']
    ),
  ],
  'pl-seed-c-sleep': [
    ask(
      'A dandelion seed has fluff. How does it travel?', ['It flies on the wind', 'It drives', 'It swims'], 'Blow on it!',
      'What kind of tree grew from the 2,000-year-old seed?', ['A date palm', 'An oak', 'A redwood', 'An apple tree'], 'It grows in hot, dry places.',
      ['Yes! Off it goes.', 'Right! It is a date palm named Methuselah.']
    ),
    ask(
      'What grew from the very, very old seed?', ['A palm tree', 'A dinosaur', 'A mushroom'], 'It has long leaves at the top.',
      'Why is it useful for a seed to be able to wait?', ['It can sprout when conditions are right', 'It gets bigger while it waits', 'It turns into a rock', 'It can learn'], 'What if there is no rain this year?',
      ['Yes! A date palm tree.', 'Right! It can wait for water and warmth.']
    ),
  ],
  'pl-roots-c-roots': [
    ask(
      'A big wind blows on a tree. What holds it in the ground?', ['Its roots', 'Its leaves', 'Its birds'], 'They are deep in the soil.',
      'What tiny parts near a root’s tip soak up water?', ['Root hairs', 'Petals', 'Stomata', 'Seeds'], 'They look like fuzz.',
      ['Yes! Roots hold on tight.', 'Right! Root hairs drink up water.']
    ),
    ask(
      'A carrot is a part of a plant that we eat. Which part?', ['A root', 'A leaf', 'A flower'], 'It grows under the ground.',
      'Besides water, what do roots take in from the soil?', ['Minerals', 'Sunlight', 'Sugar', 'Pollen'], 'Plants need small amounts of them to grow.',
      ['Yes! You eat the root. Crunch!', 'Right! Minerals are dissolved in the water.']
    ),
  ],
  'pl-roots-c-xylem': [
    ask(
      'You put white celery in red water. What happens by the next day?', ['The leaves turn a bit red', 'It turns into a carrot', 'Nothing'], 'The water goes up tiny tubes.',
      'You cut a celery stalk that stood in blue water. What are the blue dots?', ['Xylem', 'Seeds', 'Bugs', 'Mold'], 'They carried the colored water.',
      ['Yes! The red water climbed up.', 'Right! Those are the ends of the xylem tubes.']
    ),
    ask(
      'Which part of a plant holds up the leaves?', ['The stem', 'The root', 'The seed'], 'It is like a tall straw.',
      'Which way does xylem carry water?', ['From the roots up to the leaves', 'From the leaves down to the roots', 'From the flower to the bee', 'Around in a circle'], 'Where does a plant drink, and where does it need the water?',
      ['Yes! The stem holds the plant up and carries water.', 'Right! Roots to leaves.']
    ),
  ],
  'pl-roots-c-transpire': [
    ask(
      'It is a hot, windy day. Does a plant lose more water or less?', ['More', 'Less', 'None'], 'Think of a wet towel in the wind.',
      'What are the tiny pores in leaves called?', ['Stomata', 'Xylem', 'Pollen', 'Root hairs'], 'It starts with “sto”.',
      ['Yes! So it needs a bigger drink.', 'Right! Water vapor goes out through the stomata.']
    ),
    ask(
      'What are the teeny holes in a leaf for?', ['Letting air and water in and out', 'Looking around', 'Holding buttons'], 'They are too small to see.',
      'About how much of the water a plant drinks goes back out into the air?', ['More than 95%', 'About half', 'Less than 5%', 'None'], 'The plant keeps only a tiny bit.',
      ['Yes! Water and air pass through.', 'Right! Almost all of it leaves through the leaves.']
    ),
  ],
  'pl-roots-c-tallest': [
    ask(
      'Does a tree have a heart to pump its water?', ['No', 'Yes, a big one', 'Yes, two'], 'The leaves pull instead.',
      'How does water get to the top of a very tall tree?', ['Water leaving the leaves pulls more up', 'A heart in the trunk pumps it', 'Rain falls into the top', 'Squirrels carry it'], 'Think of sipping a straw.',
      ['Yes, you’re right! No pump at all.', 'Right! The water molecules cling together in a chain.']
    ),
    ask(
      'The tallest tree is taller than what?', ['A 30-story building', 'A mountain', 'The Moon'], 'It is really, really tall!',
      'What kind of tree is Hyperion?', ['A coast redwood', 'A date palm', 'A sugar maple', 'A giant cactus'], 'They grow in California.',
      ['Yes! It is as tall as a skyscraper.', 'Right! Coast redwoods are the tallest trees on Earth.']
    ),
  ],
  'pl-sun-c-recipe': [
    ask(
      'What do plants cook up with sunshine?', ['Sugar', 'Soup', 'Pancakes'], 'It is sweet!',
      'Which gas do plants take in from the air to make sugar?', ['Carbon dioxide', 'Oxygen', 'Helium', 'Steam'], 'It is in your breath when you breathe out.',
      ['Yes! Sweet sugar to grow on.', 'Right! Carbon dioxide, plus water and light.']
    ),
    ask(
      'You put a plant in a dark closet for weeks. What happens?', ['It can’t make food', 'It grows super tall and strong', 'It glows'], 'It needs sunlight.',
      'What does “photosynthesis” make for the plant to eat?', ['Sugar', 'Salt', 'Soil', 'Seeds'], 'It stores energy.',
      ['Yes! No light, no food.', 'Right! The plant uses the sugar to live and grow.']
    ),
  ],
  'pl-sun-c-green': [
    ask(
      'Why do leaves look green?', ['They have green stuff inside', 'They are painted', 'They ate a frog'], 'It is called chlorophyll.',
      'Which color of light do leaves reflect more of?', ['Green', 'Red', 'Blue', 'None'], 'What color do you see?',
      ['Yes! It is called chlorophyll.', 'Right! They absorb mostly red and blue.']
    ),
    ask(
      'Which part of a plant makes most of its food?', ['The leaves', 'The roots', 'The seeds'], 'They are flat and green and face the sun.',
      'Which colors of light does chlorophyll soak up best?', ['Red and blue', 'Green and white', 'Only green', 'Only yellow'], 'Not the color you see.',
      ['Yes! Leaves are the kitchen.', 'Right! It reflects more of the green.']
    ),
  ],
  'pl-sun-c-oxygen': [
    ask(
      'You breathe in oxygen. Who makes it?', ['Plants', 'Rocks', 'Cars'], 'They are green and love the sun.',
      'About how much of Earth’s oxygen is made in the ocean?', ['About half', 'Almost none', 'All of it', 'About a tenth'], 'Tiny plankton do a big job.',
      ['Yes! Plants on land and in the sea.', 'Right! Scientists estimate about half.']
    ),
    ask(
      'A leaf underwater in the sun gets tiny bubbles on it. What gas might be in them?', ['Oxygen', 'Soda', 'Smoke'], 'Leaves let it out as they make food.',
      'Which tiny ocean drifters make lots of oxygen?', ['Plankton', 'Sharks', 'Seashells', 'Crabs'], 'Some are too small to see one by one.',
      ['Yes! The leaf is making oxygen.', 'Right! Many plankton use sunlight just like plants do.']
    ),
  ],
  'pl-sun-c-fall': [
    ask(
      'In fall, which color goes away from many leaves first?', ['Green', 'Yellow', 'Orange'], 'It was covering up the others.',
      'Which fall leaf color is often made fresh in the fall?', ['Red', 'Yellow', 'Green', 'Brown'], 'The yellow was there all along. This one wasn’t.',
      ['Yes! Then you see the yellow and orange.', 'Right! Many trees make red just before the leaves drop.']
    ),
    ask(
      'When do many leaves turn yellow and orange?', ['In fall', 'In summer', 'On your birthday'], 'It gets cooler outside.',
      'Which pigment fades in fall and lets the other colors show?', ['Chlorophyll', 'Carbon dioxide', 'Pollen', 'Nectar'], 'It is the green one.',
      ['Yes! Fall is leaf time.', 'Right! Without the green, you can see the yellow and orange.']
    ),
  ],
  'pl-pollen-c-pollen': [
    ask(
      'What color is the dust in the middle of many flowers?', ['Yellow', 'Blue', 'Black'], 'Like the sun!',
      'What do we call it when pollen gets from one flower to another?', ['Pollination', 'Hibernation', 'Evaporation', 'Germination'], 'It has “pollen” hiding in it.',
      ['Yes! That dust is pollen.', 'Right! Pollination lets the flower make seeds.']
    ),
    ask(
      'A flower gets pollen from another flower just like it. What can it make now?', ['Seeds', 'Milk', 'Music'], 'New plants start this way.',
      'Can rose pollen help an apple blossom make apple seeds?', ['No, it has to be the same kind', 'Yes, any pollen works', 'Yes, if a bee brings it', 'Only at night'], 'A flower needs a match.',
      ['Yes! Seeds for new plants.', 'Right! Pollen has to come from the same kind of plant.']
    ),
  ],
  'pl-pollen-c-bee': [
    ask(
      'What sweet drink does a bee look for in a flower?', ['Nectar', 'Lemonade', 'Milk'], 'NEK-ter!',
      'What is nectar?', ['A sugary liquid flowers make', 'A kind of pollen', 'Bee’s wax', 'Rainwater'], 'It is a treat for visitors.',
      ['Yes! Sweet flower juice.', 'Right! It attracts animals that carry pollen.']
    ),
    ask(
      'Why is it good that bees are fuzzy?', ['Pollen sticks to the fuzz', 'So they can hug', 'So they look cute'], 'The dust hangs on.',
      'What do flowers get in return for feeding bees?', ['Their pollen gets delivered', 'They get watered', 'They get honey', 'They get shade'], 'It is a fair trade.',
      ['Yes! Fuzz carries lots of pollen.', 'Right! Food for the bee, a delivery for the flower.']
    ),
  ],
  'pl-pollen-c-fruit': [
    ask(
      'What do you find inside an apple?', ['Seeds', 'Bees', 'Flowers'], 'Little and brown.',
      'What would happen to an apple tree if no pollinators came?', ['It would make few or no apples', 'It would make more apples', 'Its roots would grow up', 'It would turn into a pear tree'], 'What has to happen before fruit grows?',
      ['Yes! Seeds to grow new apple trees.', 'Right! With no pollen delivered, the flowers can’t become fruit.']
    ),
    ask(
      'The petals fall off a pollinated flower. What grows there?', ['A fruit', 'A rock', 'A new root'], 'You might eat it for a snack.',
      'About how much of the world’s food crops depend on animals for pollination?', ['About 35%', 'About 1%', '100%', 'None'], 'It is about a third.',
      ['Yes! Yum, fruit.', 'Right! Think of apples, pumpkins, and blueberries.']
    ),
  ],
  'pl-pollen-c-others': [
    ask(
      'Which tiny bird sips from flowers and carries pollen?', ['A hummingbird', 'A penguin', 'An ostrich'], 'Its wings hum.',
      'Why are some night flowers pale and strong-smelling?', ['So bats and moths can find them', 'So people won’t pick them', 'Because they are old', 'So the Moon can see them'], 'Who is out in the dark?',
      ['Yes! Hummingbirds help flowers.', 'Right! Night visitors need clues they can find in the dark.']
    ),
    ask(
      'Can the wind carry pollen?', ['Yes', 'No', 'Only in space'], 'Achoo!',
      'About how many flowering plants rely on animals to move their pollen?', ['About three quarters', 'About one in a hundred', 'None of them', 'Every single one'], 'It is most of them, but not all.',
      ['Yes! Grass uses the wind.', 'Right! The others mostly use the wind.']
    ),
  ],
};
