import { ask, type VariantTable } from './types';

export const OCEAN_VARIANTS: VariantTable = {
  'oc-zones-c-cover': [
    ask(
      'Why does Earth look blue from space?', ['It is mostly ocean', 'It is painted', 'It is cold'], 'What is big, wet, and blue?',
      'Why does Earth look like a blue marble from space?', ['Ocean covers most of it', 'The land is blue', 'The sky is painted on', 'Ice covers it all'], 'It is about seven tenths of the surface.'
    ),
    ask(
      'Is there more land or more ocean on Earth?', ['More ocean', 'More land', 'They are the same'], 'Think of a globe. What color do you see most?',
      'If you split Earth’s surface into ten equal parts, about how many would be ocean?', ['7', '2', '5', '10'], 'It is about 71 percent.'
    ),
  ],
  'oc-zones-c-sunlight': [
    ask(
      'Why do lots of fish swim near the top of the ocean?', ['There is light and food', 'It is dark there', 'There is no water'], 'Sunlight helps sea plants grow.',
      'What is the name of the top 200 meters of the ocean?', ['The sunlight zone', 'The midnight zone', 'The twilight zone', 'The trench'], 'It is named for what shines into it.'
    ),
    ask(
      'What do seaweed and tiny sea plants need to grow?', ['Sunlight', 'Darkness', 'Sand castles'], 'It shines in at the top.',
      'Why don’t seaweeds grow in the deep ocean?', ['There is not enough sunlight', 'It is too salty', 'There are no fish', 'The water is too warm'], 'They make their food from light.'
    ),
  ],
  'oc-zones-c-midnight': [
    ask(
      'Which part of the ocean has no sunlight at all?', ['The midnight zone', 'The beach', 'The top'], 'It is named after the middle of the night.',
      'Which ocean zone begins about 1,000 meters down and is always completely dark?', ['The midnight zone', 'The sunlight zone', 'The twilight zone', 'The beach zone'], 'Its name is a time when it is dark.'
    ),
    ask(
      'You go way down in a submarine. What do you need to see?', ['A bright light', 'Sunglasses', 'A sun hat'], 'It is totally dark there.',
      'You dive from the sunlight zone to the midnight zone. What happens to the light?', ['It fades until there is none', 'It gets brighter', 'It stays the same', 'It turns green and warm'], 'The zone in between is called the twilight zone.',
      ['Yes! It is totally dark in the midnight zone, so you need a light.', 'Right! Light fades through the twilight zone, and below about 1,000 m there is none.']
    ),
  ],
  'oc-zones-c-pressure': [
    ask(
      'Why are deep-sea submarines built extra strong?', ['So the water can’t squish them', 'So they look nice', 'So they can fly'], 'Lots of water is pressing on them.',
      'What pushes on a submarine harder and harder as it dives?', ['Water pressure', 'Sunlight', 'Wind', 'Fish'], 'It is the weight of all the water above.'
    ),
    ask(
      'Where does the water squeeze hardest?', ['At the bottom of the sea', 'At the top', 'In a puddle'], 'More water on top means a bigger squeeze.',
      'Why does pressure grow as you go deeper?', ['There is more water above pushing down', 'The water gets saltier', 'The fish get bigger', 'The water gets darker'], 'Imagine more and more blankets piled on you.'
    ),
  ],
  'oc-trench-c-deepest': [
    ask(
      'What is the Mariana Trench?', ['A super deep valley in the ocean', 'A tall mountain', 'A kind of fish'], 'It is the deepest place there is.',
      'About how deep is Challenger Deep, the deepest point in the ocean?', ['About 11,000 meters', 'About 100 meters', 'About 1,000 meters', 'About 1 million meters'], 'It is deeper than Everest is tall.'
    ),
    ask(
      'Which ocean has the deepest place on Earth?', ['The Pacific Ocean', 'The bathtub', 'The Arctic Ocean'], 'It starts with P.',
      'Which ocean holds the Mariana Trench?', ['The Pacific Ocean', 'The Atlantic Ocean', 'The Arctic Ocean', 'The Indian Ocean'], 'It is the largest ocean.',
      ['Yes! The Mariana Trench is in the Pacific Ocean.', 'Right! The Mariana Trench is in the western Pacific Ocean.']
    ),
  ],
  'oc-trench-c-everest': [
    ask(
      'Which is bigger: how tall Mount Everest is, or how deep the trench is?', ['How deep the trench is', 'How tall Everest is', 'They are the same'], 'Everest would fit under the water!',
      'Which number is bigger: Everest’s height or Challenger Deep’s depth?', ['Challenger Deep’s depth', 'Everest’s height', 'They are equal', 'Nobody has measured'], 'One is about 8,800 meters and the other about 11,000.'
    ),
    ask(
      'What giant mountain could hide inside the Mariana Trench?', ['Mount Everest', 'A sand castle', 'A snowman'], 'It is the tallest mountain.',
      'How could you explain how deep the Mariana Trench is, using a mountain?', ['Mount Everest would fit inside, fully underwater', 'A small hill would fill it', 'Everest’s top would stick out by half', 'It is as deep as a house'], 'Its peak would still be more than 2 km under.'
    ),
  ],
  'oc-trench-c-trieste': [
    ask(
      'Two explorers went to the bottom of the trench. What did they ride in?', ['A super-strong submarine', 'A rowboat', 'A bicycle'], 'It had to survive a big squeeze.',
      'What was the Trieste?', ['The vessel that first reached Challenger Deep', 'A deep-sea fish', 'An island in the Pacific', 'A kind of whale'], 'Two people rode it in 1960.'
    ),
    ask(
      'Was the trip to the bottom of the trench quick or slow?', ['Slow, it took hours', 'Quick, like a slide', 'It took one second'], 'It is a very long way down.',
      'What did Jacques Piccard and Don Walsh do in 1960?', ['Reached the deepest point in the ocean', 'Walked on the Moon', 'Climbed Mount Everest first', 'Discovered the blue whale'], 'They went down, not up.',
      ['Yes! It took hours to ride the submarine all the way down.', 'Right! They reached Challenger Deep in the Trieste.']
    ),
  ],
  'oc-trench-c-snailfish': [
    ask(
      'Can any fish live more than 8,000 meters down?', ['Yes, the snailfish', 'No, none at all', 'Yes, the goldfish'], 'It is pale and soft.',
      'What fish with jelly-like skin has been filmed more than 8,000 meters down?', ['The snailfish', 'The tuna', 'The clownfish', 'The great white shark'], 'It is named after a slow garden animal.'
    ),
    ask(
      'What is a snailfish like?', ['Soft and pale', 'Hard as a rock', 'Furry'], 'It lives in the deep, dark trench.',
      'What is the snailfish’s record?', ['The deepest fish ever filmed', 'The fastest fish', 'The biggest fish', 'The oldest fish'], 'Think about where it lives.'
    ),
  ],
  'oc-glow-c-biolum': [
    ask(
      'Fireflies and deep-sea fish can both do something cool. What is it?', ['Glow', 'Drive', 'Read'], 'It helps in the dark.',
      'What is the science word for light made by a living thing?', ['Bioluminescence', 'Camouflage', 'Migration', 'Echolocation'], '“Bio” means life.'
    ),
    ask(
      'Where does a glowing sea animal get its light?', ['It makes it in its body', 'From a flashlight', 'From the Moon'], 'There is no plug down there!',
      'How do glowing sea animals make light?', ['With a chemical reaction in their bodies', 'By reflecting the Sun', 'By rubbing rocks', 'With electricity from ships'], 'It happens inside them.'
    ),
  ],
  'oc-glow-c-angler': [
    ask(
      'Which fish has a glowing bulb on a stick on its head?', ['The anglerfish', 'The goldfish', 'The seahorse'], 'It goes fishing with its head!',
      'Which deep-sea fish hunts with a glowing lure on its head?', ['The anglerfish', 'The snailfish', 'The dolphin', 'The octopus'], 'An “angler” is a person who fishes.'
    ),
    ask(
      'Little fish swim to the anglerfish’s light. Then what happens?', ['Gulp! It eats them', 'It gives them a ride', 'It reads a story'], 'The light is a trick.',
      'What actually makes the light in an anglerfish’s lure?', ['Glowing bacteria', 'A tiny battery', 'Reflected moonlight', 'Hot lava'], 'They are tiny living things inside the lure.'
    ),
  ],
  'oc-glow-c-most': [
    ask(
      'Is glowing rare or common in the deep sea?', ['Common, lots of animals do it', 'Rare, only one animal does', 'Nobody glows'], 'Think of a whole crowd of night-lights.',
      'If you met 4 deep-sea animals, about how many could make light?', ['About 3', 'None', 'About 1', 'Always all 4'], 'A big survey found it was three quarters.'
    ),
    ask(
      'It is dark in the deep sea. What do many animals there use to see and be seen?', ['Their own glow', 'Street lights', 'Candles'], 'They make it themselves.',
      'Where on Earth do most of the animals make their own light?', ['The deep sea', 'The desert', 'The rainforest', 'The North Pole'], 'It is a place with no sunlight.'
    ),
  ],
  'oc-glow-c-counter': [
    ask(
      'A fish glows on its tummy. Who is it hiding from?', ['Hunters swimming below', 'Birds in the sky', 'People on the beach'], 'Who can see its tummy?',
      'A lanternfish turns on its belly lights. What does a predator below see?', ['Almost nothing, it blends in', 'A bright target', 'A dark shadow', 'A mirror'], 'The glow matches the faint light from above.'
    ),
    ask(
      'How can glowing help a fish hide?', ['Its glow matches the light above', 'It makes the fish bigger', 'It makes loud noises'], 'It blends in, like camouflage.',
      'What is counter-illumination?', ['Using belly light to hide your shadow', 'Counting lights', 'Turning off all your lights', 'Blinding a predator'], '“Counter” means it cancels something out.'
    ),
  ],
  'oc-giants-c-camo': [
    ask(
      'An octopus sits on a rock. What color might it turn?', ['The color of the rock', 'Always bright pink', 'It can’t change'], 'It wants to hide.',
      'What are chromatophores?', ['Tiny color sacs in octopus skin', 'Octopus hearts', 'A kind of coral', 'Whale songs'], '“Chroma” means color.'
    ),
    ask(
      'Which sea animal can change color super fast?', ['An octopus', 'A whale', 'A sea turtle'], 'It has eight arms.',
      'Besides color, what else can an octopus change to look like rock or coral?', ['The bumpiness of its skin', 'The number of its arms', 'Its number of hearts', 'The size of its beak'], 'Rocks aren’t smooth.'
    ),
  ],
  'oc-giants-c-hearts': [
    ask(
      'What color is an octopus’s blood?', ['Blue', 'Green', 'Yellow'], 'It is the color of the sea.',
      'Why is octopus blood blue?', ['It uses copper to carry oxygen', 'It is very cold', 'It eats blue food', 'It is full of seawater'], 'Our blood uses iron. Theirs uses a different metal.',
      ['Yes! An octopus has blue blood and three hearts.', 'Right! Octopus blood uses copper, which makes it blue.']
    ),
    ask(
      'Which animal has three hearts?', ['An octopus', 'A dog', 'A person'], 'It has eight arms too.',
      'An octopus has 3 hearts. What do two of them do?', ['Pump blood through the gills', 'Control its arms', 'Help it think', 'Make ink'], 'The third one pumps blood to the rest of the body.'
    ),
  ],
  'oc-giants-c-bluewhale': [
    ask(
      'Which is bigger: a blue whale or the biggest dinosaur?', ['A blue whale', 'The dinosaur', 'They were the same'], 'It is the biggest animal ever.',
      'How does a blue whale compare with the biggest dinosaurs?', ['It is heavier', 'It is lighter', 'It weighs the same', 'It lived at the same time'], 'It holds the all-time record.'
    ),
    ask(
      'About how long is a blue whale?', ['As long as two school buses', 'As long as a skateboard', 'As long as a pencil'], 'It is super, super long.',
      'About how long can a blue whale grow?', ['About 30 meters', 'About 3 meters', 'About 300 meters', 'About 1 meter'], 'It is longer than two school buses.'
    ),
  ],
  'oc-giants-c-air': [
    ask(
      'Is a whale a fish?', ['No, it breathes air', 'Yes, it has scales', 'Yes, it lays eggs in sand'], 'It comes up to the top to breathe.',
      'What kind of animal is a whale?', ['A mammal', 'A fish', 'A reptile', 'An amphibian'], 'People, dogs, and bats are in the same group.'
    ),
    ask(
      'What is the hole on top of a whale’s head for?', ['Breathing', 'Eating', 'Hearing music'], 'Whoosh goes the air!',
      'What would happen if a whale could never come to the surface?', ['It could not breathe', 'It would grow gills', 'It would be fine', 'It would turn into a fish'], 'It is a mammal, just like you.'
    ),
  ],
};
