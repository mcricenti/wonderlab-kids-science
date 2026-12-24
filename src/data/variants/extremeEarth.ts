import { ask, type VariantTable } from './types';

export const EXTREME_VARIANTS: VariantTable = {
  'ex-hotcold-c-hottest': [
    ask(
      'Is Death Valley very hot or very cold?', ['Very hot', 'Very cold', 'Always snowy'], 'It had the hottest air ever measured.',
      'What world record does Death Valley, California, hold?', ['The hottest air temperature', 'The coldest air temperature', 'The most rain', 'The tallest mountain'], 'It was measured there in 1913.'
    ),
    ask(
      'You go to Death Valley in summer. What should you bring?', ['Lots of water', 'A snowsuit', 'Ice skates'], 'It is one of the hottest places on Earth.',
      'Why does Death Valley get so hot?', ['Its deep valley traps hot air', 'It has active lava lakes', 'It is closest to the Sun', 'It is on the equator'], 'Think about its shape.',
      ['Yes! It is so hot there that you need lots of water.', 'Right! The low, deep valley traps hot air. The record there is 56.7°C (134°F).']
    ),
  ],
  'ex-hotcold-c-coldest': [
    ask(
      'You throw hot water in the air in Antarctica. What does it turn into?', ['Snow', 'Juice', 'Sand'], 'It is super cold there.',
      'What record was set at Vostok Station in Antarctica in 1983?', ['The coldest temperature at a weather station', 'The hottest temperature', 'The strongest wind', 'The most rain'], 'It was −89.2°C.'
    ),
    ask(
      'Which place is colder: Antarctica or the beach in summer?', ['Antarctica', 'The beach', 'They are the same'], 'It is at the bottom of the world.',
      'Which continent is the coldest?', ['Antarctica', 'Africa', 'Europe', 'Australia'], 'It is covered by a thick ice sheet.'
    ),
  ],
  'ex-hotcold-c-penguins': [
    ask(
      'Penguins stand in a big huddle. Who gets the warm middle?', ['They take turns', 'Only the king', 'Nobody'], 'Penguins share!',
      'Why do penguins in a huddle keep slowly shuffling?', ['So everyone gets a turn in the warm center', 'So they can look for fish', 'So the ice doesn’t melt', 'So they can sleep'], 'It would not be fair to stay on the cold edge.'
    ),
    ask(
      'Which bird snuggles in a giant group to stay warm?', ['The emperor penguin', 'The parrot', 'The flamingo'], 'It lives in icy Antarctica.',
      'Besides huddling, what helps emperor penguins stay warm?', ['Thick fat and tightly packed feathers', 'Thick fur', 'Warm nests of grass', 'Flying to the Sun'], 'Two layers are part of their bodies.'
    ),
  ],
  'ex-hotcold-c-thermophile': [
    ask(
      'What loves to live in super hot springs?', ['Tiny microbes', 'Polar bears', 'Penguins'], 'They are too small to see one by one.',
      'What do we call microbes that love very hot places?', ['Thermophiles', 'Tardigrades', 'Fossils', 'Glaciers'], '“Thermo” means heat, like in thermometer.'
    ),
    ask(
      'Would you like to swim in a boiling hot spring?', ['No, only heat-loving microbes can live there', 'Yes, it is just right', 'Yes, with ice'], 'It is way too hot for people!',
      'What makes the bright orange and yellow colors around Yellowstone’s hot springs?', ['Mats of heat-loving microbes', 'Paint', 'Autumn leaves', 'Melted gold'], 'They are alive!'
    ),
  ],
  'ex-tallest-c-everest': [
    ask(
      'What is special about Mount Everest?', ['It is the highest mountain', 'It is the hottest place', 'It is under the sea'], 'Way, way up!',
      'About how high is Mount Everest above sea level?', ['About 8,800 meters', 'About 880 meters', 'About 88 meters', 'About 88,000 meters'], 'It is almost as high as many jets fly.'
    ),
    ask(
      'You stand on the highest spot on Earth. Where are you?', ['On top of Mount Everest', 'On a tall slide', 'On the roof'], 'It is a famous snowy mountain.',
      'Mount Everest is on the border of which two countries?', ['Nepal and China', 'India and Japan', 'Peru and Chile', 'France and Italy'], 'They are both in Asia.',
      ['Yes! Mount Everest is the highest mountain on Earth.', 'Right! Everest stands between Nepal and China and is 8,849 meters high.']
    ),
  ],
  'ex-tallest-c-maunakea': [
    ask(
      'Mauna Kea is a mountain in Hawaii. Where is most of it?', ['Under the ocean', 'In the clouds', 'In a box'], 'You would need to dive to see it.',
      'Where is most of Mauna Kea?', ['Under the ocean', 'Under a glacier', 'Above the clouds', 'Inside Earth’s core'], 'Only about 4,200 meters show above the sea.'
    ),
    ask(
      'If you count the part under the sea, which is taller: Mauna Kea or Everest?', ['Mauna Kea', 'Everest', 'They are the same'], 'Lots of it is hiding!',
      'How do you have to measure Mauna Kea for it to beat Everest?', ['From its base on the seafloor to its peak', 'From sea level to its peak', 'From Earth’s center', 'All the way around'], 'Start where the mountain really starts.'
    ),
  ],
  'ex-tallest-c-thinair': [
    ask(
      'What do climbers need more of on a very high mountain?', ['Oxygen', 'Ice cubes', 'Homework'], 'You breathe it in.',
      'What happens to the air as you climb higher?', ['It gets thinner', 'It gets thicker', 'It gets saltier', 'It stays the same'], 'Each breath holds less oxygen.'
    ),
    ask(
      'Why do climbers get tired fast up high?', ['Each breath has less oxygen', 'The snow is loud', 'They forgot their shoes'], 'The air is thin.',
      'At the top of Everest, about how much oxygen is in each breath compared with sea level?', ['About a third', 'About the same', 'About twice as much', 'None at all'], 'It is a lot less than half.'
    ),
  ],
  'ex-tallest-c-bulge': [
    ask(
      'Earth is a ball that is a tiny bit squished. Where is it wider?', ['Around the middle', 'At the top', 'At the bottom'], 'Like a belly!',
      'Where does Earth bulge out a little?', ['At the equator', 'At the North Pole', 'At the South Pole', 'Nowhere, it is a perfect ball'], 'It is the line around the middle.'
    ),
    ask(
      'What is the line around Earth’s middle called?', ['The equator', 'The belt', 'The zipper'], 'It starts with E.',
      'Everest is higher above the sea. So why is Chimborazo’s top farther from Earth’s center?', ['It sits on Earth’s bulge near the equator', 'It is still growing', 'It is made of lighter rock', 'It is really a volcano on Mars'], 'It gets a head start from Earth’s shape.',
      ['Yes! The equator is the line around the middle, where Earth is a bit wider.', 'Right! Earth bulges at the equator, and Chimborazo stands on that bulge.']
    ),
  ],
  'ex-weather-c-antdesert': [
    ask(
      'What makes a place a desert?', ['It gets very little rain or snow', 'It has lots of sand toys', 'It is always hot'], 'Think about water from the sky.',
      'What makes a place a desert?', ['Very little rain or snow', 'High heat', 'Lots of sand', 'No animals'], 'A desert can even be icy.'
    ),
    ask(
      'Can a desert be cold and icy?', ['Yes, like Antarctica', 'No, never', 'Only in cartoons'], 'A desert just needs to be very dry.',
      'What is the largest desert on Earth?', ['Antarctica', 'The Sahara', 'The Atacama', 'Death Valley'], 'It is covered in ice, but almost no new snow falls.'
    ),
  ],
  'ex-weather-c-atacama': [
    ask(
      'What do scientists test in the dry Atacama Desert?', ['Mars rovers', 'Umbrellas', 'Boats'], 'They will drive on another planet.',
      'Which other planet is the Atacama Desert’s soil most like?', ['Mars', 'Jupiter', 'Saturn', 'Neptune'], 'NASA sends rovers there.'
    ),
    ask(
      'Does it rain a lot in the Atacama Desert?', ['No, almost never', 'Yes, every day', 'Yes, all night'], 'It is super dry.',
      'What is the Atacama Desert’s claim to fame?', ['It is the driest desert outside the poles', 'It is the biggest desert', 'It is the wettest place', 'It is the coldest place'], 'Some weather stations there hardly ever record rain.'
    ),
  ],
  'ex-weather-c-wettest': [
    ask(
      'In rainy Mawsynram, what do people wear?', ['Big umbrella-hats', 'Snow boots', 'Sunglasses in bed'], 'They need to stay dry.',
      'Which country is Mawsynram, one of the rainiest places on Earth, in?', ['India', 'Egypt', 'Canada', 'Australia'], 'Its rain comes mostly in the monsoon.'
    ),
    ask(
      'What falls from the sky a lot in Mawsynram?', ['Rain', 'Sand', 'Leaves'], 'Splash, splash!',
      'What season brings most of Mawsynram’s rain?', ['The monsoon', 'The dry season', 'Hurricane season in the Atlantic', 'The polar night'], 'It is a wind that brings heavy rain to Asia.'
    ),
  ],
  'ex-weather-c-camel': [
    ask(
      'Is there water in a camel’s hump?', ['No, it is fat', 'Yes, like a bottle', 'Yes, with ice'], 'It is stored energy.',
      'Many people think camel humps hold water. What do they really hold?', ['Fat', 'Air', 'Bone', 'Milk'], 'It works like a packed lunch.'
    ),
    ask(
      'Which desert animal keeps fat in a hump on its back?', ['A camel', 'A snake', 'A lizard'], 'People ride on it.',
      'If their humps don’t hold water, how do camels survive in dry places?', ['They lose very little water and drink a lot at once', 'They never need water', 'They drink sand', 'They sleep all year'], 'They save water and fill up fast.'
    ),
  ],
};
