import { ask, type VariantTable } from './types';

export const ANIMAL_VARIANTS: VariantTable = {
  'ah-camo-c-blend': [
    ask(
      'A brown moth sits on a brown tree. Is it easy or hard to see?', ['Hard', 'Easy', 'It glows'], 'They match!',
      'A tiger has stripes. How do they help it hunt?', ['They help it hide in tall grass', 'They scare the grass', 'They keep it cool', 'They make it faster'], 'Its prey can’t see it coming.',
      ['Yes! It blends in.', 'Right! Hunters use camouflage too.']
    ),
    ask(
      'You want to hide in green grass. What color shirt should you wear?', ['Green', 'Red', 'Orange'], 'Match the grass.',
      'A dark moth and a light moth rest on a dark tree trunk. Which one is a bird more likely to spot?', ['The light moth', 'The dark moth', 'Neither one', 'They look the same'], 'Which one doesn’t match?',
      ['Yes! Matching helps you hide.', 'Right! The light moth stands out on dark bark.']
    ),
  ],
  'ah-camo-c-fox': [
    ask(
      'What color is an arctic fox in summer?', ['Brown', 'White', 'Blue'], 'It matches the rocks and dirt.',
      'What would happen to a white fox after the snow melts?', ['It would be easy to spot', 'It would be harder to spot', 'It would melt too', 'Nothing would change'], 'What color is the ground now?',
      ['Yes! Brown like the ground.', 'Right! That is why it grows a brown coat for summer.']
    ),
    ask(
      'Does an arctic fox change its coat fast or slow?', ['Slow, over weeks', 'Fast, like a light', 'It takes its coat off'], 'Fur has to grow.',
      'An octopus can change color in a flash. Why can’t a fox?', ['New fur has to grow in', 'Foxes are shy', 'It is too cold', 'Foxes can’t see color'], 'Think about what holds the fox’s color.',
      ['Yes! New fur takes time to grow.', 'Right! Growing a new coat takes weeks.']
    ),
  ],
  'ah-camo-c-mimic': [
    ask(
      'Which bug looks just like a twig?', ['A stick insect', 'A ladybug', 'A bee'], 'Its name tells you.',
      'Why does a walking leaf insect sway as it walks?', ['To look like a leaf in the breeze', 'To keep warm', 'Because it is dizzy', 'To call its friends'], 'It isn’t just how it looks. It is how it moves.',
      ['Yes! It looks like a stick.', 'Right! It copies how a leaf moves, too.']
    ),
    ask(
      'What is a copycat animal called?', ['A mimic', 'A magnet', 'A mitten'], 'MIM-ik!',
      'A harmless snake has the same stripes as a dangerous one. How does that help it?', ['Hunters leave it alone', 'It becomes dangerous too', 'It hides in snow', 'It can fly'], 'It is bluffing!',
      ['Yes! Mimics copy something else.', 'Right! Looking dangerous can keep you safe.']
    ),
  ],
  'ah-camo-c-warn': [
    ask(
      'A bird eats a monarch and gets a tummy ache. Will it eat another one?', ['No', 'Yes, ten more', 'Only with ketchup'], 'It learned a lesson.',
      'How do monarch butterflies get their poison?', ['From the milkweed they ate as caterpillars', 'From bees', 'From the sun', 'They are born from poison'], 'It is what their caterpillars eat.',
      ['Yes, you’re right! It remembers that orange means yucky.', 'Right! They store it in their bodies.']
    ),
    ask(
      'Is a bright orange butterfly hiding?', ['No, it wants to be seen', 'Yes, very well', 'It is asleep'], 'It has a message for birds.',
      'You see a small, very brightly colored wild animal. What might its colors be saying?', ['I’m dangerous or taste bad', 'I’m lost', 'I’m cold', 'Please pet me'], 'It isn’t trying to hide.',
      ['Yes! Bright means: leave me alone!', 'Right! So look, but never touch.']
    ),
  ],
  'ah-foodweb-c-producer': [
    ask(
      'Where does grass get its food?', ['It makes it from sunshine', 'It eats bugs', 'From a store'], 'Leaves are little kitchens.',
      'Where does nearly all the energy in a food chain come from first?', ['The Sun', 'The soil', 'The top hunter', 'The Moon'], 'Producers catch it.',
      ['Yes! Plants make their own food.', 'Right! Producers turn sunlight into food.']
    ),
    ask(
      'A rabbit eats grass. A fox eats the rabbit. What would happen if there were no grass?', ['The rabbits would be hungry', 'The fox would eat rocks', 'Nothing'], 'What do rabbits eat?',
      'Why does every fox depend on plants, even though it eats rabbits?', ['Rabbits need plants to eat', 'Foxes sleep on plants', 'Plants hide the fox', 'Foxes water the plants'], 'Follow the chain back.',
      ['Yes! And then the fox would be hungry too.', 'Right! No plants, no rabbits, no foxes.']
    ),
  ],
  'ah-foodweb-c-energy': [
    ask(
      'Does one rabbit fill up a fox for its whole life?', ['No, it needs lots', 'Yes, just one', 'Foxes don’t eat'], 'You eat every day, too!',
      'What happens to most of the energy an animal gets from its food?', ['It is used for living or lost as heat', 'It is all saved for the next animal', 'It turns into sunlight', 'It goes back into the grass'], 'Moving and staying alive takes energy.',
      ['Yes, you’re right! One fox needs lots of rabbits.', 'Right! Only about 10% is passed along.']
    ),
    ask(
      'In a meadow, what is there the most of?', ['Grass', 'Rabbits', 'Foxes'], 'It is at the start of the food chain.',
      'Why are there so few top hunters in a food web?', ['Little energy is left by the time it reaches them', 'They are shy', 'They only eat plants', 'They don’t need food'], 'Only about 10% gets passed on at each step.',
      ['Yes! Lots of grass feeds everyone.', 'Right! It takes a huge base to feed a few hunters.']
    ),
  ],
  'ah-foodweb-c-decomposer': [
    ask(
      'What does a mushroom do to an old log?', ['Breaks it down', 'Paints it', 'Climbs it'], 'It is on the cleanup crew.',
      'What do decomposers put back into the soil?', ['Nutrients', 'Sunlight', 'Plastic', 'Seeds'], 'Plants use them to grow.',
      ['Yes! It slowly turns into soil.', 'Right! That feeds new plants.']
    ),
    ask(
      'Should you eat a wild mushroom?', ['No, never', 'Yes, always', 'Only red ones'], 'It could make you very sick.',
      'Name two kinds of decomposers.', ['Fungi and bacteria', 'Foxes and rabbits', 'Grass and trees', 'Otters and urchins'], 'One includes mushrooms. The other is tiny.',
      ['Yes, you’re right! Look, but don’t touch or eat.', 'Right! They break down dead things.']
    ),
  ],
  'ah-foodweb-c-otter': [
    ask(
      'What do sea urchins like to eat?', ['Kelp', 'Otters', 'Pizza'], 'It is giant seaweed.',
      'Put this in order, from who gets eaten to who eats: otter, kelp, urchin.', ['Kelp, urchin, otter', 'Otter, urchin, kelp', 'Urchin, kelp, otter', 'Kelp, otter, urchin'], 'Start with the producer.',
      ['Yes! Munch, munch, kelp.', 'Right! Urchins eat kelp, and otters eat urchins.']
    ),
    ask(
      'More otters move in. Is there more kelp or less kelp later?', ['More kelp', 'Less kelp', 'No kelp'], 'Otters eat the kelp munchers.',
      'Fish live in a kelp forest. How do otters help the fish without meaning to?', ['They keep urchins from eating the fish’s home', 'They feed the fish', 'They chase away sharks', 'They plant kelp'], 'Follow the web: otter, urchin, kelp, fish.',
      ['Yes! Fewer urchins, more kelp.', 'Right! One change spreads through the whole web.']
    ),
  ],
  'ah-winter-c-heart': [
    ask(
      'Where does a groundhog sleep in winter?', ['In a burrow underground', 'In a tree', 'In your bed'], 'It is a hole it digs.',
      'What happens to a groundhog’s body temperature during hibernation?', ['It drops a lot', 'It rises a lot', 'It stays the same', 'It follows the Moon'], 'It can go from about 37°C to about 3°C.',
      ['Yes! Snug under the ground.', 'Right! A cool body uses less energy.']
    ),
    ask(
      'What do we call an animal’s long winter rest?', ['Hibernation', 'Vacation', 'A birthday'], 'HY-ber-NAY-shun!',
      'Why do some animals hibernate?', ['To save energy when food is scarce', 'Because they are lazy', 'To grow bigger bones', 'To hide from the Sun'], 'What is hard to find in winter?',
      ['Yes! Hibernation.', 'Right! Slowing down lets them get by without eating much.']
    ),
  ],
  'ah-winter-c-fat': [
    ask(
      'Is a groundhog fatter in fall or in spring?', ['In fall', 'In spring', 'Always the same'], 'It just ate and ate!',
      'A groundhog comes out in spring much thinner. Where did the fat go?', ['Its body burned it for energy', 'It fell off', 'It froze', 'It turned into fur'], 'What was its fuel all winter?',
      ['Yes! Nice and round for winter.', 'Right! It lived on that fat for months.']
    ),
    ask(
      'A chipmunk hides nuts in its burrow. When does it eat them?', ['When it wakes up in winter', 'Never', 'In the summer sun'], 'It takes snack breaks!',
      'How does a chipmunk get through winter?', ['It wakes now and then to eat stored food', 'It flies south', 'It freezes solid', 'It never sleeps'], 'It packed a pantry.',
      ['Yes! Winter snacks.', 'Right! It hibernates in stretches and wakes to eat.']
    ),
  ],
  'ah-winter-c-bear': [
    ask(
      'Where does a bear sleep in winter?', ['In a den', 'In a nest', 'In the ocean'], 'It is like a cozy cave.',
      'About how many times a minute does a bear’s heart beat in its winter den?', ['8 to 10', '80 to 100', '200', '0'], 'It is slow, but not stopped.',
      ['Yes! Cozy in its den.', 'Right! Slow, but the bear’s body stays fairly warm.']
    ),
    ask(
      'Does a bear drink water while it sleeps all winter?', ['No', 'Yes, lots', 'Only soda'], 'It doesn’t eat or drink.',
      'Why do some scientists say bears aren’t true hibernators?', ['Their bodies stay warm', 'They sleep in trees', 'They never slow down', 'They sleep only at night'], 'Compare them with a groundhog.',
      ['Yes, you’re right! Not a sip.', 'Right! Their body temperature drops only a little.']
    ),
  ],
  'ah-winter-c-frog': [
    ask(
      'What does the frozen wood frog do in spring?', ['Thaws out and hops away', 'Turns into a fish', 'Stays frozen'], 'It gets warm again.',
      'What happens to a wood frog’s heart while it is frozen?', ['It stops', 'It speeds up', 'It beats 80 times a minute', 'It moves to its leg'], 'It restarts in spring!',
      ['Yes! Hop, hop, hop!', 'Right! And scientists still aren’t sure what restarts it.']
    ),
    ask(
      'A wood frog’s heart stops all winter. Does it start again?', ['Yes, in spring', 'No, never', 'Only on Mondays'], 'When it thaws...',
      'Which animal’s body can drop below freezing, to about −3°C?', ['The Arctic ground squirrel', 'The black bear', 'The chipmunk', 'The arctic fox'], 'Its name says where it lives.',
      ['Yes! Amazing!', 'Right! It is the coldest body on the board.']
    ),
  ],
  'ah-warm-c-warm': [
    ask(
      'Is a dog warm-blooded or cold-blooded?', ['Warm-blooded', 'Cold-blooded', 'No-blooded'], 'It is cozy to hug.',
      'It is freezing outside. What happens to a healthy bird’s body temperature?', ['It stays about the same', 'It drops to freezing', 'It copies the air', 'It doubles'], 'Birds have a built-in heater.',
      ['Yes! Dogs make their own heat.', 'Right! Warm-blooded animals hold a steady temperature.']
    ),
    ask(
      'A whale swims in icy water. Is it warm inside?', ['Yes', 'No', 'It is frozen'], 'It is a mammal, like you.',
      'Where do warm-blooded animals get the energy to heat their bodies?', ['From food', 'From the Sun', 'From the ground', 'From batteries'], 'They burn it like fuel.',
      ['Yes! Whales make their own heat.', 'Right! That is why they have to eat so often.']
    ),
  ],
  'ah-warm-c-cold': [
    ask(
      'It is a cold morning. Is a lizard fast or slow?', ['Slow', 'Fast', 'Flying'], 'It hasn’t warmed up yet.',
      'A lizard is getting too hot. What can it do?', ['Move into the shade', 'Sweat like you', 'Turn off its heater', 'Put on fur'], 'It controls its heat by where it goes.',
      ['Yes! It needs the sun to get going.', 'Right! Lizards move between sun and shade.']
    ),
    ask(
      'Which one needs a sunny rock to warm up?', ['A lizard', 'A dog', 'A bird'], 'It has scales.',
      'What do we call an animal that gets its heat from its surroundings?', ['Cold-blooded', 'Warm-blooded', 'Nocturnal', 'Extinct'], 'Think of a lizard.',
      ['Yes! Lizards love a sunny rock.', 'Right! Another word for it is ectotherm.']
    ),
  ],
  'ah-warm-c-food': [
    ask(
      'What does a tiny hummingbird do nearly all day?', ['Eat', 'Sleep', 'Swim'], 'Sip, sip, sip!',
      'About how often does a hummingbird have to eat during the day?', ['Every 10 to 15 minutes', 'Once a day', 'Once a week', 'Once a month'], 'It burns food super fast.',
      ['Yes! It needs lots of food for heat.', 'Right! Its tiny body loses heat quickly.']
    ),
    ask(
      'Can some snakes go a very long time without eating?', ['Yes, for months', 'No, they eat every hour', 'Snakes never eat'], 'They don’t need to make heat.',
      'What is one good thing about being cold-blooded?', ['You need much less food', 'You can hunt in the snow', 'You never get hot', 'You grow feathers'], 'Heating costs food.',
      ['Yes! Some can wait months, or even longer.', 'Right! Some snakes can go a year between meals.']
    ),
  ],
  'ah-warm-c-tricky': [
    ask(
      'What does “cold-blooded” really mean?', ['It can’t make its own heat', 'Its blood is ice', 'It is mean'], 'It needs heat from outside.',
      'A lizard and a mouse are both 37°C on a hot day. What is different?', ['The mouse makes its own heat', 'The lizard is a mammal', 'The mouse has no blood', 'Nothing is different'], 'Where does each one get its warmth?',
      ['Yes! It gets its heat from outside.', 'Right! At night the lizard would cool off, but the mouse wouldn’t.']
    ),
    ask(
      'Night comes and the desert gets cold. What happens to a lizard’s body?', ['It gets cooler', 'It gets hotter', 'It stays the same'], 'It is like a rock.',
      'Which fish can warm up parts of its own body?', ['Tuna', 'Goldfish', 'Clownfish', 'Seahorse'], 'It is a fast swimmer, and you might eat it in a sandwich.',
      ['Yes! It cools down with the desert.', 'Right! Tuna and some sharks break the rule.']
    ),
  ],
  'ah-morph-c-stages': [
    ask(
      'What does a butterfly’s life start as?', ['An egg', 'A worm', 'A flower'], 'It is tiny and round.',
      'What is the big change from caterpillar to butterfly called?', ['Metamorphosis', 'Photosynthesis', 'Hibernation', 'Migration'], 'It starts with “meta”.',
      ['Yes! A tiny egg on a leaf.', 'Right! Metamorphosis means a big change in form.']
    ),
    ask(
      'Egg, caterpillar, chrysalis... what comes next?', ['Butterfly', 'Egg', 'Frog'], 'Flap, flap!',
      'What is the science word for the caterpillar stage?', ['Larva', 'Pupa', 'Nymph', 'Adult'], 'It is the second stage.',
      ['Yes! The butterfly comes out.', 'Right! The larva is the caterpillar.']
    ),
  ],
  'ah-morph-c-eat': [
    ask(
      'A caterpillar gets too big for its skin. What does it do?', ['Wiggles out of it', 'Buys a new one', 'Stops eating'], 'It has a new skin underneath.',
      'How many times does a monarch caterpillar shed its skin as it grows?', ['5', '1', '50', '0'], 'Count the fingers on one hand.',
      ['Yes! It sheds its old skin.', 'Right! Its skin can’t stretch forever.']
    ),
    ask(
      'What does a monarch caterpillar eat?', ['Milkweed leaves', 'Hamburgers', 'Ants'], 'It is a plant with “milk” in its name.',
      'About how much heavier does a monarch caterpillar get by the time it is full grown?', ['Nearly 2,000 times', 'About 2 times', 'About 20 times', 'It stays the same'], 'It is an eating machine!',
      ['Yes! Only milkweed.', 'Right! All in about two weeks.']
    ),
  ],
  'ah-morph-c-pupa': [
    ask(
      'What does a butterfly have that a caterpillar doesn’t?', ['Wings', 'A mouth', 'A body'], 'They are big and colorful.',
      'About how long does a monarch spend in its chrysalis?', ['8 to 12 days', '1 hour', '1 year', '3 months'], 'It is a bit longer than a week.',
      ['Yes! Wings for flying.', 'Right! That is a lot of rebuilding in under two weeks.']
    ),
    ask(
      'Who spins a soft silk cocoon: many moths or butterflies?', ['Many moths', 'Butterflies', 'Birds'], 'A butterfly has a hard chrysalis.',
      'How is a cocoon different from a chrysalis?', ['A cocoon is spun from silk', 'A cocoon is made of ice', 'A cocoon is for birds', 'They are the same'], 'One is spun, and one is the pupa’s own skin.',
      ['Yes! Many moths spin cocoons.', 'Right! Many moths spin silk cocoons, and butterflies form a chrysalis.']
    ),
  ],
  'ah-morph-c-nymph': [
    ask(
      'Does a grasshopper make a chrysalis?', ['No', 'Yes', 'It makes a cocoon'], 'It skips that step.',
      'What is a young grasshopper called?', ['A nymph', 'A larva', 'A pupa', 'A tadpole'], 'It rhymes with “limp”, almost!',
      ['Yes, you’re right: no chrysalis!', 'Right! A nymph looks like a small adult.']
    ),
    ask(
      'Which bug grows up without a big change in shape?', ['A grasshopper', 'A butterfly', 'A bee'], 'Boing, boing!',
      'Which kind of insect has only three stages: egg, nymph, and adult?', ['A dragonfly', 'A butterfly', 'A bee', 'A beetle'], 'It zooms over ponds.',
      ['Yes! It just gets bigger.', 'Right! Dragonflies skip the pupa stage too.']
    ),
  ],
};
