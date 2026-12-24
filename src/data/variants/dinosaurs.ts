import { ask, type VariantTable } from './types';

export const DINO_VARIANTS: VariantTable = {
  'di-fossils-c-what': [
    ask(
      'Can a dinosaur footprint be a fossil?', ['Yes', 'No, only bones can', 'No, only teeth can'], 'Fossils can be lots of different clues.',
      'Name something besides a bone that can become a fossil.', ['A footprint', 'A shadow', 'A sound', 'A smell'], 'Think of the clues an animal leaves behind.'
    ),
    ask(
      'Where do we usually find fossils?', ['In rock', 'In the clouds', 'In the fridge'], 'It is hard and in the ground.',
      'What do we call the remains or traces of ancient life preserved in rock?', ['Fossils', 'Magma', 'Crystals', 'Sediment'], 'Paleontologists dig them up.'
    ),
  ],
  'di-fossils-c-stone': [
    ask(
      'What happens to a buried bone after a very, very long time?', ['It can turn to stone', 'It turns to candy', 'It grows into a tree'], 'Tiny bits of rock fill it up.',
      'What does mineral-rich water do to a buried bone over a very long time?', ['Slowly turns it to stone', 'Washes it clean', 'Makes it grow', 'Turns it to coal'], 'The minerals get left behind inside the bone.'
    ),
    ask(
      'What helps keep dinosaur bones safe so they can turn into fossils?', ['Getting buried in mud or sand', 'Sitting in the sunshine', 'Being carried away'], 'It covers them up fast.',
      'Why are fossils rare?', ['Most animals rot before they are buried', 'Most animals have no bones', 'Rocks eat the bones', 'Scientists hide them'], 'A body has to be covered quickly.',
      ['Yes! Mud or sand covers the bones, and then rock slowly fills them.', 'Right! Only bodies that are buried quickly have a good chance to turn into fossils.']
    ),
  ],
  'di-fossils-c-paleo': [
    ask(
      'What does a paleontologist look for?', ['Fossils', 'Lost socks', 'Pirate gold'], 'They come from long, long ago.',
      'What does a paleontologist study?', ['Fossils', 'Planets', 'Weather', 'Computers'], '“Paleo” means ancient.'
    ),
    ask(
      'What tool does a fossil hunter use to be super careful?', ['A little brush', 'A bulldozer', 'A baseball bat'], 'Sweep, sweep, gently!',
      'Why do paleontologists wrap big fossil bones in plaster?', ['To protect them while moving them', 'To make them whiter', 'To make them grow', 'To hide them'], 'Doctors do the same for a broken arm.',
      ['Yes! Fossil hunters use little brushes to dig carefully.', 'Right! Plaster jackets keep fragile fossils safe on the trip.']
    ),
  ],
  'di-fossils-c-when': [
    ask(
      'Who came first: dinosaurs or people?', ['Dinosaurs', 'People', 'They came together'], 'No person ever saw a T. rex alive.',
      'Did humans ever see a living T. rex? Explain.', ['No, T. rex died out long before humans', 'Yes, cave people hunted them', 'Yes, but only in Africa', 'No, T. rex lived under the sea'], 'There were tens of millions of years in between.'
    ),
    ask(
      'Were there people around to ride a dinosaur?', ['No, people came much later', 'Yes, every day', 'Yes, on weekends'], 'They missed each other by a very long time.',
      'What happened to the non-bird dinosaurs about 66 million years ago?', ['They died out', 'They first appeared', 'They learned to swim', 'They met the first humans'], 'An asteroid was part of the story.'
    ),
  ],
  'di-looks-c-teeth': [
    ask(
      'A dinosaur has flat teeth. What did it eat?', ['Plants', 'Meat', 'Rocks for lunch'], 'Flat teeth are good for munching.',
      'What do rows of flat, grinding teeth tell you about a dinosaur?', ['It ate plants', 'It ate meat', 'It could fly', 'It lived in water'], 'Tough leaves need chopping and grinding.'
    ),
    ask(
      'What part of a dinosaur tells us what it ate?', ['Its teeth', 'Its toes', 'Its tail'], 'You use yours to chew.',
      'You find a fossil tooth with saw-like edges. What was it good for?', ['Slicing meat', 'Grinding leaves', 'Cracking open rocks', 'Filtering water'], 'Think of a steak knife.'
    ),
  ],
  'di-looks-c-tracks': [
    ask(
      'You see lots of dinosaur footprints side by side. What does that tell you?', ['They walked in a group', 'They could fly', 'They had shoes'], 'Many friends walking together!',
      'Scientists find many trackways side by side. What does that suggest?', ['The dinosaurs traveled as a herd', 'One dinosaur walked in circles', 'The dinosaurs could fly', 'The rock was painted'], 'Think of a group of elephants walking.'
    ),
    ask(
      'What fossil clue shows how a dinosaur walked?', ['Its footprints', 'Its eggs', 'Its teeth'], 'You leave them at the beach.',
      'How can fossil footprints help scientists estimate a dinosaur’s speed?', ['By the spacing between steps', 'By their color', 'By their smell', 'By how deep the ocean was'], 'Compare your steps when you walk and when you run.'
    ),
  ],
  'di-looks-c-feathers': [
    ask(
      'Were all dinosaurs scaly?', ['No, some had feathers', 'Yes, every one', 'No, they had wool'], 'Fossils show some were fluffy.',
      'What soft body covering has been found preserved with many dinosaur fossils?', ['Feathers', 'Wool', 'Shells', 'Plastic'], 'Birds have them too.'
    ),
    ask(
      'What kind of mud can save the shape of a feather?', ['Very fine, soft mud', 'Big chunky rocks', 'Snow'], 'Small grains keep small details.',
      'Why is very fine-grained rock so good at preserving feathers?', ['It keeps tiny details', 'It is very hot', 'It is always red', 'It is full of holes'], 'Compare a footprint in fine mud and one in gravel.',
      ['Yes! Fine mud can save the shape of feathers.', 'Right! Fine grains can record details as small as feathers.']
    ),
  ],
  'di-looks-c-color': [
    ask(
      'What did tiny specks in feathers tell scientists?', ['A dinosaur’s color', 'A dinosaur’s name', 'A dinosaur’s birthday'], 'It might be red or brown or white.',
      'What do fossil melanosomes help scientists figure out?', ['The color of a dinosaur', 'The weight of a dinosaur', 'The sound of a dinosaur', 'The age of a dinosaur'], 'Living birds have them in their feathers too.'
    ),
    ask(
      'One little dinosaur had a special tail. What did it look like?', ['Stripes of reddish-brown and white', 'Plain blue', 'Purple with dots'], 'It was stripy!',
      'What did scientists learn about the small dinosaur Sinosauropteryx?', ['It had a striped reddish-brown and white tail', 'It was bright blue all over', 'It was see-through', 'It had no tail'], 'The clue was in its feathers.'
    ),
  ],
  'di-birds-c-living': [
    ask(
      'Are all the dinosaurs gone?', ['No, birds are dinosaurs', 'Yes, every one', 'No, they are hiding in caves'], 'Look out the window. Tweet, tweet!',
      'Did every kind of dinosaur die out? Explain.', ['No, birds are living dinosaurs', 'Yes, none are left', 'No, lizards are dinosaurs', 'Yes, but they came back'], 'One group with feathers is still here.'
    ),
    ask(
      'What animals today came from small, feathery dinosaurs?', ['Birds', 'Cats', 'Fish'], 'They have wings.',
      'What group of dinosaurs did birds evolve from?', ['Theropods', 'Mammals', 'Long-necked plant-eaters', 'Crocodiles'], 'T. rex was in this group too.'
    ),
  ],
  'di-birds-c-raptor': [
    ask(
      'About how big was a real Velociraptor?', ['As big as a turkey', 'As big as a bus', 'As small as an ant'], 'Gobble, gobble!',
      'Movies show Velociraptor as huge. About how big was it really?', ['About the size of a turkey', 'About the size of a horse', 'About the size of an elephant', 'About the size of a mouse'], 'Think of a big farm bird.'
    ),
    ask(
      'What covered a real Velociraptor?', ['Feathers', 'Fur', 'Shiny metal'], 'It was a bit like a bird.',
      'What do movies often get wrong about Velociraptor’s skin?', ['It really had feathers', 'It really had fur', 'It really had a shell', 'It really had no skin'], 'Bumps on its arm bone were the clue.'
    ),
  ],
  'di-birds-c-archaeo': [
    ask(
      'Archaeopteryx had wings like a bird. What did it have in its mouth?', ['Teeth', 'A whistle', 'Nothing'], 'Birds today don’t have them.',
      'Which parts of Archaeopteryx were NOT like a modern bird?', ['Its teeth and long bony tail', 'Its feathers', 'Its wings', 'Its eyes'], 'They were more like other dinosaurs.'
    ),
    ask(
      'What was Archaeopteryx a mix of?', ['A bird and a dinosaur', 'A cat and a dog', 'A fish and a frog'], 'It had wings and teeth.',
      'About how long ago did Archaeopteryx live?', ['About 150 million years ago', 'About 150 years ago', 'About 1,500 years ago', 'About 150 billion years ago'], 'It was in the time of the dinosaurs.'
    ),
  ],
  'di-birds-c-wishbone': [
    ask(
      'What do bird bones and T. rex bones both have inside?', ['Air spaces', 'Chocolate', 'Sand'], 'They are partly hollow.',
      'What is special about the bones of birds and many theropods?', ['They are hollow and air-filled', 'They are made of metal', 'They are soft as jelly', 'They are solid stone when alive'], 'It makes them lighter.'
    ),
    ask(
      'A wishbone is in a chicken. What giant dinosaur had one too?', ['T. rex', 'A whale', 'A woolly mammoth'], 'Roar!',
      'What is a wishbone made of?', ['Two collarbones joined together', 'Two ribs joined together', 'A piece of the skull', 'Two toes joined together'], 'Feel the bones just below your neck.',
      ['Yes! T. rex and birds both have a wishbone.', 'Right! A wishbone is a pair of fused collarbones, and birds and theropods both have one.']
    ),
  ],
  'di-asteroid-c-size': [
    ask(
      'What is an asteroid?', ['A giant space rock', 'A kind of dinosaur', 'A big cloud'], 'It came from space.',
      'What crashed into Earth about 66 million years ago?', ['An asteroid', 'The Moon', 'A comet made of lava', 'Another planet'], 'It was a rock from space.'
    ),
    ask(
      'Was the dinosaur asteroid small or big?', ['As wide as a big city', 'As small as a pea', 'As small as a car'], 'It was giant!',
      'When did the 10-kilometer-wide asteroid hit Earth?', ['About 66 million years ago', 'About 66 years ago', 'About 6,000 years ago', 'About 4 billion years ago'], 'It is when the non-bird dinosaurs died out.'
    ),
  ],
  'di-asteroid-c-crater': [
    ask(
      'What did the asteroid leave in the ground near Mexico?', ['A giant hole called a crater', 'A tall tower', 'A rainbow'], 'It is what a big crash makes.',
      'What is Chicxulub?', ['The crater left by the asteroid', 'A feathered dinosaur', 'A volcano in Hawaii', 'A kind of fossil'], 'It is more than 100 kilometers across.'
    ),
    ask(
      'Where could you go to be near the dinosaur asteroid’s crater?', ['Mexico', 'The Moon', 'Antarctica'], 'It is a warm country.',
      'In which country is the crater from the dinosaur-ending asteroid?', ['Mexico', 'Canada', 'India', 'Egypt'], 'It is under the Yucatán Peninsula.'
    ),
  ],
  'di-asteroid-c-dark': [
    ask(
      'After the asteroid, the sky got dusty. What did the dust block?', ['Sunlight', 'Music', 'The ocean'], 'Plants need it to grow.',
      'What blocked the sunlight after the asteroid hit?', ['Dust and soot in the sky', 'A swarm of birds', 'The Moon', 'Tall trees'], 'The crash threw it high into the air.'
    ),
    ask(
      'The plants died. Who got hungry next?', ['The plant-eating dinosaurs', 'The rocks', 'The clouds'], 'Who eats leaves?',
      'After the plants died back, why did the meat-eaters starve too?', ['Their prey, the plant-eaters, died', 'They only ate leaves', 'They lost their teeth', 'They moved to the sea'], 'Follow the food chain one step at a time.'
    ),
  ],
  'di-asteroid-c-survivors': [
    ask(
      'Did every animal die when the asteroid hit?', ['No, some small animals lived', 'Yes, all of them', 'Only fish lived'], 'Birds are still here!',
      'What helped some animals survive after the asteroid?', ['Being small and needing less food', 'Being the biggest', 'Being able to roar', 'Living only on plants'], 'Food was very hard to find.'
    ),
    ask(
      'Name a furry kind of animal that lived through the asteroid.', ['Small mammals', 'Teddy bears', 'T. rex'], 'Mice, cats, and people are this kind.',
      'About how much of Earth’s species died out 66 million years ago?', ['About three quarters', 'About one tenth', 'All of them', 'None of them'], 'Most kinds were lost, but not all.'
    ),
  ],
};
