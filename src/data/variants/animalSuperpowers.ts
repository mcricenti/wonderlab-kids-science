import { ask, type VariantTable } from './types';

export const SUPERPOWER_VARIANTS: VariantTable = {
  'as-echo-c-echo': [
    ask(
      'A bat squeaks and the sound bounces back. What is that called?', ['An echo', 'A song', 'A sneeze'], 'You hear it when you shout in a big, empty room.',
      'What is it called when an animal finds things by listening for echoes?', ['Echolocation', 'Migration', 'Camouflage', 'Hibernation'], 'It is “echo” plus a word about finding a place.'
    ),
    ask(
      'It is dark. How does a bat know a tree is there?', ['Its squeak bounces off the tree', 'It has a flashlight', 'It asks a friend'], 'It listens for the echo.',
      'An echo comes back to a bat very quickly. What does that tell the bat?', ['The object is close', 'The object is far away', 'The object is hot', 'Nothing is there'], 'A short trip takes less time.'
    ),
  ],
  'as-echo-c-ultra': [
    ask(
      'Bats squeak a lot. Why don’t we hear most of it?', ['The sounds are too high', 'They whisper', 'We are asleep'], 'Squeaky, squeakier, squeakiest!',
      'What does “ultrasonic” mean?', ['Too high-pitched for humans to hear', 'Very quiet', 'Very slow', 'Easy to hear'], '“Ultra” means beyond.'
    ),
    ask(
      'Are bat sounds high and squeaky or low and rumbly?', ['High and squeaky', 'Low and rumbly', 'Bats make no sound'], 'So high we can’t hear them!',
      'Some bat calls are as loud as a smoke alarm. Why don’t they hurt our ears at night?', ['They are too high-pitched for us to hear', 'Bats only call in winter', 'Bats live underground', 'The dark blocks sound'], 'Loudness and pitch are two different things.'
    ),
  ],
  'as-echo-c-dolphin': [
    ask(
      'What sound does a dolphin make to find fish?', ['Clicks', 'Barks', 'Moos'], 'Click, click, click!',
      'What is the melon on a dolphin’s forehead for?', ['Focusing its clicks', 'Storing food', 'Breathing', 'Seeing in color'], 'It works like a lens, but for sound.'
    ),
    ask(
      'A fish hides in the sand. How does a dolphin find it?', ['With clicks and echoes', 'With a shovel', 'With a map'], 'Bats do something like it too.',
      'What part of its head carries echoes to a dolphin’s ears?', ['Its jaw', 'Its tail', 'Its teeth', 'Its blowhole'], 'You move yours when you chew.'
    ),
  ],
  'as-echo-c-notblind': [
    ask(
      'People say “blind as a bat”. Is it true?', ['No, bats can see', 'Yes, they have no eyes', 'Yes, they wear glasses'], 'Bats have eyes that work.',
      'What is wrong with the saying “blind as a bat”?', ['Every bat can see', 'Bats have no ears', 'Bats are birds', 'Bats never fly'], 'Fruit bats even have big eyes.'
    ),
    ask(
      'Bats have eyes. What else helps them hunt in the dark?', ['Echoes', 'Candles', 'Glasses'], 'They listen for sounds bouncing back.',
      'If bats can see, why do many of them use echolocation?', ['It works in total darkness', 'Their eyes fall asleep', 'It is more fun', 'They dislike colors'], 'Eyes need light.'
    ),
  ],
  'as-senses-c-colors': [
    ask(
      'Who has more kinds of color sensors: you or a mantis shrimp?', ['A mantis shrimp', 'Me', 'We have the same'], 'You have 3.',
      'How many types of color receptors do human eyes have?', ['3', '12', '1', '100'], 'A mantis shrimp has at least 12.'
    ),
    ask(
      'What animal has super eyes with 12 or more color sensors?', ['A mantis shrimp', 'A worm', 'A clam'], 'It lives in the sea and punches fast.',
      'Which kind of light can a mantis shrimp see that we can’t?', ['Ultraviolet', 'Red', 'Green', 'Yellow'], 'It is also the light that gives you a sunburn.'
    ),
  ],
  'as-senses-c-punch': [
    ask(
      'What is a mantis shrimp super fast at?', ['Punching', 'Reading', 'Sleeping'], 'Pow! It cracks shells.',
      'A mantis shrimp’s strike makes something in the water that hits prey a second time. What is it?', ['Collapsing bubbles', 'Lightning', 'A whirlpool', 'Ink'], 'They pop with a lot of force.'
    ),
    ask(
      'A small sea animal can crack a snail shell with one punch. What is it?', ['A mantis shrimp', 'A jellyfish', 'A seahorse'], 'It has super eyes too.',
      'About how fast is a smasher mantis shrimp’s strike?', ['About 80 km/h', 'About 1 km/h', 'About 5 km/h', 'About 1,000 km/h'], 'It is about as fast as a car on a busy road.'
    ),
  ],
  'as-senses-c-shark': [
    ask(
      'Every living animal makes a tiny electric buzz. Which sea hunter can feel it?', ['A shark', 'A starfish', 'A sea sponge'], 'It has lots of sharp teeth.',
      'How can a shark find a fish it can’t see or smell?', ['By sensing its electric signals', 'By reading its mind', 'By tasting the sand', 'By using a light'], 'Muscles give off a tiny buzz.'
    ),
    ask(
      'What are the tiny holes on a shark’s snout for?', ['Feeling electric buzzes', 'Blowing bubbles', 'Breathing air'], 'They help it find hidden fish.',
      'Where are a shark’s electricity-sensing pores?', ['On its snout', 'On its tail', 'On its fins', 'On its belly'], 'It points them at its prey.'
    ),
  ],
  'as-senses-c-bee': [
    ask(
      'Some flowers have secret stripes that we can’t see. Who can see them?', ['Bees', 'Rocks', 'Clouds'], 'Buzz, buzz!',
      'How are ultraviolet patterns on flowers like landing strips?', ['They guide bees to the nectar', 'They light up at night', 'They are made of concrete', 'They stop bees from landing'], 'Think about how a pilot finds the runway.'
    ),
    ask(
      'What do the secret stripes on a flower show a bee?', ['Where the sweet nectar is', 'Where the beach is', 'What time it is'], 'It is yummy bee food.',
      'What can bees see on flowers that people can’t?', ['Ultraviolet patterns', 'Green leaves', 'Red petals', 'Tiny words'], 'It is a kind of light our eyes miss.'
    ),
  ],
  'as-migrate-c-tern': [
    ask(
      'Where does the Arctic tern fly every year?', ['From near one pole to near the other', 'Around the block', 'To the Moon'], 'It goes from the top of the world to the bottom.',
      'Which two parts of the world does the Arctic tern travel between?', ['The Arctic and Antarctica', 'Africa and Asia', 'Canada and Mexico', 'Hawaii and Japan'], 'One is in its name, and the other is at the opposite end.'
    ),
    ask(
      'Is the Arctic tern a big whale or a small bird?', ['A small bird', 'A big whale', 'A tiny bug'], 'It flies a very, very long way.',
      'About how far does an Arctic tern travel in a year?', ['About 70,000 km', 'About 70 km', 'About 700 km', 'About 7 million km'], 'It is more than once around the whole Earth.'
    ),
  ],
  'as-migrate-c-monarch': [
    ask(
      'Which insect flies all the way to Mexico for winter?', ['The monarch butterfly', 'The ant', 'The ladybug'], 'It has pretty orange wings.',
      'Which insect migrates up to about 4,800 kilometers to mountain forests in Mexico?', ['The monarch butterfly', 'The honeybee', 'The firefly', 'The dragonfly'], 'It has orange and black wings.'
    ),
    ask(
      'Does one butterfly fly to Mexico and all the way back?', ['No, its babies and grandbabies finish the trip', 'Yes, in one day', 'Yes, on a plane'], 'It takes a few families of butterflies.',
      'How do monarchs get back north in spring?', ['Several generations share the trip', 'One butterfly flies it all', 'The wind carries them in a day', 'They never go back'], 'Think of a relay race.'
    ),
  ],
  'as-migrate-c-turtle': [
    ask(
      'A mother sea turtle wants to lay eggs. Where does she go?', ['Near the beach where she hatched', 'Up a mountain', 'Into a tree'], 'She goes back home.',
      'Where do many female sea turtles return to nest?', ['Near the beach where they hatched', 'The deep sea floor', 'Any riverbank', 'A coral reef'], 'It is a place they knew as babies.'
    ),
    ask(
      'What does a sea turtle use like a map?', ['Earth’s magnetism', 'A phone', 'A road sign'], 'A compass uses it too.',
      'What do sea turtles and a compass have in common?', ['Both respond to Earth’s magnetic field', 'Both are made of metal', 'Both need batteries', 'Both float on air'], 'It comes from deep inside Earth.'
    ),
  ],
  'as-migrate-c-why': [
    ask(
      'What does it mean when animals migrate?', ['They take a long trip', 'They take a long nap', 'They change color'], 'Think of birds flying south.',
      'What are three reasons animals migrate?', ['Food, safe places for babies, and escaping harsh seasons', 'Fun, games, and music', 'To see friends, shop, and rest', 'To get taller, faster, and louder'], 'Think about what a family of animals needs.'
    ),
    ask(
      'It is winter. Why is it hard for birds to find bugs to eat?', ['There are not many bugs', 'The bugs are too big', 'Birds hate bugs'], 'Brrr! Bugs don’t like the cold.',
      'Is it mostly the cold itself that makes many birds fly south?', ['No, it is mostly the lack of food', 'Yes, birds have no feathers', 'Yes, birds freeze in autumn', 'No, they get bored'], 'Insects and seeds are hard to find in winter.'
    ),
  ],
};
