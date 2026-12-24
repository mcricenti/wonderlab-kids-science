import { ask, type VariantTable } from './types';

export const BRAIN_VARIANTS: VariantTable = {
  'bs-illusions-c-brainsees': [
    ask(
      'Your eyes catch the light. Then who builds the picture?', ['Your brain', 'Your nose', 'Your hair'], 'It is inside your head.',
      'Your eyes and brain work as a team to see. What does the brain do?', ['Turns signals into a picture', 'Catches the light', 'Blinks', 'Makes tears'], 'The eyes only send signals.'
    ),
    ask(
      'What do your eyes catch so you can see?', ['Light', 'Butterflies', 'Sounds'], 'It comes from the Sun and from lamps.',
      'What do your eyes send to your brain?', ['Signals', 'Tiny photos on paper', 'Light beams', 'Tears'], 'They travel along the optic nerve.',
      ['Yes! Your eyes catch light, and your brain makes the picture.', 'Right! Your eyes turn light into signals, and your brain builds the image.']
    ),
  ],
  'bs-illusions-c-upside': [
    ask(
      'The picture in your eye is upside down. Who flips it?', ['Your brain', 'Your eyelid', 'Your friend'], 'It does the real seeing.',
      'The image on your retina is upside down. Why doesn’t the world look that way?', ['Your brain interprets it the right way up', 'Your eyes roll over', 'The lens flips it twice', 'You learn to stand differently'], 'Seeing happens in more than your eyes.'
    ),
    ask(
      'Is the picture at the back of your eye the right way up?', ['No, it is upside down', 'Yes, always', 'There is no picture'], 'Your brain has to flip it.',
      'What is the light-sensing layer at the back of your eye called?', ['The retina', 'The pupil', 'The eyelid', 'The eyebrow'], 'The upside-down image lands on it.',
      ['Yes! It is upside down, and your brain flips it.', 'Right! The lens projects an upside-down image onto the retina.']
    ),
  ],
  'bs-illusions-c-blindspot': [
    ask(
      'Each eye has a tiny spot that can’t see. What is it called?', ['A blind spot', 'A polka dot', 'A freckle'], 'Blind means it can’t see.',
      'Why don’t you notice the blind spot in each eye?', ['Your brain and your other eye fill the gap', 'It is only there at night', 'You blink it away', 'It moves too fast'], 'Two things cover for it.'
    ),
    ask(
      'Does each eye have a spot that can’t see?', ['Yes', 'No', 'Only cats do'], 'Your brain hides it from you.',
      'What leaves the eye at the blind spot?', ['The optic nerve', 'Tears', 'A muscle', 'The lens'], 'It carries signals to the brain.'
    ),
  ],
  'bs-illusions-c-illusion': [
    ask(
      'Two lines look different but are the same length. What tricked you?', ['Your brain', 'Your shoes', 'Your lunch'], 'It took a shortcut.',
      'Two equal lines look different because of arrows on their ends. What is this an example of?', ['An optical illusion', 'A blind spot', 'An eclipse', 'A dream'], 'Your brain made a wrong guess.'
    ),
    ask(
      'What does an optical illusion trick?', ['Your brain', 'Your knee', 'Your tongue'], 'It is the part that does the seeing.',
      'Your brain takes shortcuts to see quickly. When do those shortcuts cause trouble?', ['When a picture is an illusion', 'When you close your eyes', 'When you eat', 'Never'], 'Then the quick guess is wrong.'
    ),
  ],
  'bs-taste-c-five': [
    ask(
      'Which taste do you get from a lemon?', ['Sour', 'Salty', 'Sweet'], 'It makes your face scrunch up!',
      'Sweet, sour, salty, and bitter are four basic tastes. What is the fifth?', ['Umami', 'Spicy', 'Crunchy', 'Minty'], 'It is savory, like cheese or broth.',
      ['Yes! Sour is one of the five tastes.', 'Right! Umami is the savory fifth taste.']
    ),
    ask(
      'How many main tastes can your tongue taste?', ['Five', 'One', 'One hundred'], 'Count the fingers on one hand.',
      'Which basic taste do cheese, tomatoes, and broth share?', ['Umami', 'Sour', 'Bitter', 'Sweet'], 'It means savory.'
    ),
  ],
  'bs-taste-c-map': [
    ask(
      'Which part of your tongue can taste sweet things?', ['All of it', 'Only the tip', 'Only the back'], 'Every part can do every taste.',
      'An old book says only the tip of your tongue tastes sweet. Is it right?', ['No, taste buds all over detect every taste', 'Yes, that is proven', 'Yes, but only in kids', 'No, only the back tastes sweet'], 'Scientists have tested this.'
    ),
    ask(
      'Some old books have a map of the tongue. Is the map right?', ['No, it is wrong', 'Yes, it is right', 'It is a pirate map'], 'Every part can taste everything.',
      'How could you test whether the tongue map is a myth?', ['Put sweet and bitter foods on different spots', 'Look at your tongue in a mirror', 'Smell your food', 'Ask an old book'], 'A fair test tries each taste in each place.'
    ),
  ],
  'bs-taste-c-smell': [
    ask(
      'What helps your tongue taste yummy food?', ['Your nose', 'Your elbow', 'Your ears'], 'You use it to smell flowers.',
      'Which sense, besides taste, gives food much of its flavor?', ['Smell', 'Hearing', 'Touch', 'Balance'], 'Try eating with your nose pinched.'
    ),
    ask(
      'You have a stuffy nose. How does your soup taste?', ['Boring', 'Extra yummy', 'Like candy'], 'Your nose can’t help right now.',
      'How do food smells reach your nose while you chew?', ['Up the back of your throat', 'Through your ears', 'Through your skin', 'Along your nerves'], 'Your mouth and nose are connected.'
    ),
  ],
  'bs-taste-c-renew': [
    ask(
      'You burn your tongue a little on soup. Will your taste buds grow back?', ['Yes, new ones keep growing', 'No, never', 'Only if you are a cat'], 'They keep renewing.',
      'You burn your tongue. Why does your taste come back after a while?', ['Taste bud cells keep being replaced', 'The burn washes off', 'Your nose takes over for good', 'Your tongue grows longer'], 'They last only a week or two.'
    ),
    ask(
      'What tiny things on your tongue keep getting new cells?', ['Taste buds', 'Teeth', 'Hairs'], 'They tell you if food is sweet.',
      'What part of your body gets replaced about every week or two?', ['Taste bud cells', 'Teeth', 'Eyes', 'Your skull'], 'They are on your tongue.'
    ),
  ],
  'bs-dreams-c-memory': [
    ask(
      'Your brain is like someone tidying a toy box at night. What does it put away?', ['What you learned today', 'Your shoes', 'Your dinner'], 'It helps you remember tomorrow.',
      'What does your brain replay while you sleep?', ['The day’s experiences', 'Only songs', 'Nothing at all', 'Tomorrow’s events'], 'It is sorting what to keep.'
    ),
    ask(
      'You want to remember your science tomorrow. What should you do tonight?', ['Sleep well', 'Stay up all night', 'Eat candy in bed'], 'Zzz...',
      'Two friends study the same facts. One sleeps well, and one stays up all night. Who probably remembers more?', ['The one who slept well', 'The one who stayed up', 'Neither can remember', 'Sleep makes no difference'], 'Sleep strengthens memories.'
    ),
  ],
  'bs-dreams-c-rem': [
    ask(
      'What do your eyes do while you are dreaming?', ['Zip back and forth', 'Stay wide open', 'Change color'], 'They wiggle under your eyelids.',
      'What does REM stand for?', ['Rapid eye movement', 'Really easy memory', 'Resting every minute', 'Red eye muscle'], 'It describes what your eyes do.'
    ),
    ask(
      'Your eyes wiggle under your eyelids while you sleep. What are you probably doing?', ['Dreaming', 'Eating', 'Walking'], 'It is like a movie in your head.',
      'You see a sleeping dog’s eyes darting under its lids. If it is like us, what sleep stage might it be in?', ['REM sleep', 'Wide awake', 'Deep still sleep', 'Sleepwalking'], 'The clue is the rapid eye movement.'
    ),
  ],
  'bs-dreams-c-muscles': [
    ask(
      'You dream that you are running. Do your legs run?', ['No, they stay relaxed', 'Yes, very fast', 'Yes, out the door'], 'Your body stays still in bed.',
      'Which muscles keep working during REM sleep?', ['Breathing and eye muscles', 'Leg muscles', 'Arm muscles', 'None at all'], 'One set keeps you alive, and one set gives REM its name.',
      ['Yes! Your muscles stay relaxed while you dream.', 'Right! Most muscles relax, but your breathing and eye muscles keep working.']
    ),
    ask(
      'Why is it good that your body stays still when you dream?', ['So you stay safe in bed', 'So you can fly', 'So your pillow is happy'], 'What if you really ran in your sleep?',
      'How does your body keep you safe while you have an exciting dream?', ['It relaxes most of your muscles', 'It wakes you up right away', 'It stops the dream', 'It locks your door'], 'You can’t run if your legs are relaxed.'
    ),
  ],
  'bs-dreams-c-hours': [
    ask(
      'Who needs more sleep: a little kid or a grown-up?', ['A little kid', 'A grown-up', 'Nobody needs sleep'], 'Growing is hard work!',
      'You are 8 and wake up at 7 AM. What bedtime gives you 10 hours of sleep?', ['9 PM', '11 PM', 'Midnight', '3 AM'], 'Count back 10 hours from 7 AM.',
      ['Yes! Little kids need lots of sleep, about 10 hours or more.', 'Right! From 9 PM to 7 AM is 10 hours, inside the 9 to 12 hours recommended for ages 6 to 12.']
    ),
    ask(
      'What does lots of sleep help you do?', ['Grow and feel happy', 'Turn green', 'Lose your toys'], 'It is good for your body and your mood.',
      'What is released in deep sleep that helps kids get taller?', ['Growth hormone', 'Umami', 'Oxygen', 'Bone marrow'], 'Its name says what it does.',
      ['Yes! Sleep helps you grow and feel happy.', 'Right! Growth hormone is released during deep sleep, one reason kids need 9 to 12 hours.']
    ),
  ],
};
