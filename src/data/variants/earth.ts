import { ask, type VariantTable } from './types';

export const EARTH_VARIANTS: VariantTable = {
  'er-layers-c-crust': [
    ask(
      'What is Earth’s crust?', ['The thin rocky outside', 'The hot middle', 'A slice of bread'], 'You are standing on top of it!',
      'If Earth were a peach, what would the crust be?', ['The skin', 'The pit', 'The juicy part', 'The leaf'], 'It is the thinnest part.'
    ),
    ask(
      'Is the crust the thinnest or the thickest layer?', ['The thinnest', 'The thickest', 'It is not a layer'], 'It is like the skin of a peach.',
      'Has anyone ever drilled all the way through Earth’s crust on land? What did the deepest hole reach?', ['No, about 12 km, only part way', 'Yes, all the way to the core', 'Yes, into the mantle', 'No, only 12 meters'], 'The deepest hole is in Russia.'
    ),
  ],
  'er-layers-c-mantle': [
    ask(
      'What is under the crust?', ['The mantle', 'The sky', 'The ocean'], 'It is thick, hot rock.',
      'Which layer of Earth is the thickest?', ['The mantle', 'The crust', 'The outer core', 'The inner core'], 'It sits just under the crust.'
    ),
    ask(
      'Does the mantle move fast or slow?', ['Very, very slowly', 'Super fast', 'It never moves'], 'Think of thick, sticky taffy.',
      'The mantle is solid rock. How can it still move?', ['It is so hot that it slowly flows', 'Wind pushes it', 'It is really water', 'Earthquakes roll it'], 'Think of very stiff putty.'
    ),
  ],
  'er-layers-c-magnet': [
    ask(
      'What tool points north because Earth is a giant magnet?', ['A compass', 'A spoon', 'A clock'], 'Explorers carry one.',
      'Why does a compass needle point north?', ['Earth has a magnetic field', 'The wind pushes it', 'The North Pole is heavy', 'The Sun pulls it'], 'Something deep inside Earth makes it.'
    ),
    ask(
      'What metal stuff swirls deep inside Earth?', ['Hot liquid metal', 'Cold milk', 'Muddy water'], 'It makes Earth a magnet.',
      'Which layer of Earth is liquid metal?', ['The outer core', 'The crust', 'The mantle', 'The inner core'], 'It wraps around the solid center.'
    ),
  ],
  'er-layers-c-inner': [
    ask(
      'If you could go to the very middle of Earth, would it be hot or cold?', ['Super hot', 'Freezing', 'Just like outside'], 'It is as hot as the outside of the Sun!',
      'About how hot is Earth’s inner core?', ['About as hot as the Sun’s surface', 'About as hot as boiling water', 'About as hot as an oven', 'Below freezing'], 'Think of a star.'
    ),
    ask(
      'What is the ball in the middle of Earth made of?', ['Metal', 'Ice', 'Wood'], 'It is hard and very hot.',
      'What metals make up most of Earth’s inner core?', ['Iron and nickel', 'Gold and silver', 'Copper and tin', 'Lead and zinc'], 'One of them rusts, and one shares its name with a coin.'
    ),
  ],
  'er-volcano-c-magma': [
    ask(
      'What is lava when it is still underground?', ['Magma', 'Mud', 'Milk'], 'It starts with M.',
      'What is melted rock called while it is still underground?', ['Magma', 'Lava', 'Basalt', 'Ash'], 'It changes its name when it reaches the surface.'
    ),
    ask(
      'What is lava?', ['Super hot melted rock', 'Red paint', 'Warm soup'], 'It comes out of a volcano.',
      'Magma flows out of a volcano and down its side. What do we call it now?', ['Lava', 'Magma', 'Sediment', 'Crust'], 'It has reached the surface.'
    ),
  ],
  'er-volcano-c-gas': [
    ask(
      'You shake a soda and open it. Whoosh! What is a volcano’s fizz made of?', ['Gas bubbles', 'Soap', 'Snow'], 'The same thing makes soda fizzy.',
      'How is an erupting volcano like a shaken soda bottle?', ['Gas bubbles push everything out', 'Both are cold', 'Both are full of sugar', 'Both need a cap to work'], 'Think about what makes the fizz.'
    ),
    ask(
      'What is trapped inside magma and wants to get out?', ['Gas', 'Fish', 'Sand'], 'It makes bubbles.',
      'Why does thick, sticky magma explode more than runny magma?', ['It traps gas until the pressure bursts', 'It is colder', 'It has no gas', 'It flows away too fast'], 'Bubbles escape easily from something runny.'
    ),
  ],
  'er-volcano-c-maunaloa': [
    ask(
      'Mauna Loa is a volcano in Hawaii. What is special about it?', ['It is the biggest active volcano on Earth', 'It is the smallest', 'It is made of ice'], 'Think about its size.',
      'What shape is a shield volcano like Mauna Loa?', ['Wide with gentle slopes', 'Tall and pointy', 'A deep pit', 'A perfect ball'], 'Runny lava flows a long way before it cools.'
    ),
    ask(
      'Some volcanoes are wide and gentle. Is their lava runny or thick?', ['Runny', 'Thick like clay', 'They have no lava'], 'It flows far, like syrup.',
      'Why are Hawaii’s volcanoes so wide?', ['Runny lava flows far before it hardens', 'Wind flattens them', 'People built them that way', 'The ocean squashes them'], 'Compare pouring water and pouring honey.',
      ['Yes! Runny lava flows far and makes wide, gentle volcanoes, like the ones in Hawaii.', 'Right! Runny lava builds wide shield volcanoes like Mauna Loa.']
    ),
  ],
  'er-volcano-c-olympus': [
    ask(
      'Which planet has a volcano more than twice as tall as Mount Everest?', ['Mars', 'Earth', 'Venus'], 'It is the red planet.',
      'What is Olympus Mons?', ['A giant volcano on Mars', 'A mountain on the Moon', 'A trench in the ocean', 'A crater on Venus'], 'It is about 22 kilometers high.'
    ),
    ask(
      'Which is taller: Mount Everest or the giant volcano on Mars?', ['The volcano on Mars', 'Mount Everest', 'They are the same'], 'One is more than twice as tall.',
      'About how does Olympus Mons compare with Mount Everest?', ['Roughly two and a half times as high', 'About half as high', 'The same height', 'A hundred times as high'], 'It is about 22 km high. Everest is almost 9.'
    ),
  ],
  'er-rocks-c-igneous': [
    ask(
      'Hot lava cools down. What does it turn into?', ['Hard rock', 'Ice cream', 'Water'], 'It gets hard.',
      'What kind of rock forms when magma or lava cools and hardens?', ['Igneous rock', 'Sedimentary rock', 'Metamorphic rock', 'Fossil rock'], 'Its name comes from the word for fire.'
    ),
    ask(
      'One rock is so full of bubbles that it can float! What is it called?', ['Pumice', 'Marble', 'Granite'], 'It starts with “pum”.',
      'Why can pumice float on water?', ['It is full of gas bubbles', 'It is made of wood', 'It is very smooth', 'It is hot'], 'It cooled while the lava was still frothy.'
    ),
  ],
  'er-rocks-c-sedimentary': [
    ask(
      'What piles up in layers to make layer rock?', ['Sand, mud, and shells', 'Pancakes', 'Pillows'], 'You find them at the beach.',
      'How does sedimentary rock form?', ['Layers of sand, mud, and shells get pressed together', 'Lava cools down', 'Rock melts in the core', 'Ice turns to stone'], 'Think of stacking thin layers for a very long time.'
    ),
    ask(
      'You want to find a fossil. What kind of rock should you look in?', ['Rock made of layers', 'Rock made of lava', 'A brick wall'], 'It was once mud and sand.',
      'You see a cliff with stripes of sandstone, one on top of another. What type of rock is it?', ['Sedimentary', 'Igneous', 'Metamorphic', 'Volcanic glass'], 'The layers are the clue.'
    ),
  ],
  'er-rocks-c-metamorphic': [
    ask(
      'What two things can change a rock deep underground?', ['Heat and squeezing', 'Songs and dancing', 'Rain and snow'], 'It gets hot, and it gets pressed.',
      'What two things turn limestone into marble deep underground?', ['Heat and pressure', 'Wind and rain', 'Light and sound', 'Salt and water'], 'It is hot down there, with a lot of rock on top.'
    ),
    ask(
      'Marble is shiny. What was it before?', ['Limestone', 'A cloud', 'A pearl'], 'It was a chalky rock.',
      'Which type of rock is marble?', ['Metamorphic', 'Igneous', 'Sedimentary', 'Not a rock'], '“Morph” means to change shape or form.'
    ),
  ],
  'er-rocks-c-cycle': [
    ask(
      'Do rocks change quickly or slowly?', ['Very slowly', 'In one second', 'They change every night'], 'It takes a super long time.',
      'About how long does it take rocks to change from one type to another?', ['Millions of years', 'About a week', 'About an hour', 'They never change'], 'It is one of the slowest things on Earth.'
    ),
    ask(
      'We recycle bottles and cans. What does Earth recycle?', ['Rocks', 'Toys', 'Stars'], 'They are hard and on the ground.',
      'Name one way a rock can end up as a different type of rock.', ['It melts, then cools again', 'It gets painted', 'It rolls down a hill', 'It gets wet once'], 'Think of magma.'
    ),
  ],
  'er-quakes-c-plates': [
    ask(
      'What are the giant puzzle pieces of Earth’s crust called?', ['Plates', 'Spoons', 'Tiles'], 'You eat off something with the same name.',
      'What are the huge moving slabs of Earth’s outer shell called?', ['Tectonic plates', 'Continental shelves', 'Magma chambers', 'Fault lines'], 'You use a word for a dish.'
    ),
    ask(
      'What grows about as slowly as Earth’s plates move?', ['Your fingernails', 'A rocket', 'A running dog'], 'You have ten on your hands.',
      'If a plate moves 3 centimeters a year, how far does it go in 10 years?', ['30 centimeters', '3 kilometers', '3 centimeters', '300 meters'], 'That is about the length of a ruler.',
      ['Yes! Plates move about as slowly as your fingernails grow.', 'Right! That is only about one ruler in ten years.']
    ),
  ],
  'er-quakes-c-quake': [
    ask(
      'Two plates are stuck. Then they slip! What do you feel?', ['An earthquake', 'A rainbow', 'A breeze'], 'The ground shakes.',
      'What does friction do to two plates that are grinding past each other?', ['Makes them stick until they suddenly slip', 'Makes them melt into one', 'Makes them float up', 'Makes them slide smoothly'], 'Think of pushing a heavy box that won’t budge, and then does.'
    ),
    ask(
      'What is an earthquake?', ['When the ground shakes', 'When it rains hard', 'When the Sun sets'], 'It happens when plates slip.',
      'What travels through the ground and makes it shake in an earthquake?', ['Waves of energy', 'Hot lava', 'Loud wind', 'Groundwater'], 'Seismometers measure them.'
    ),
  ],
  'er-quakes-c-ring': [
    ask(
      'Around which ocean is the Ring of Fire?', ['The Pacific Ocean', 'The bathtub', 'The Arctic Ocean'], 'It is the biggest ocean.',
      'Which ocean does the Ring of Fire go around?', ['The Pacific Ocean', 'The Atlantic Ocean', 'The Indian Ocean', 'The Arctic Ocean'], 'It is the largest ocean on Earth.'
    ),
    ask(
      'Is the Ring of Fire really made of fire?', ['No, it is a place with lots of volcanoes', 'Yes, a big burning ring', 'Yes, in a circus'], 'It is named for what happens there.',
      'Why are there so many earthquakes and volcanoes in the Ring of Fire?', ['Earth’s plates meet there', 'It is the hottest climate', 'The ocean is shallow there', 'The Sun is closer there'], 'Think about where plates rub and push.'
    ),
  ],
  'er-quakes-c-safety': [
    ask(
      'The ground shakes. You Drop and Cover. What is next?', ['Hold On', 'Run outside', 'Jump up'], 'Grab the table leg.',
      'In “Drop, Cover, and Hold On”, what should you get under?', ['A sturdy table', 'A window', 'A tall bookshelf', 'A hanging lamp'], 'It protects your head from falling things.'
    ),
    ask(
      'In an earthquake, what part of you should you cover?', ['Your head', 'Your toes', 'Your elbow'], 'Your brain is inside it.',
      'What are the three steps to stay safe in an earthquake, in order?', ['Drop, Cover, Hold On', 'Run, Jump, Hide', 'Stop, Drop, Roll', 'Look, Listen, Run'], 'The first step gets you low to the ground.'
    ),
  ],
};
