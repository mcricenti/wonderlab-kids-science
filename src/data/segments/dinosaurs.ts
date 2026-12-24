import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'dinosaurs-fossils';

export const DINO_LESSONS: LessonSpec[] = [
  /* 1. HOW FOSSILS FORM ----------------------------------------------------- */
  {
    id: 'di-fossils',
    title: 'How Fossils Form',
    subtitle: at('How old bones turn into stone!', 'From buried bones to rock: how fossils form and who digs them up'),
    emoji: '🦴',
    palette: 'stone',
    sticker: { title: 'Fossil Finder', description: 'Learned how fossils turn into stone!' },
    slides: [
      {
        title: at('Clues From Long Ago', 'What Is a Fossil?'),
        narration: at(
          'A fossil is a clue from a plant or animal that lived a long, long time ago, kept safe in rock. Bones, teeth, footprints, and even eggs can become fossils!',
          'A fossil is the preserved remains or traces of ancient life, usually found in rock. Bones, teeth, shells, footprints, eggs, and even fossilized poop (called coprolites) all count.'
        ),
        scienceWord: {
          term: 'Fossil',
          pronunciation: 'FOSS-ul',
          meaning: at('A clue from long-ago life saved in rock.', 'Preserved remains or traces of an ancient living thing.'),
        },
      },
      {
        title: at('Bones Turn to Stone', 'Buried, Then Mineralized'),
        narration: at(
          'When an animal is buried quickly in mud or sand, its bones are protected. Over a very long time, water brings tiny bits of rock into the bones, and they turn into stone!',
          'Most animals rot away, so fossils are rare. If a body is buried quickly in mud or sand, the soft parts rot but the bones stay. Over thousands to millions of years, mineral-rich water seeps in and minerals fill or replace the bone, turning it to stone.'
        ),
        tryItNow: at(
          'Press a shell or a toy dinosaur foot into play dough. You just made a pretend fossil print!',
          'Press a shell into modeling clay and lift it out. That print is like a "trace fossil", a shape left behind instead of the body itself.'
        ),
      },
      {
        title: at('Bone Detectives', 'Meet the Paleontologists'),
        narration: at(
          'Scientists who dig up fossils are called paleontologists. They use brushes and little tools to dig very, very carefully!',
          'Paleontologists find fossils when wind, rain, and rivers wear rock away and expose them. They dig with brushes, picks, and dental tools, then wrap big bones in plaster jackets to carry them safely.'
        ),
      },
      {
        title: at('Before People', 'Dinosaurs Lived Long Before Us'),
        narration: at(
          'Dinosaurs lived a super long time ago. The big ones were all gone long, long before any people were around!',
          'Dinosaurs first appeared about 230 million years ago. The non-bird dinosaurs died out 66 million years ago, while the earliest humans appeared only a few hundred thousand years ago. No person ever saw a living T. rex!'
        ),
        whoaFact: at('T. rex lived closer in time to us than to the first dinosaurs!', 'T. rex lived closer in time to you than to Stegosaurus, which died out about 80 million years before T. rex appeared.'),
      },
    ],
    labPrompt: at('Tap each step, then put the fossil story in order!', 'Discover each step of fossilization, then put the story in order.'),
    lab: {
      title: 'Fossil Time Machine',
      items: [
        { id: 'dies', emoji: '🦕', name: 'A Dinosaur Dies', fact: at('A dinosaur dies near a river.', 'Most bodies rot or get eaten, so fossils are rare.') },
        { id: 'buried', emoji: '🏞️', name: 'Buried in Mud', fact: at('Mud and sand cover the bones fast.', 'Quick burial protects bones from scavengers and weather.') },
        { id: 'minerals', emoji: '💎', name: 'Minerals Seep In', fact: at('Tiny bits of rock fill up the bones.', 'Minerals in groundwater fill or replace the bone over ages.') },
        { id: 'exposed', emoji: '🌬️', name: 'Rock Wears Away', fact: at('Wind and rain uncover the fossil.', 'Erosion slowly exposes the fossil at the surface.') },
        { id: 'dig', emoji: '🖌️', name: 'Scientists Dig', fact: at('Paleontologists dig it up gently!', 'Paleontologists excavate it and wrap it in plaster.') },
      ],
      sort: {
        prompt: at('Put the fossil story in order!', 'Order the steps of how a fossil forms and is found.'),
        order: ['dies', 'buried', 'minerals', 'exposed', 'dig'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'what',
        emoji: '🦴',
        title: 'What a Fossil Is',
        summary: at('A fossil is a clue from long-ago life saved in rock.', 'A fossil is preserved remains or traces of ancient life: bones, teeth, shells, footprints, eggs.'),
        prompt: at('What is a fossil?', 'What is one example of a fossil?'),
        little: ['A clue from long ago saved in rock', 'A new toy dinosaur', 'A fresh leaf'],
        big: ['A dinosaur footprint preserved in rock', 'A plastic dinosaur model', 'A chicken bone from last night’s dinner', 'A shiny new crystal'],
        hint: at('It comes from something that lived long ago.', 'Fossils can be traces like footprints, not just bones.'),
        explanation: at('Yes! Fossils are clues saved in rock.', 'Right! Footprints are trace fossils, preserved in rock.'),
      },
      {
        key: 'stone',
        emoji: '💎',
        title: 'Bones Turn to Stone',
        summary: at('Minerals slowly turn buried bones into stone.', 'Minerals in groundwater slowly fill or replace buried bone, turning it to stone.'),
        prompt: at('How do bones become fossils?', 'How does a bone become a stone fossil?'),
        little: ['Bits of rock slowly fill them', 'They freeze into ice', 'They get painted gray'],
        big: ['Minerals slowly fill or replace the bone', 'Lightning melts the bone into glass', 'The bone shrinks into a pebble', 'It happens in just one year'],
        hint: at('Water carries tiny rock bits.', 'It takes a very long time and involves groundwater.'),
        explanation: at('Yes! Tiny rock bits slowly fill the bones.', 'Correct! Minerals seep in over ages and turn bone into stone.'),
      },
      {
        key: 'paleo',
        emoji: '🖌️',
        title: 'Paleontologists',
        summary: at('Paleontologists are scientists who study fossils.', 'Paleontologists find, dig up, and study fossils.'),
        prompt: at('Who digs up dinosaur fossils?', 'What is a scientist who studies fossils called?'),
        little: ['A paleontologist', 'A chef', 'A pilot'],
        big: ['A paleontologist', 'An astronomer', 'A meteorologist', 'A botanist'],
        hint: at('It is a long word that starts with "pa".', '"Paleo" means ancient.'),
        explanation: at('Yes! Paleontologists are fossil detectives.', 'Right! "Paleo" means ancient, so they study ancient life.'),
      },
      {
        key: 'when',
        emoji: '☄️',
        title: 'Dinosaurs Before People',
        summary: at('Big dinosaurs were gone long before people lived.', 'Non-bird dinosaurs died out 66 million years ago, long before humans existed.'),
        prompt: at('Did people live with T. rex?', 'When did the non-bird dinosaurs die out?'),
        little: ['No, dinosaurs were long before people', 'Yes, people rode them', 'Yes, as pets'],
        big: ['About 66 million years ago', 'About 6,600 years ago', 'About 1 million years ago', 'They never existed'],
        hint: at('It was a super long time ago.', 'People only appeared a few hundred thousand years ago.'),
        explanation: at('Right! No person ever saw a T. rex.', 'Correct! 66 million years ago, long before people.'),
      },
    ],
  },

  /* 2. HOW WE KNOW WHAT THEY LOOKED LIKE ------------------------------------ */
  {
    id: 'di-looks',
    title: 'How We Know What Dinosaurs Looked Like',
    subtitle: at('Teeth, footprints, and feathers tell secret stories!', 'Reading teeth, trackways, skin, feathers, and even color clues'),
    emoji: '🔍',
    palette: 'lime',
    sticker: { title: 'Dino Detective', description: 'Cracked the clues of dinosaur fossils!' },
    slides: [
      {
        title: at('Teeth Tell What They Ate', 'Teeth Reveal Diet'),
        narration: at(
          'Sharp, pointy teeth with tiny saw edges mean a dinosaur ate meat. Flat or leaf-shaped teeth mean it munched plants!',
          'Teeth are clues to diet. Meat-eaters like T. rex had sharp, curved teeth with saw-like edges for slicing. Plant-eaters like Triceratops had rows of teeth for chopping and grinding tough plants.'
        ),
        whoaFact: at('A T. rex tooth could be as long as a banana!', 'The biggest T. rex teeth, including the root, were about 30 centimeters long.'),
      },
      {
        title: at('Footprints Show How They Moved', 'Trackways Are Time-Stamped Behavior'),
        narration: at(
          'Fossil footprints show how dinosaurs walked. Lots of footprints together show some dinosaurs walked in groups!',
          'A line of fossil footprints is called a trackway. The spacing between steps helps scientists estimate speed, and many parallel trackways show that some dinosaurs traveled in herds.'
        ),
        tryItNow: at(
          'Walk, then run on sand or a wet floor mat. Are your running steps farther apart?',
          'Walk, then jog across damp sand and measure the gaps between prints. Longer gaps mean faster movement, just like dino tracks.'
        ),
      },
      {
        title: at('Skin and Feathers', 'Rare Skin and Feather Fossils'),
        narration: at(
          'Sometimes fine mud saves the shape of dinosaur skin or even feathers! That is how we know some dinosaurs were fluffy.',
          'In very fine-grained rock, scientists have found scaly skin impressions and even feathers. Many feathered dinosaur fossils come from fine rock in northeastern China.'
        ),
        scienceWord: {
          term: 'Paleoart',
          pronunciation: 'PAY-lee-oh-art',
          meaning: at('Pictures that show how ancient animals looked.', 'Scientific artwork that rebuilds how extinct animals looked from fossil evidence.'),
        },
      },
      {
        title: at('Even Their Colors!', 'Finding Color in Fossils'),
        narration: at(
          'For a few dinosaurs, scientists found tiny color specks in fossil feathers. One little dinosaur had a striped, reddish-brown tail!',
          'Feathers contain tiny color packets called melanosomes. Scientists compared fossil melanosomes with those in living birds and found that a small dinosaur named Sinosauropteryx had a reddish-brown and white striped tail.'
        ),
      },
    ],
    labPrompt: at('Tap each fossil clue to see what it tells us!', 'Investigate each fossil clue and what it reveals.'),
    lab: {
      title: 'Fossil Clue Table',
      items: [
        { id: 'tooth', emoji: '🦷', name: 'Sharp Tooth', fact: at('Sharp saw-edged teeth mean a meat-eater.', 'Serrated, curved teeth point to a meat-eating diet.') },
        { id: 'flatteeth', emoji: '🌿', name: 'Plant-Chomper Teeth', fact: at('Rows of chopping teeth mean a plant-eater.', 'Rows of chopping and grinding teeth for tough plants.') },
        { id: 'track', emoji: '👣', name: 'Trackway', fact: at('Footprints show how fast they walked.', 'Step spacing estimates speed; parallel tracks hint at herds.') },
        { id: 'skin', emoji: '🐊', name: 'Skin Print', fact: at('Bumpy skin prints show their scales!', 'Skin impressions show scaly, pebbly textures.') },
        { id: 'feather', emoji: '🪶', name: 'Feather Fossil', fact: at('Some dinosaurs had fluffy feathers!', 'Preserved feathers prove many dinosaurs were feathered.') },
        { id: 'poop', emoji: '💩', name: 'Fossil Poop', fact: at('Yes, even old poop can be a fossil!', 'Coprolites reveal what an animal ate.') },
      ],
    },
    facts: [
      {
        key: 'teeth',
        emoji: '🦷',
        title: 'Teeth Show Diet',
        summary: at('Sharp teeth mean meat; chopping teeth mean plants.', 'Sharp, serrated teeth suggest a meat-eater; rows of grinding teeth suggest a plant-eater.'),
        prompt: at('Sharp, pointy teeth tell us a dinosaur ate what?', 'What do sharp, curved, serrated teeth suggest?'),
        little: ['Meat', 'Only leaves', 'Ice cream'],
        big: ['It was a meat-eater', 'It ate only fruit', 'It drank nectar', 'It had no teeth at all'],
        hint: at('Think of a T. rex smile.', 'Saw-edged teeth are good for slicing.'),
        explanation: at('Yes! Sharp teeth were for eating meat.', 'Right! Serrated teeth slice meat.'),
      },
      {
        key: 'tracks',
        emoji: '👣',
        title: 'Footprints Show Behavior',
        summary: at('Footprints show how dinosaurs moved.', 'Trackways show speed and that some dinosaurs moved in herds.'),
        prompt: at('What can dinosaur footprints tell us?', 'What can a fossil trackway reveal?'),
        little: ['How they walked and moved', 'Their favorite color', 'Their names'],
        big: ['How fast they moved and if they traveled in groups', 'What sound they made', 'How many babies they had', 'The color of their eyes'],
        hint: at('Remember your running footprints.', 'Look at step spacing and how many tracks line up.'),
        explanation: at('Yes! Footprints show how they moved.', 'Correct! Spacing shows speed, and side-by-side tracks show herds.'),
      },
      {
        key: 'feathers',
        emoji: '🪶',
        title: 'Feathered Dinosaurs',
        summary: at('Some dinosaurs had feathers.', 'Fossils in fine rock show that many dinosaurs had feathers.'),
        prompt: at('How do we know some dinosaurs had feathers?', 'How do scientists know many dinosaurs had feathers?'),
        little: ['Feathers were saved in rock', 'A bird told us', 'From cartoons'],
        big: ['Feathers preserved in fine-grained rock', 'From old cave paintings', 'From DNA in amber', 'From a guess'],
        hint: at('Very fine mud can save delicate things.', 'It comes from actual fossils, not drawings.'),
        explanation: at('Yes! Real fossil feathers were found.', 'Right! Fine rock preserved the feathers.'),
      },
      {
        key: 'color',
        emoji: '🎨',
        title: 'Dinosaur Colors',
        summary: at('Tiny color specks showed one dinosaur had a striped tail.', 'Fossil melanosomes revealed Sinosauropteryx had a reddish-brown and white striped tail.'),
        prompt: at('How did scientists learn a dinosaur’s colors?', 'How have scientists figured out some dinosaurs’ colors?'),
        little: ['From tiny color specks in feathers', 'They guessed', 'From paint on the bones'],
        big: ['Tiny color packets called melanosomes', 'From the color of the rock', 'From dinosaur photographs', 'From the bone color'],
        hint: at('The clue was hiding in feathers.', 'Birds today have the same tiny packets.'),
        explanation: at('Yes! Tiny color specks in fossil feathers.', 'Correct! Melanosomes, compared with living birds.'),
      },
    ],
  },

  /* 3. BIRDS ARE LIVING DINOSAURS ------------------------------------------- */
  {
    id: 'di-birds',
    title: 'Birds Are Living Dinosaurs',
    subtitle: at('The bird outside your window is a dinosaur!', 'Theropods, Archaeopteryx, wishbones, and the real Velociraptor'),
    emoji: '🐦',
    palette: 'emerald',
    sticker: { title: 'Dino-Bird Buddy', description: 'Found the dinosaurs that still live today!' },
    slides: [
      {
        title: at('Dinosaurs Are Still Here!', 'Birds Are Dinosaurs'),
        narration: at(
          'Guess what? Birds are dinosaurs! They come from small, feathery dinosaurs that lived long ago. A chicken is a living dinosaur!',
          'Birds evolved from small, feathered meat-eating dinosaurs called theropods, the same group as T. rex. So scientists say birds are living dinosaurs, and not all dinosaurs died out.'
        ),
        scienceWord: {
          term: 'Theropod',
          pronunciation: 'THAIR-oh-pod',
          meaning: at('A group of dinosaurs that walked on two legs, like T. rex.', 'Two-legged, mostly meat-eating dinosaurs; birds belong to this group.'),
        },
      },
      {
        title: at('The Real Velociraptor', 'Velociraptor: Smaller and Fluffier'),
        narration: at(
          'In movies, Velociraptor is huge and scaly. The real one was about as big as a turkey and covered in feathers!',
          'Real Velociraptor was about the size of a large turkey, with a long stiff tail, and it had feathers. Scientists found bumps on its arm bone where feathers attached, like the bumps on bird wing bones.'
        ),
      },
      {
        title: at('A Dinosaur With Wings', 'Archaeopteryx'),
        narration: at(
          'Long ago there was a crow-sized dinosaur with wings and teeth called Archaeopteryx. It was part dinosaur, part bird!',
          'Archaeopteryx lived about 150 million years ago. It had feathered wings like a bird but also teeth, claws on its wings, and a long bony tail like other dinosaurs.'
        ),
        whoaFact: at('Archaeopteryx had teeth and claws on its wings!', 'Archaeopteryx fossils were first described in 1861, just after scientists started thinking about evolution.'),
      },
      {
        title: at('Bird Bodies, Dino Bodies', 'Shared Skeleton Clues'),
        narration: at(
          'Birds and dinosaurs like T. rex share a wishbone and bones with air spaces inside. That is how we know they are family!',
          'Birds and theropods share many features: a wishbone (fused collarbones), hollow air-filled bones, three main forward toes, and nesting and egg-brooding behavior.'
        ),
        tryItNow: at(
          'Next time you see a pigeon or chicken, look at its scaly feet. Dinosaur feet!',
          'Watch a pigeon walk. Notice the three forward toes and scaly legs, just like theropod footprints.'
        ),
      },
    ],
    labPrompt: at('Tap each dino-bird, then order them from smallest to biggest!', 'Discover each animal, then order them from smallest to biggest.'),
    lab: {
      title: 'Dino-Bird Family Tree',
      items: [
        { id: 'hummingbird', emoji: '🐦', name: 'Hummingbird', fact: at('A teeny tiny living dinosaur!', 'The bee hummingbird is the smallest living dinosaur.') },
        { id: 'chicken', emoji: '🐔', name: 'Chicken', fact: at('A chicken is a living dinosaur!', 'A modern theropod descendant with a wishbone.') },
        { id: 'raptor', emoji: '🐾', name: 'Velociraptor', fact: at('Turkey-sized and feathered!', 'About turkey-sized, with feathers and a stiff tail.') },
        { id: 'ostrich', emoji: '🪶', name: 'Ostrich', fact: at('The biggest bird alive today!', 'The largest living bird, taller than a grown-up.') },
        { id: 'trex', emoji: '🦖', name: 'T. rex', fact: at('A giant cousin of birds!', 'A huge theropod, in the same big group that birds came from.') },
      ],
      sort: {
        prompt: at('Line them up from smallest to biggest!', 'Order them from smallest to largest.'),
        order: ['hummingbird', 'chicken', 'raptor', 'ostrich', 'trex'],
        firstLabel: 'Tiny',
        lastLabel: 'Giant',
      },
    },
    facts: [
      {
        key: 'living',
        emoji: '🐔',
        title: 'Birds Are Dinosaurs',
        summary: at('Birds are living dinosaurs.', 'Birds evolved from feathered theropod dinosaurs, so they are living dinosaurs.'),
        prompt: at('Which animal is a living dinosaur?', 'Why do scientists call birds living dinosaurs?'),
        little: ['A chicken', 'A cat', 'A frog'],
        big: ['They evolved from feathered theropod dinosaurs', 'They lay eggs like turtles', 'They are as big as dinosaurs', 'They live in caves'],
        hint: at('It has feathers and scaly feet.', 'Think about who their ancestors were.'),
        explanation: at('Yes! Birds like chickens are living dinosaurs.', 'Right! Birds come from theropods, so they are dinosaurs.'),
      },
      {
        key: 'raptor',
        emoji: '🦖',
        title: 'Real Velociraptor',
        summary: at('Velociraptor was turkey-sized with feathers.', 'Real Velociraptor was about turkey-sized and feathered (quill knobs on its arm).'),
        prompt: at('What was the real Velociraptor like?', 'What was the real Velociraptor like?'),
        little: ['Turkey-sized with feathers', 'As big as a house', 'Made of metal'],
        big: ['About turkey-sized, with feathers', 'Taller than a giraffe and scaly', 'A swimming reptile', 'A flying pterosaur'],
        hint: at('Smaller than in the movies!', 'Its arm bones had feather bumps.'),
        explanation: at('Yes! Small and fluffy, not a movie monster.', 'Correct! About turkey-sized and feathered.'),
      },
      {
        key: 'archaeo',
        emoji: '🪶',
        title: 'Archaeopteryx',
        summary: at('Archaeopteryx had wings, feathers, and teeth.', 'Archaeopteryx (~150 million years ago) had feathered wings plus teeth and a bony tail.'),
        prompt: at('Which ancient animal had wings and teeth?', 'What made Archaeopteryx important?'),
        little: ['Archaeopteryx', 'A goldfish', 'A puppy'],
        big: ['It mixed bird features with dinosaur features', 'It was the biggest dinosaur', 'It lived in the deep sea', 'It was a giant insect'],
        hint: at('A long name that starts with "Ar".', 'Feathered wings, but also teeth and a bony tail.'),
        explanation: at('Yes! Archaeopteryx was part bird, part dinosaur.', 'Right! It shows the link between dinosaurs and birds.'),
      },
      {
        key: 'wishbone',
        emoji: '🦴',
        title: 'Shared Wishbone',
        summary: at('Birds and T. rex both have a wishbone.', 'Birds and theropods share a wishbone, hollow air-filled bones, and three forward toes.'),
        prompt: at('What bone do birds and T. rex both have?', 'Which feature do birds share with theropods like T. rex?'),
        little: ['A wishbone', 'A shell', 'A trunk'],
        big: ['A wishbone and hollow bones', 'Gills', 'A turtle shell', 'Six legs'],
        hint: at('You make a wish with it!', 'It is made of two fused collarbones.'),
        explanation: at('Yes! Both have a wishbone.', 'Correct! Wishbones and air-filled bones show they are family.'),
      },
    ],
  },

  /* 4. THE ASTEROID --------------------------------------------------------- */
  {
    id: 'di-asteroid',
    title: 'The Asteroid & Earth’s Reset',
    subtitle: at('The giant space rock that changed the world!', 'The Chicxulub impact, a dark sky, and who survived'),
    emoji: '☄️',
    palette: 'orange',
    sticker: { title: 'Impact Investigator', description: 'Solved the mystery of the dinosaur asteroid!' },
    slides: [
      {
        title: at('A Rock From Space', 'The Chicxulub Asteroid'),
        narration: at(
          'Sixty-six million years ago, a giant space rock called an asteroid crashed into Earth. It was as wide as a big city!',
          'About 66 million years ago, an asteroid roughly 10 kilometers (about 6 miles) wide slammed into Earth near what is now Mexico’s Yucatán Peninsula. It left a crater called Chicxulub, roughly 150 to 200 kilometers across.'
        ),
        scienceWord: {
          term: 'Asteroid',
          pronunciation: 'ASS-ter-oyd',
          meaning: at('A big rock flying through space.', 'A rocky object orbiting the Sun, smaller than a planet.'),
        },
      },
      {
        title: at('The Sky Went Dark', 'Dust Blocks the Sun'),
        narration: at(
          'The crash threw so much dust and smoke into the sky that sunlight was blocked. It got dark and cold, and many plants could not grow.',
          'The impact blasted dust, soot, and gas high into the sky. Sunlight was dimmed for years, temperatures dropped, and plants struggled to grow. When plants died, plant-eaters starved, and then meat-eaters did too.'
        ),
      },
      {
        title: at('Who Survived?', 'The Survivors'),
        narration: at(
          'The big dinosaurs disappeared, but some animals survived: birds, small furry mammals, crocodiles, turtles, and sharks!',
          'About three quarters of all species died out, including every non-bird dinosaur. Survivors included birds, small mammals, crocodiles, turtles, frogs, and sharks. Small animals that needed less food had a better chance.'
        ),
        whoaFact: at('Our mammal relatives were tiny back then, like mice!', 'Huge volcanic eruptions in India were also happening around the same time, adding to the trouble.'),
      },
      {
        title: at('A New Start', 'The Age of Mammals'),
        narration: at(
          'With the big dinosaurs gone, mammals had room to grow. Over a very long time, mammals got bigger, and much later, people came along!',
          'With the giant dinosaurs gone, mammals spread into new habitats and evolved into many new forms, from whales to bats to elephants. That is why scientists call the time since then the Age of Mammals.'
        ),
        tryItNow: at(
          'Drop a marble into a tray of flour. See the crater and the dust cloud it makes?',
          'Drop pebbles from different heights into a tray of flour sprinkled with cocoa. Higher drops make bigger craters and splash rays.'
        ),
      },
    ],
    labPrompt: at('Tap each event, then put the story in order!', 'Discover each event, then put the chain reaction in order.'),
    lab: {
      title: 'Impact Chain Reaction',
      items: [
        { id: 'impact', emoji: '☄️', name: 'Asteroid Hits', fact: at('A city-sized space rock crashes into Earth.', 'A ~10 km asteroid strikes near Mexico.') },
        { id: 'dust', emoji: '🌫️', name: 'Dust Fills the Sky', fact: at('Dust and smoke block the sunlight.', 'Soot and dust dim sunlight for years.') },
        { id: 'plants', emoji: '🥀', name: 'Plants Struggle', fact: at('Without sunlight, plants can’t grow.', 'Less sunlight means plants die back.') },
        { id: 'food', emoji: '🦕', name: 'Food Runs Out', fact: at('Big dinosaurs run out of food.', 'Food chains collapse from the bottom up.') },
        { id: 'mammals', emoji: '🐭', name: 'Mammals Spread', fact: at('Little mammals survive and grow!', 'Survivors like mammals fill the empty habitats.') },
      ],
      sort: {
        prompt: at('Put the asteroid story in order!', 'Order the chain of events after the impact.'),
        order: ['impact', 'dust', 'plants', 'food', 'mammals'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'size',
        emoji: '☄️',
        title: 'A Giant Asteroid',
        summary: at('A giant asteroid hit Earth 66 million years ago.', 'A roughly 10 km wide asteroid hit Earth about 66 million years ago.'),
        prompt: at('What hit Earth when the dinosaurs died out?', 'About how wide was the dinosaur-ending asteroid?'),
        little: ['A giant asteroid', 'A big snowball', 'A rocket ship'],
        big: ['About 10 km (6 miles)', 'About 10 meters', 'About 1,000 km', 'As wide as the Moon'],
        hint: at('A big rock from space.', 'It was about as wide as a big city.'),
        explanation: at('Yes! A giant space rock.', 'Right! About 10 kilometers wide.'),
      },
      {
        key: 'crater',
        emoji: '🇲🇽',
        title: 'The Chicxulub Crater',
        summary: at('The crater is in Mexico.', 'The impact crater, Chicxulub, lies under Mexico’s Yucatán Peninsula.'),
        prompt: at('Where did the asteroid land?', 'Where is the Chicxulub crater?'),
        little: ['Near Mexico', 'On the Moon', 'At the North Pole'],
        big: ['Mexico’s Yucatán Peninsula', 'The Sahara Desert', 'Antarctica', 'The middle of Australia'],
        hint: at('A country south of the United States.', 'It is partly under the Gulf of Mexico.'),
        explanation: at('Yes! It hit near Mexico.', 'Correct! Chicxulub, on the Yucatán Peninsula.'),
      },
      {
        key: 'dark',
        emoji: '🌫️',
        title: 'Why Dinosaurs Starved',
        summary: at('Dust blocked the Sun, so plants and food ran out.', 'Dust and soot dimmed sunlight, plants died back, and food chains collapsed.'),
        prompt: at('Why did the big dinosaurs run out of food?', 'How did the impact cause so many extinctions?'),
        little: ['Dust blocked the Sun, so plants died', 'They ate too much candy', 'It got too sunny'],
        big: ['Blocked sunlight collapsed food chains', 'Every dinosaur was hit directly', 'Too much rain made them float away', 'They all migrated to Mars'],
        hint: at('Plants need sunlight to grow.', 'Start with what plants need.'),
        explanation: at('Yes! No sunlight, no plants, no food.', 'Right! Food chains collapsed from the bottom up.'),
      },
      {
        key: 'survivors',
        emoji: '🐊',
        title: 'Who Survived',
        summary: at('Birds, small mammals, and crocodiles survived.', 'About three quarters of species died, but birds, small mammals, crocodiles, and turtles survived.'),
        prompt: at('Which animals survived the asteroid?', 'Which group survived the extinction 66 million years ago?'),
        little: ['Birds and small mammals', 'T. rex', 'Triceratops'],
        big: ['Birds, small mammals, and crocodiles', 'T. rex and Triceratops', 'Every animal survived', 'Only giant dinosaurs'],
        hint: at('Small animals needed less food.', 'One survivor group is still dinosaurs!'),
        explanation: at('Yes! Small animals like birds and mammals made it.', 'Correct! Birds, small mammals, crocodiles, and more survived.'),
      },
    ],
  },
];

export const DINO_SEGMENT: Segment = {
  id: SEG,
  order: 4,
  title: 'Dinosaurs & Fossils',
  tagline: 'Dig up ancient bones and meet the dinosaurs that still fly today!',
  emoji: '🦖',
  accentHex: '#84CC16',
  gradientClass: 'from-lime-500 via-emerald-500 to-teal-600',
  status: 'live',
  lessons: DINO_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
