import { ask, type VariantTable } from './types';

export const HUMAN_BODY_VARIANTS: VariantTable = {
  /* Skeleton */
  'card-skel-count': [
    ask(
      'A grown-up has 206 of something hard inside. What is it?', ['Bones', 'Buttons', 'Balloons'], 'They hold you up so you are not floppy!',
      'An adult body has 206 of these, and a baby has even more. What are they?', ['Bones', 'Muscles', 'Teeth', 'Lungs'], 'Together they make up your skeleton.'
    ),
    ask(
      'Who has more bones: a baby or a grown-up?', ['A baby', 'A grown-up', 'They have none'], 'Some baby bones join together later.',
      'Babies start with about 300 bones, but adults have 206. Where do the extra bones go?', ['Many fuse together', 'They fall out', 'They turn into muscle', 'They melt away'], 'Two small bones can grow into one bigger bone.',
      ['Yes! Babies have around 300 soft bones, and some join together as they grow.', 'Right! Many of a baby’s bones fuse together, leaving 206 in an adult.']
    ),
  ],
  'card-skel-skull': [
    ask(
      'What does your skull keep safe?', ['Your brain', 'Your knees', 'Your tummy'], 'You think with it!',
      'What important organ does your skull protect?', ['Your brain', 'Your heart', 'Your stomach', 'Your lungs'], 'It is the control center inside your head.'
    ),
    ask(
      'A bike helmet covers your head. What is your body’s own helmet called?', ['Your skull', 'Your elbow', 'Your hair'], 'Knock gently on the top of your head.',
      'Your skull and a bike helmet have the same job. What is it?', ['Protecting the brain', 'Helping you hear', 'Keeping hair in place', 'Making blood'], 'Think about what would get hurt if you bumped your head.'
    ),
  ],
  'card-skel-ribs': [
    ask(
      'Which bones wrap around your heart and lungs?', ['Your ribs', 'Your toes', 'Your fingers'], 'Put your hands on your sides and breathe in.',
      'Which bones form a cage around your heart and lungs?', ['The ribs', 'The kneecaps', 'The finger bones', 'The skull'], 'You can feel them on your sides when you take a deep breath.'
    ),
    ask(
      'What job do your ribs do?', ['They protect your heart and lungs', 'They help you smell', 'They chew your food'], 'They work like a shield.',
      'How many pairs of ribs make up your rib cage?', ['12 pairs', '2 pairs', '50 pairs', '206 pairs'], 'It is the same number as the months in a year.'
    ),
  ],
  'card-skel-joints': [
    ask(
      'Bones are hard. So how can your arm bend?', ['It has a joint', 'The bone is made of rubber', 'It breaks every time'], 'Think about your elbow, where two bones meet.',
      'Bones can’t bend. So how can you bend your elbow?', ['Two bones meet at a joint', 'The arm bone is soft in the middle', 'The bone snaps and heals', 'Skin does the bending'], 'Look for the place where one bone ends and the next begins.'
    ),
    ask(
      'Your knee, your elbow, and your knuckles are all what?', ['Joints', 'Muscles', 'Teeth'], 'They are the bendy spots.',
      'What do your knees, elbows, and knuckles have in common?', ['They are all joints', 'They are all muscles', 'They are all organs', 'They are all skin'], 'Each one is a place where bones connect.'
    ),
  ],
  /* Muscles */
  'card-musc-count': [
    ask(
      'You have more than 600 of these to help you run, hug, and smile. What are they?', ['Muscles', 'Noses', 'Hearts'], 'You can squeeze one in your arm.',
      'Your body has over 600 of these pulling on your skeleton. What are they?', ['Skeletal muscles', 'Joints', 'Ribs', 'Taste buds'], 'They turn food energy into movement.'
    ),
    ask(
      'Which do you have more of: bones or muscles?', ['Muscles', 'Bones', 'The same'], 'One is 206. The other is more than 600!',
      'You have 206 bones as an adult. About how many skeletal muscles move them?', ['More than 600', 'About 20', 'Exactly 206', 'About 100'], 'It is around three times the number of bones.'
    ),
  ],
  'card-musc-pull': [
    ask(
      'What is the only thing a muscle can do to a bone?', ['Pull it', 'Push it', 'Paint it'], 'Think of a rope.',
      'Why do muscles work in pairs, like your biceps and triceps?', ['Because a muscle can only pull', 'Because one is always asleep', 'Because bones are too light', 'Because one muscle pushes and one pulls'], 'If one muscle bends your arm, what straightens it again?'
    ),
    ask(
      'One muscle bends your arm up. What makes your arm go straight again?', ['Another muscle pulls it back', 'The same muscle pushes it', 'The wind blows it'], 'Muscles work in buddy pairs.',
      'Your biceps bends your elbow. What straightens it again?', ['The triceps pulls', 'The biceps pushes', 'The bone springs back', 'The skin tightens'], 'It is the partner muscle on the back of your arm.',
      ['Yes! Muscles can only pull, so a buddy muscle pulls your arm straight.', 'Right! Muscles only pull, so the triceps pulls the arm straight again.']
    ),
  ],
  'card-musc-tendon': [
    ask(
      'What does a tendon do?', ['Ties a muscle to a bone', 'Helps you see', 'Makes your hair grow'], 'It is like a very strong string.',
      'What two things does a tendon join together?', ['A muscle and a bone', 'Two teeth', 'The heart and a lung', 'Skin and hair'], 'One of them pulls, and the other gets moved.'
    ),
    ask(
      'A muscle pulls. What strong cord makes the bone move too?', ['A tendon', 'A hair', 'A shoelace'], 'It starts with “ten”.',
      'If a muscle had no tendons, why couldn’t it move a bone?', ['Nothing would attach it to the bone', 'It would have no color', 'It would be too warm', 'It would push instead of pull'], 'Think about pulling a wagon with no rope.'
    ),
  ],
  'card-musc-auto': [
    ask(
      'Do you have to tell your heart to beat?', ['No, it works on its own', 'Yes, every single time', 'Only at school'], 'What happens while you sleep?',
      'Why does your heart keep beating when you are asleep?', ['It is a muscle that works automatically', 'Your dreams tell it to', 'Your lungs push it', 'It stops and starts again'], 'Some muscles don’t wait for you to decide.'
    ),
    ask(
      'Your tummy squeezes your food. Who tells it to?', ['Nobody, it works by itself', 'Your teacher', 'Your feet'], 'It works just like your heart does.',
      'What do we call muscles, like your heart, that work without you deciding?', ['Involuntary muscles', 'Lazy muscles', 'Voluntary muscles', 'Skeletal muscles'], 'It is the opposite of “voluntary”, which means you choose.'
    ),
  ],
  /* Heart */
  'card-heart-size': [
    ask(
      'Close your hand tight. What inside you is about that big?', ['Your heart', 'Your whole leg', 'Your eyelash'], 'It goes thump-thump.',
      'Which organ is about the size of your clenched fist and has 4 chambers?', ['The heart', 'The brain', 'The liver', 'The skin'], 'It pumps blood all day long.'
    ),
    ask(
      'Whose heart is bigger: yours or a grown-up’s?', ['A grown-up’s', 'Mine', 'Hearts are all the same size'], 'Whose fist is bigger?',
      'How could you estimate the size of someone’s heart without seeing it?', ['Look at their fist', 'Measure their foot', 'Count their teeth', 'Check their hair'], 'One body part you can close up is a good match.'
    ),
  ],
  'card-heart-oxygen': [
    ask(
      'What tiny things in your blood carry oxygen?', ['Red blood cells', 'Little boats', 'Tiny bones'], 'They give blood its color.',
      'What part of your blood carries oxygen to your cells?', ['Red blood cells', 'White blood cells', 'Platelets', 'Tendons'], 'They are named for their color.'
    ),
    ask(
      'Red blood cells are like tiny delivery trucks. What do they deliver?', ['Oxygen', 'Pizza', 'Letters'], 'You get it when you breathe in.',
      'Your toes need oxygen, but your lungs are far away. How does oxygen get there?', ['Red blood cells carry it', 'It drips down your bones', 'Your toes breathe it in', 'Nerves send it'], 'Think about what travels through your blood vessels.'
    ),
  ],
  'card-heart-artery': [
    ask(
      'Which blood tubes bring blood BACK to your heart?', ['Veins', 'Arteries', 'Straws'], 'A is for away. The other ones bring it back.',
      'Which blood vessels return blood to the heart?', ['Veins', 'Arteries', 'Tendons', 'Nerves'], 'Arteries go Away. These do the opposite.'
    ),
    ask(
      'Where do arteries carry blood?', ['Away from the heart', 'Into your shoes', 'Out of your ears'], 'A is for artery, and A is for...',
      'What is the difference between arteries and veins?', ['Arteries carry blood away from the heart; veins bring it back', 'Arteries are for legs; veins are for arms', 'Arteries carry air; veins carry blood', 'Arteries are blue; veins are red'], 'Think about which way the blood is going.'
    ),
  ],
  'card-heart-exercise': [
    ask(
      'What could you do to make your heart beat faster?', ['Run and jump', 'Sit very still', 'Take a nap'], 'Think about tag at recess.',
      'What do your muscles need more of when you run, so your heart speeds up?', ['Oxygen', 'Bones', 'Sunlight', 'Carbon dioxide'], 'Red blood cells deliver it.'
    ),
    ask(
      'You stop running and rest. What does your heart do?', ['It slows down again', 'It beats even faster', 'It jumps out'], 'Your muscles need less now.',
      'You race across a field and your heart pounds. What is it helping your muscles do?', ['Get extra oxygen', 'Cool your bones', 'Grow new skin', 'Make you sleepy'], 'Blood is a delivery system.',
      ['Yes! Running makes your heart beat faster, and resting lets it slow down again.', 'Right! A faster heartbeat brings extra oxygen to working muscles.']
    ),
  ],
  /* Lungs */
  'card-lung-trachea': [
    ask(
      'What goes down your windpipe?', ['Air', 'Sandwiches', 'Marbles'], 'It goes to your lungs.',
      'What travels through your trachea?', ['Air', 'Food', 'Blood', 'Bones'], 'It connects your throat to your lungs.'
    ),
    ask(
      'You breathe in. What tube takes the air to your lungs?', ['The windpipe', 'The garden hose', 'The leg bone'], 'Wind is moving air.',
      'What is the job of your trachea, or windpipe?', ['Carrying air to the lungs', 'Carrying food to the stomach', 'Pumping blood', 'Storing water'], 'The word “wind” is a clue.'
    ),
  ],
  'card-lung-diaphragm': [
    ask(
      'What does your diaphragm help you do?', ['Breathe', 'See', 'Hear'], 'It sits right under your lungs.',
      'Lungs have no muscles of their own. What pulls air into them?', ['The diaphragm', 'The heart', 'The stomach', 'The windpipe'], 'It is a dome-shaped muscle under your lungs.'
    ),
    ask(
      'Your diaphragm pulls down. What fills up with air?', ['Your lungs', 'Your shoes', 'Your bones'], 'They puff up like balloons.',
      'What happens when your diaphragm flattens downward?', ['Air rushes into your lungs', 'Air is squeezed out of your lungs', 'Your heart stops', 'Food moves to your stomach'], 'Your lungs get more room.'
    ),
  ],
  'card-lung-co2': [
    ask(
      'What good gas do you breathe IN?', ['Oxygen', 'Smoke', 'Bubbles'], 'It starts with an O.',
      'Your lungs swap two gases. Which one goes into your blood?', ['Oxygen', 'Carbon dioxide', 'Helium', 'Steam'], 'Your cells need it to make energy.',
      ['Yes! You breathe in oxygen, and you breathe out carbon dioxide.', 'Right! Oxygen goes into your blood, and waste carbon dioxide comes out.']
    ),
    ask(
      'You breathe out carbon dioxide. What living things can use it?', ['Trees and plants', 'Rocks', 'Toy cars'], 'They are green and grow in the ground.',
      'Why do we need to breathe out as well as in?', ['To get rid of waste carbon dioxide', 'To cool our teeth', 'To push food down', 'To get rid of extra oxygen'], 'Your body makes a gas it doesn’t need.',
      ['Yes! Trees and plants use the carbon dioxide we breathe out.', 'Right! Breathing out carries waste carbon dioxide away.']
    ),
  ],
  'card-lung-heartspace': [
    ask(
      'Your left lung leaves a little space for something. What is it?', ['Your heart', 'Your lunch', 'Your brain'], 'Thump-thump!',
      'Which of your two lungs is a little smaller?', ['The left lung', 'The right lung', 'Neither, they match', 'It changes every day'], 'It shares its side with your heart.',
      ['Yes! Your left lung is a bit smaller so your heart fits.', 'Right! The left lung has a notch that makes space for your heart.']
    ),
    ask(
      'What sits snugly next to your left lung?', ['Your heart', 'Your foot', 'Your ear'], 'It pumps your blood.',
      'Your right lung has 3 lobes. How many does your left lung have?', ['2', '1', '5', '10'], 'One fewer, so there is room for your heart.'
    ),
  ],
  /* Digestion */
  'card-dig-esophagus': [
    ask(
      'You swallow a bite of apple. Where does it go after the food tube?', ['Your stomach', 'Your lungs', 'Your toes'], 'It gets churned into soup there.',
      'What does your esophagus connect?', ['Your throat and your stomach', 'Your nose and your lungs', 'Your heart and your brain', 'Your liver and your skin'], 'Swallowed food slides down it.'
    ),
    ask(
      'How does food move down your food tube?', ['Muscles squeeze it down', 'It rolls on wheels', 'It flies'], 'Think of squeezing a toothpaste tube.',
      'You could even swallow upside down. How is that possible?', ['Muscles squeeze the food along', 'Food always floats up', 'Your stomach sucks it in', 'Gravity works both ways'], 'The wave of squeezing is called peristalsis.',
      ['Yes! Muscles in your food tube squeeze the food along.', 'Right! Waves of muscle squeezing, called peristalsis, push food along.']
    ),
  ],
  'card-dig-stomach': [
    ask(
      'What part of you turns food into mushy soup?', ['Your stomach', 'Your elbow', 'Your ears'], 'It growls when you are hungry.',
      'Which organ churns food with strong acid and enzymes?', ['The stomach', 'The lungs', 'The esophagus', 'The brain'], 'Food lands there after the esophagus.'
    ),
    ask(
      'Your tummy juices do two jobs. They mush up food, and they fight what?', ['Germs', 'Dragons', 'Socks'], 'They are tiny and can make you sick.',
      'Besides breaking down food, what else does stomach acid do?', ['Kills germs in the food', 'Makes your bones grow', 'Carries oxygen', 'Cools you down'], 'Not everything on your food is friendly.',
      ['Yes! Tummy juices mush up food and fight germs.', 'Right! Strong stomach acid breaks down food and kills many germs.']
    ),
  ],
  'card-dig-small': [
    ask(
      'What does your small intestine take from your food?', ['Vitamins and energy', 'The wrapper', 'The color'], 'It is the good stuff your body needs.',
      'What do the tiny finger-like villi in your small intestine do?', ['Soak up nutrients', 'Chew food', 'Make you burp', 'Pump blood'], 'More bumps means more surface for soaking.'
    ),
    ask(
      'Is the small intestine really short?', ['No, it is very long', 'Yes, like a crayon', 'Yes, like a button'], 'It is taller than a giraffe if you uncurl it!',
      'About how long is an adult’s small intestine if you uncurl it?', ['About 20 feet', 'About 1 foot', 'About 6 inches', 'About 1 mile'], 'It is longer than a giraffe is tall.',
      ['Yes! It is very long, and it soaks up the vitamins in your food.', 'Right! It is about 20 feet long, which gives it lots of room to absorb nutrients.']
    ),
  ],
  'card-dig-large': [
    ask(
      'Which part of you soaks up leftover water at the very end?', ['The large intestine', 'The nose', 'The knee'], 'It comes after the small intestine.',
      'Which organ takes back leftover water before waste leaves your body?', ['The large intestine', 'The stomach', 'The esophagus', 'The heart'], 'It is wider but shorter than the small intestine.'
    ),
    ask(
      'Friendly helpers live in your large intestine. What are they?', ['Good bacteria', 'Tiny elves', 'Goldfish'], 'They are too small to see.',
      'Trillions of tiny helpers in your large intestine break down plant fiber. What are they?', ['Bacteria', 'Red blood cells', 'Nerves', 'Muscles'], 'They are microbes, and these ones are friendly.',
      ['Yes! Good bacteria live there and help you.', 'Right! Friendly gut bacteria help break down fiber and make some vitamins.']
    ),
  ],
  /* Brain */
  'card-brain-boss': [
    ask(
      'What does your brain do?', ['It is the boss of your body', 'It chews your food', 'It pumps your blood'], 'It helps you think and move.',
      'You see a ball, decide to catch it, and move your hand. Which organ runs all of that?', ['The brain', 'The heart', 'The skin', 'The stomach'], 'It handles senses, thoughts, and movement.'
    ),
    ask(
      'Where in your body do your thoughts and memories live?', ['In your brain', 'In your pocket', 'In your knees'], 'It is inside your skull.',
      'Your brain’s surface is full of deep folds. How do the folds help?', ['They pack in more brain surface', 'They keep it warm', 'They make it lighter', 'They hold air'], 'Crumple a big sheet of paper and see how small a space it fits in.',
      ['Yes! Your brain holds your thoughts and memories.', 'Right! Folding packs a lot more brain surface inside your skull.']
    ),
  ],
  'card-brain-nerves': [
    ask(
      'Your toe gets tickled. What carries the message to your brain?', ['Nerves', 'Your sock', 'Your bones'], 'They are like tiny wires.',
      'You touch something hot. What carries the warning to your brain?', ['Nerves', 'Veins', 'Tendons', 'Muscles'], 'They work with tiny electrical signals.'
    ),
    ask(
      'Are the messages in your nerves slow or fast?', ['Super fast', 'Slow like a snail', 'They take all day'], 'Faster than a car on the highway!',
      'What kind of signal travels along a nerve cell?', ['A tiny electrical signal', 'A puff of air', 'A drop of water', 'A beam of light'], 'It is a bit like the current in a wire.'
    ),
  ],
  'card-brain-spine': [
    ask(
      'What does your backbone keep safe inside?', ['Your spinal cord', 'Your lunch', 'Your teeth'], 'It is the big message cable.',
      'What runs through the middle of your backbone?', ['The spinal cord', 'The windpipe', 'The esophagus', 'The aorta'], 'It is the main highway for nerve messages.'
    ),
    ask(
      'What does your spinal cord carry?', ['Messages to and from your brain', 'Water', 'Food'], 'It is like a big telephone wire.',
      'Why is it useful that your spinal cord sits inside bone?', ['The bone protects it', 'The bone feeds it', 'It keeps it still while you sleep', 'It makes it louder'], 'The skull does the same thing for your brain.'
    ),
  ],
  'card-brain-sleep': [
    ask(
      'You learned something new today. What helps your brain save it tonight?', ['A good sleep', 'Staying up late', 'Watching TV'], 'You do it in your bed.',
      'You study for a spelling test. What should you do that night to help it stick?', ['Get a good sleep', 'Stay up all night', 'Skip dinner', 'Forget about it'], 'Your brain strengthens memories at a certain time.'
    ),
    ask(
      'Is your brain turned off when you sleep?', ['No, it is busy', 'Yes, all the way off', 'Only on Sundays'], 'It tidies up what you learned.',
      'What happens to new memories while you sleep?', ['They get stronger', 'They all get erased', 'They turn into bones', 'They move to your heart'], 'That is why sleep helps you learn.'
    ),
  ],
  /* Immune */
  'card-imm-skin': [
    ask(
      'What does your skin keep out?', ['Germs', 'Hugs', 'Music'], 'They are tiny and sneaky.',
      'Why is your skin part of your germ-fighting team?', ['It blocks germs from getting in', 'It makes germs bigger', 'It eats vegetables', 'It pumps blood'], 'Think of a castle wall.'
    ),
    ask(
      'If your body were a castle, what would the wall be?', ['Your skin', 'Your hair bow', 'Your heart'], 'It covers you all over.',
      'Skin blocks most germs. What sticky stuff in your nose traps others?', ['Mucus', 'Glue', 'Blood', 'Bone marrow'], 'It is another name for snot!'
    ),
  ],
  'card-imm-wbc': [
    ask(
      'What do white blood cells do to germs?', ['Gobble them up', 'Sing to them', 'Give them a ride'], 'They are the superheroes in your blood.',
      'What is the job of white blood cells?', ['Fighting germs', 'Carrying oxygen', 'Making you taller', 'Digesting food'], 'Red ones carry oxygen. White ones do something else.'
    ),
    ask(
      'A germ gets inside you. Who comes to fight it?', ['White blood cells', 'Your eyelashes', 'Your toenails'], 'They travel in your blood.',
      'A splinter lets bacteria into your finger. Which cells rush in to swallow them?', ['White blood cells', 'Red blood cells', 'Bone cells', 'Skin flakes'], 'They stretch out and engulf the germs.'
    ),
  ],
  'card-imm-memory': [
    ask(
      'Your body met this germ before. What happens now?', ['It remembers and wins faster', 'It forgets everything', 'It gives the germ a hug'], 'Special cells remember germs.',
      'Why can your body beat a germ faster the second time?', ['Memory cells recognize it', 'The germ is tired', 'Your skin gets thicker', 'Your blood turns blue'], 'Your immune system keeps a record.'
    ),
    ask(
      'Your brain can remember. What other team in your body can remember?', ['Your germ-fighting team', 'Your hair', 'Your fingernails'], 'It remembers germs it has met.',
      'What sticky tags does your body make to mark a germ it knows?', ['Antibodies', 'Tendons', 'Vitamins', 'Platelets'], 'The word starts with “anti”, which means against.',
      ['Yes! Your immune team remembers germs it has beaten.', 'Right! Antibodies mark a known germ so your body can fight it quickly.']
    ),
  ],
  'card-imm-soap': [
    ask(
      'What should you use with water to wash away germs?', ['Soap', 'Mud', 'Juice'], 'It makes bubbles!',
      'What does soap do to germs on your hands?', ['Breaks them apart and washes them off', 'Feeds them', 'Paints them', 'Makes them sleep'], 'That is why water alone is not as good.'
    ),
    ask(
      'When is a good time to wash your hands?', ['Before you eat', 'Never', 'Only on your birthday'], 'You don’t want germs on your snack.',
      'Besides washing your hands, what helps your immune system stay strong?', ['Good sleep and healthy food', 'Staying up late', 'Skipping meals', 'Sharing cups'], 'Your body needs rest and fuel.'
    ),
  ],
};
