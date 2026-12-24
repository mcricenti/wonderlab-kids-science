import { ask, type VariantTable } from './types';

export const TINY_VARIANTS: VariantTable = {
  'tl-microbes-c-microbe': [
    ask(
      'Where can you find microbes?', ['Everywhere, even on you', 'Only on the Moon', 'Nowhere'], 'They are in the air, dirt, and water.',
      'What do we call living things that are too small to see without a microscope?', ['Microbes', 'Fossils', 'Minerals', 'Mammals'], '“Micro” means very small.'
    ),
    ask(
      'Are microbes big or tiny?', ['So tiny you can’t see them', 'As big as a cat', 'As big as a bus'], 'You need a microscope.',
      'Bacteria and yeast are both examples of what?', ['Microbes', 'Insects', 'Plants', 'Rocks'], 'You need a microscope to see a single one.'
    ),
  ],
  'tl-microbes-c-leeuwenhoek': [
    ask(
      'Antonie van Leeuwenhoek looked at a drop of water. What did he see?', ['Tiny wiggly creatures', 'A big fish', 'Nothing'], 'He used his own little microscope.',
      'What did Antonie van Leeuwenhoek build that let him see bacteria?', ['Tiny microscopes', 'Telescopes', 'Submarines', 'Cameras'], 'They had just one small lens.'
    ),
    ask(
      'What did Antonie van Leeuwenhoek make to see tiny things?', ['A microscope', 'A kite', 'A cake'], 'It makes tiny things look big.',
      'What does “animalcules”, Van Leeuwenhoek’s name for microbes, mean?', ['Little animals', 'Tiny plants', 'Water drops', 'Invisible ink'], 'The first part of the word is a clue.',
      ['Yes! He made his own little microscopes.', 'Right! He was the first person to see bacteria, and he called them little animals.']
    ),
  ],
  'tl-microbes-c-helpers': [
    ask(
      'What do the good bacteria in your tummy help you do?', ['Digest food', 'Tie your shoes', 'Fly'], 'They work on your lunch.',
      'How do the trillions of bacteria in your gut help you?', ['They help break down food', 'They help you see', 'They carry oxygen', 'They make bones'], 'They live where your food goes.'
    ),
    ask(
      'What tiny helper makes bread fluffy?', ['Yeast', 'Sand', 'Salt'], 'Bakers add it to dough.',
      'How does yeast make bread rise?', ['It gives off gas bubbles', 'It heats the oven', 'It adds water', 'It pushes with tiny arms'], 'Look at the little holes in a slice of bread.',
      ['Yes! Yeast is a tiny helper that makes bread fluffy.', 'Right! Yeast is a helpful microbe that gives off carbon dioxide bubbles.']
    ),
  ],
  'tl-microbes-c-wash': [
    ask(
      'What song can you sing twice while you wash your hands?', ['Happy Birthday', 'A one-second song', 'No song'], 'It takes about 20 seconds.',
      'How can you time 20 seconds of hand washing without a clock?', ['Sing Happy Birthday twice', 'Blink once', 'Say your name', 'Clap two times'], 'It is a song you hear at parties.'
    ),
    ask(
      'What does washing with soap do to germs?', ['Washes them away', 'Makes them bigger', 'Gives them a bath toy'], 'Down the drain!',
      'Why does soap work better than water alone?', ['It grabs oils and germs so water can rinse them off', 'It is colder', 'It smells nice', 'It dries your hands'], 'Oil and water don’t mix without help.'
    ),
  ],
  'tl-tardigrades-c-legs': [
    ask(
      'What tiny animal looks like a squishy bear with eight legs?', ['A tardigrade', 'An elephant', 'A goldfish'], 'It is also called a water bear.',
      'What is another name for a tardigrade?', ['Water bear', 'Sea horse', 'Dust mite', 'Pond flea'], 'It has chubby legs with claws and likes damp places.'
    ),
    ask(
      'Is a tardigrade bigger or smaller than a grain of sand?', ['Smaller', 'Bigger', 'As big as a house'], 'You need a microscope to see it well.',
      'About how big is a tardigrade?', ['Less than a millimeter', 'About a centimeter', 'About as long as your hand', 'About a meter'], 'It is a micro-animal.'
    ),
  ],
  'tl-tardigrades-c-tun': [
    ask(
      'You add water to a dried-up tardigrade. What can happen?', ['It wakes up', 'It turns to stone', 'It pops'], 'It was only waiting.',
      'What can bring a tardigrade back from its dried-up tun state?', ['Water', 'Sunlight', 'Music', 'Salt'], 'It is the thing it lost when it dried out.'
    ),
    ask(
      'How does a tardigrade stay safe when it gets very dry?', ['It curls into a tiny ball', 'It runs away', 'It builds a house'], 'It pulls in its legs.',
      'What does a tardigrade lose almost all of when it becomes a tun?', ['Its water', 'Its legs', 'Its eyes', 'Its claws'], 'Its home has dried out, and so does it.'
    ),
  ],
  'tl-tardigrades-c-space': [
    ask(
      'Tardigrades went to outer space. Did some come back alive?', ['Yes', 'No', 'They never went'], 'They are super tough.',
      'Some tardigrades survived a trip into space. What state were they in?', ['Dried up', 'Frozen in ice', 'Swimming in water', 'Fast asleep in moss'], 'They are toughest when they are a tun.'
    ),
    ask(
      'Which tiny animal took a trip to space in 2007?', ['A tardigrade', 'A ladybug', 'A hamster'], 'It is a water bear.',
      'What is dangerous about the vacuum of space that dried tardigrades survived?', ['There is no air', 'There is too much rain', 'There is too much noise', 'There are too many plants'], 'A vacuum is empty.',
      ['Yes! Tardigrades went to space, and some came back alive.', 'Right! Space has no air, and many dried tardigrades still survived it in 2007.']
    ),
  ],
  'tl-tardigrades-c-everywhere': [
    ask(
      'You want to find a tardigrade. Where could you look?', ['In damp moss', 'On the Sun', 'In a book'], 'They like wet, squishy places.',
      'Where near your home might you find a tardigrade?', ['In damp moss', 'On a hot stove', 'In a dry cracker', 'Inside a light bulb'], 'They like to live in wet places.',
      ['Yes! Tardigrades live all over the world, and they like damp moss.', 'Right! They live in moss, soil, ponds, and the ocean on every continent.']
    ),
    ask(
      'Can tardigrades live in icy Antarctica?', ['Yes', 'No', 'Only in summer camp'], 'They live all over the world.',
      'On how many continents do tardigrades live?', ['All of them', 'Only one', 'None', 'Only three'], 'Even Antarctica counts.'
    ),
  ],
  'tl-skin-c-microbiome': [
    ask(
      'Are most of the tiny bacteria on your skin friends or enemies?', ['Friends', 'Enemies', 'There are none'], 'They help keep bad germs away.',
      'What is the community of microbes living on your skin called?', ['The skin microbiome', 'The skeleton', 'The atmosphere', 'The food chain'], '“Micro” means tiny.'
    ),
    ask(
      'Friendly bacteria take up all the room on your skin. Who has no space?', ['Bad germs', 'Your freckles', 'Your fingers'], 'There is no seat left for them.',
      'How do friendly skin bacteria stop harmful germs?', ['They take up the space', 'They make you sneeze', 'They turn your skin blue', 'They wash your hands'], 'Think of a bus with no empty seats.'
    ),
  ],
  'tl-skin-c-mites': [
    ask(
      'Tiny mites live near eyelashes. Do they hurt?', ['No, they are harmless', 'Yes, a lot', 'Only on Fridays'], 'You can’t even feel them.',
      'Should most people worry about Demodex mites? Why?', ['No, they are usually harmless', 'Yes, they eat eyelashes', 'Yes, they can fly', 'No, they are not real'], 'Most adults have them and never notice.'
    ),
    ask(
      'Can you see the mites near a grown-up’s eyelashes?', ['No, they are too tiny', 'Yes, they are big', 'Yes, they wave'], 'You would need a microscope.',
      'Where on the body do Demodex mites mostly live?', ['In hair follicles near eyelashes and nose', 'Under fingernails', 'Inside bones', 'In the stomach'], 'They like the tiny holes hair grows from.'
    ),
  ],
  'tl-skin-c-renew': [
    ask(
      'Where does your new skin grow?', ['Under the old skin', 'On your shirt', 'In your shoes'], 'It pushes up from below.',
      'Where do new skin cells form before they move up?', ['Underneath the outer layer', 'On top of the outer layer', 'In your blood', 'In your bones'], 'The oldest cells are on the outside.'
    ),
    ask(
      'Do you have the same outside skin as last year?', ['No, new skin grew', 'Yes, the very same', 'I have no skin'], 'Old skin flakes off in tiny bits.',
      'What is the very outside of your skin made of?', ['Flat, dead cells', 'Living muscle', 'Tiny bones', 'Hair'], 'They flake off, and new ones replace them.',
      ['Yes! New skin grows and old skin flakes off.', 'Right! Flat, dead cells form the outside, and the layer renews itself roughly every month.']
    ),
  ],
  'tl-skin-c-shield': [
    ask(
      'You get a little cut. What should you do first?', ['Clean it', 'Put mud on it', 'Hide it'], 'Wash the germs away.',
      'You scrape your knee. What two things should you do?', ['Clean it and cover it', 'Ignore it and rub it', 'Scratch it and poke it', 'Paint it and blow on it'], 'Get germs off, then keep them out.'
    ),
    ask(
      'Your skin is like a wall. What does a cut make in the wall?', ['A door for germs', 'A window for birds', 'A place for toys'], 'Germs can sneak in there.',
      'What makes unbroken skin such a good defense?', ['Germs can’t easily get through it', 'It is always warm', 'It is colorful', 'It can taste germs'], 'Think of a wall with no holes.'
    ),
  ],
};
