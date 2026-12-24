import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'brain-senses';

export const BRAIN_LESSONS: LessonSpec[] = [
  /* 1. OPTICAL ILLUSIONS ---------------------------------------------------- */
  {
    id: 'bs-illusions',
    title: 'Optical Illusions',
    subtitle: at('Your brain can be tricked by pictures!', 'How your brain builds what you see, blind spots, and illusions'),
    emoji: '👁️',
    palette: 'violet',
    sticker: { title: 'Illusion Buster', description: 'Figured out how illusions trick your brain!' },
    slides: [
      {
        title: at('Your Brain Does the Seeing', 'Seeing Happens in the Brain'),
        narration: at(
          'Your eyes catch light, but your brain is what really sees! It puts the picture together, like building a puzzle super fast.',
          'Your eyes turn light into signals, but your brain does the seeing. It combines signals from both eyes, fills in gaps, and uses past experience to guess what is in front of you, all in a fraction of a second.'
        ),
      },
      {
        title: at('Upside-Down Pictures', 'An Upside-Down Image'),
        narration: at(
          'The picture at the back of your eye is actually upside down! Your brain flips it so the world looks the right way up.',
          'The lens in your eye focuses an upside-down image onto the retina at the back of your eye. Your brain interprets it so you experience the world right side up.'
        ),
        scienceWord: {
          term: 'Retina',
          pronunciation: 'RET-ih-nuh',
          meaning: at('The back of your eye that catches light.', 'The light-sensing layer at the back of the eye.'),
        },
      },
      {
        title: at('A Secret Blind Spot', 'Your Blind Spot'),
        narration: at(
          'Each eye has a tiny spot that can’t see anything! You never notice it, because your brain fills in the missing piece.',
          'Where the optic nerve leaves each eye, there are no light sensors, so every eye has a blind spot. You don’t notice it because your other eye covers it and your brain fills in the gap with what is around it.'
        ),
        tryItNow: at(
          'With a grown-up, draw an X and a dot a hand apart. Cover your left eye, stare at the X with your right eye, and slowly move closer. The dot disappears!',
          'Draw an X and a dot about 8 cm apart. Close your left eye, stare at the X with your right eye, and slowly move the paper toward you. At one distance the dot vanishes into your blind spot!'
        ),
      },
      {
        title: at('Brain Tricks', 'Why Illusions Work'),
        narration: at(
          'Optical illusions are pictures that trick your brain’s shortcuts. Two lines can be the same length but look different!',
          'Illusions happen when your brain’s usual shortcuts give the wrong answer. In the famous Müller-Lyer illusion, two equal lines look different lengths just because of arrow shapes on their ends. Your brain is guessing about depth and distance.'
        ),
        whoaFact: at('Staring at a bright color and then a white wall can show a ghost color!', 'Stare at a red shape for 30 seconds, then look at white paper: tired color sensors make a greenish "afterimage" appear.'),
      },
    ],
    labPrompt: at('Tap each eye-and-brain trick!', 'Discover how each part of seeing works.'),
    lab: {
      title: 'Vision Trick Lab',
      items: [
        { id: 'eye', emoji: '👁️', name: 'Eye', fact: at('Your eye catches light like a camera.', 'The lens focuses light onto the retina.') },
        { id: 'retina', emoji: '🔄', name: 'Upside-Down Image', fact: at('The picture in your eye is upside down!', 'The retina image is inverted; the brain interprets it.') },
        { id: 'blindspot', emoji: '⚫', name: 'Blind Spot', fact: at('A tiny spot your eye can’t see.', 'No light sensors where the optic nerve exits.') },
        { id: 'brain', emoji: '🧠', name: 'Brain', fact: at('Your brain builds the picture you see!', 'The visual cortex assembles and interprets the image.') },
        { id: 'lines', emoji: '↔️', name: 'Line Illusion', fact: at('Same lines, but one looks longer!', 'Müller-Lyer: arrow ends fool depth guesses.') },
        { id: 'afterimage', emoji: '🟥', name: 'Afterimage', fact: at('Stare at red, then see a ghost green!', 'Tired color sensors create an opposite-color afterimage.') },
      ],
      sort: {
        prompt: at('Show how seeing works, from light to brain!', 'Order the path of vision from the eye to the brain.'),
        order: ['eye', 'retina', 'brain'],
        firstLabel: 'Light in',
        lastLabel: 'You see!',
      },
    },
    facts: [
      {
        key: 'brainsees',
        emoji: '🧠',
        title: 'The Brain Sees',
        summary: at('Your brain puts together what you see.', 'Your eyes send signals, but your brain builds and interprets the image.'),
        prompt: at('What really puts together the picture you see?', 'Where does seeing actually happen?'),
        little: ['Your brain', 'Your nose', 'Your toes'],
        big: ['In the brain, which interprets eye signals', 'Only in the eyelids', 'In the ears', 'In the lens alone'],
        hint: at('It is the boss up in your head.', 'The eyes are only the first step.'),
        explanation: at('Yes! Your brain builds the picture.', 'Right! The brain interprets the signals from your eyes.'),
      },
      {
        key: 'upside',
        emoji: '🔄',
        title: 'Upside-Down Image',
        summary: at('The picture inside your eye is upside down.', 'The lens projects an upside-down image onto the retina.'),
        prompt: at('Which way is the picture at the back of your eye?', 'What is unusual about the image on your retina?'),
        little: ['Upside down', 'Sideways', 'In rainbow colors'],
        big: ['It is upside down', 'It is in black and white only', 'It is 3D', 'It is twice as big as the world'],
        hint: at('Your brain flips it!', 'The lens bends light so it crosses over.'),
        explanation: at('Yes! Upside down, and your brain flips it.', 'Correct! The retina image is inverted.'),
      },
      {
        key: 'blindspot',
        emoji: '⚫',
        title: 'Blind Spot',
        summary: at('Each eye has a blind spot your brain fills in.', 'Each eye has a blind spot where the optic nerve leaves; the brain fills the gap.'),
        prompt: at('Why don’t you notice your blind spot?', 'Why is there a blind spot in each eye?'),
        little: ['Your brain fills it in', 'It is always dark out', 'You blink it away'],
        big: ['No light sensors where the optic nerve exits', 'An eyelash blocks it', 'Too much light gets in there', 'It only happens at night'],
        hint: at('Your brain is a great guesser.', 'Something has to carry the signals out of the eye.'),
        explanation: at('Yes! Your brain fills in the missing piece.', 'Right! The optic nerve exit has no light sensors.'),
      },
      {
        key: 'illusion',
        emoji: '↔️',
        title: 'Optical Illusions',
        summary: at('Illusions trick the brain’s shortcuts.', 'Illusions happen when the brain’s usual shortcuts give the wrong answer.'),
        prompt: at('What is an optical illusion?', 'Why do optical illusions work?'),
        little: ['A picture that tricks your brain', 'A magic spell', 'A broken eye'],
        big: ['The brain’s shortcuts give a wrong answer', 'The picture moves when you blink', 'Your eyes are broken', 'Light changes color in the air'],
        hint: at('It fools your brain.', 'Your brain is guessing about depth and size.'),
        explanation: at('Yes! Illusions fool your brain.', 'Correct! The brain’s shortcuts get tricked.'),
      },
    ],
  },

  /* 2. TASTE & SMELL -------------------------------------------------------- */
  {
    id: 'bs-taste',
    title: 'Taste & Smell Tricks',
    subtitle: at('Your nose helps you taste your food!', 'Five basic tastes, the tongue-map myth, and smell’s secret role in flavor'),
    emoji: '👅',
    palette: 'pink',
    sticker: { title: 'Flavor Finder', description: 'Discovered how taste and smell team up!' },
    slides: [
      {
        title: at('Five Tastes', 'The Five Basic Tastes'),
        narration: at(
          'Your tongue can taste sweet, sour, salty, bitter, and a yummy savory taste called umami, like in cheese and tomatoes!',
          'Your taste buds detect five basic tastes: sweet, sour, salty, bitter, and umami, a savory taste found in foods like cheese, tomatoes, and broth.'
        ),
        scienceWord: {
          term: 'Umami',
          pronunciation: 'oo-MAH-mee',
          meaning: at('A yummy savory taste.', 'The savory taste of foods like cheese, mushrooms, and broth.'),
        },
      },
      {
        title: at('The Tongue Map Is Wrong!', 'Busting the Tongue-Map Myth'),
        narration: at(
          'Some old books say different parts of your tongue taste different things. That is not true! Every part of your tongue can taste all five tastes.',
          'An old diagram claimed the tip tastes sweet and the back tastes bitter. Scientists have shown that’s a myth: taste buds all over the tongue can detect all five basic tastes.'
        ),
        whoaFact: at('You have thousands of taste buds!', 'Taste bud cells are replaced about every week or two.'),
      },
      {
        title: at('Your Nose Tastes Too', 'Smell Makes Flavor'),
        narration: at(
          'When you hold your nose, food tastes boring! That is because most of what we call flavor comes from smell.',
          'Much of what we call flavor actually comes from smell. As you chew, smells travel up the back of your throat to your nose. That’s why food tastes bland when you have a stuffy nose.'
        ),
        tryItNow: at(
          'Pinch your nose and eat a jelly bean. Then let go! Can you taste the flavor pop out?',
          'Pinch your nose and chew a flavored jelly bean. Can you tell the flavor? Now let go and notice the flavor rush in.'
        ),
      },
      {
        title: at('Why Tastes Matter', 'Taste as a Safety Guard'),
        narration: at(
          'Tastes help keep us safe! Sweet tells us about energy, and very bitter or sour can warn that something might not be good to eat.',
          'Tastes evolved as clues: sweet signals energy-rich food, salty helps us get needed minerals, umami hints at protein, and strong bitterness can warn of possible poisons. That’s also why many kids dislike bitter veggies at first, and tastes can change with practice.'
        ),
      },
    ],
    labPrompt: at('Tap each taste and smell clue!', 'Discover each taste and how smell joins in.'),
    lab: {
      title: 'Flavor Lab',
      items: [
        { id: 'sweet', emoji: '🍯', name: 'Sweet', fact: at('Honey and fruit taste sweet.', 'Signals energy-rich sugars.') },
        { id: 'sour', emoji: '🍋', name: 'Sour', fact: at('Lemons are super sour!', 'Detects acids, like in lemons.') },
        { id: 'salty', emoji: '🧂', name: 'Salty', fact: at('Pretzels taste salty.', 'Detects sodium, a mineral we need.') },
        { id: 'bitter', emoji: '🥬', name: 'Bitter', fact: at('Some veggies taste bitter.', 'Can warn of possible poisons; many kids learn to like it.') },
        { id: 'umami', emoji: '🧀', name: 'Umami', fact: at('Cheese and tomatoes taste savory!', 'The savory taste of protein-rich foods.') },
        { id: 'nose', emoji: '👃', name: 'Your Nose', fact: at('Your nose makes flavors pop!', 'Smell provides much of what we call flavor.') },
      ],
    },
    facts: [
      {
        key: 'five',
        emoji: '👅',
        title: 'Five Basic Tastes',
        summary: at('We taste sweet, sour, salty, bitter, and umami.', 'The five basic tastes are sweet, sour, salty, bitter, and umami.'),
        prompt: at('What do we call the yummy taste of cheese and tomatoes?', 'What are the five basic tastes?'),
        little: ['Umami', 'Purple', 'Loud'],
        big: ['Sweet, sour, salty, bitter, umami', 'Sweet, spicy, cold, hot, crunchy', 'Red, green, blue, yellow, white', 'Soft, hard, wet, dry, sticky'],
        hint: at('It is the savory taste in cheese.', 'One of them has a Japanese name.'),
        explanation: at('Yes! Umami is the savory taste.', 'Right! Sweet, sour, salty, bitter, and umami.'),
      },
      {
        key: 'map',
        emoji: '🗺️',
        title: 'Tongue-Map Myth',
        summary: at('Every part of your tongue can taste every taste.', 'The tongue map is a myth: all areas can detect all five tastes.'),
        prompt: at('Can the tip of your tongue taste bitter things?', 'What is true about the old "tongue map"?'),
        little: ['Yes, every part tastes everything', 'No, only the back can', 'Tongues can’t taste'],
        big: ['It is a myth; all areas taste all five', 'The tip only tastes sweet', 'The back only tastes salty', 'The middle cannot taste anything'],
        hint: at('The old map was wrong!', 'Scientists tested it and found it was a myth.'),
        explanation: at('Yes! Every part tastes everything.', 'Correct! The tongue map is a myth.'),
      },
      {
        key: 'smell',
        emoji: '👃',
        title: 'Smell Makes Flavor',
        summary: at('Your nose gives food much of its flavor.', 'Much of flavor comes from smell, so food tastes bland with a stuffy nose.'),
        prompt: at('Why does food taste boring when you hold your nose?', 'Why does food taste bland when you have a cold?'),
        little: ['Your nose helps you taste', 'Your tongue falls asleep', 'Food gets colder'],
        big: ['Much of flavor comes from smell', 'Colds remove taste buds', 'Mucus makes food sweeter', 'The tongue stops working in winter'],
        hint: at('Remember the jelly bean trick!', 'Smells travel from your mouth up to your nose.'),
        explanation: at('Yes! Your nose is part of tasting.', 'Right! Smell provides much of what we call flavor.'),
      },
      {
        key: 'renew',
        emoji: '🔁',
        title: 'Taste Buds Renew',
        summary: at('Taste bud cells keep getting replaced.', 'Taste bud cells are replaced about every week or two.'),
        prompt: at('Do your taste buds stay the same forever?', 'About how often are taste bud cells replaced?'),
        little: ['No, they keep renewing', 'Yes, forever', 'They fall off and never come back'],
        big: ['About every week or two', 'Once every 10 years', 'Every second', 'Never'],
        hint: at('They get new ones often!', 'It is about the same as a couple of weeks.'),
        explanation: at('Right! They keep renewing.', 'Correct! About every week or two.'),
      },
    ],
  },

  /* 3. SLEEP & DREAMS ------------------------------------------------------- */
  {
    id: 'bs-dreams',
    title: 'Sleep & Dreams',
    subtitle: at('Your brain stays busy while you sleep!', 'Memory sorting, REM dreams, resting muscles, and how much sleep kids need'),
    emoji: '😴',
    palette: 'indigo',
    sticker: { title: 'Dream Detective', description: 'Learned why we sleep and dream!' },
    slides: [
      {
        title: at('A Busy Brain at Night', 'Sleep Sorts Your Memories'),
        narration: at(
          'When you sleep, your brain is not off. It is busy putting away what you learned today, like tidying up a toy box!',
          'Sleep isn’t your brain switching off. During sleep it replays and sorts the day’s experiences, strengthening important memories. That’s why sleeping well helps you remember what you learned, including your science facts!'
        ),
      },
      {
        title: at('Dream Time', 'REM Sleep'),
        narration: at(
          'Most of your dreams happen in a part of sleep when your eyes zip back and forth under your eyelids!',
          'Sleep comes in cycles. The most vivid dreams usually happen during REM sleep, short for rapid eye movement, when your eyes dart around beneath closed lids and your brain is very active.'
        ),
        scienceWord: {
          term: 'REM Sleep',
          pronunciation: 'REM SLEEP',
          meaning: at('Dream sleep, when your eyes move fast under your eyelids.', 'Rapid eye movement sleep, when the most vivid dreams usually happen.'),
        },
      },
      {
        title: at('Why You Don’t Act Out Dreams', 'Muscles on Pause'),
        narration: at(
          'In dream sleep, your body stays very still, so you don’t run around when you dream about running!',
          'During REM sleep your brain sends signals that relax most of your muscles, so you don’t act out your dreams. Your breathing muscles and eye muscles keep working.'
        ),
        whoaFact: at('Everyone dreams, even if they don’t remember!', 'Most people have several dream periods each night, but usually forget them within minutes of waking.'),
      },
      {
        title: at('How Much Sleep Do Kids Need?', 'Sleep for Growing Brains'),
        narration: at(
          'Kids need lots of sleep, around 10 to 13 hours for little kids and 9 to 12 hours for bigger kids. Sleep helps you grow and feel happy!',
          'Sleep experts recommend 10 to 13 hours (including naps) for kids aged 3 to 5, and 9 to 12 hours for kids aged 6 to 12. Growth hormone is released during deep sleep, and good sleep helps with mood, attention, and learning.'
        ),
        tryItNow: at(
          'Tonight, notice what time you get into bed and when you wake up. Count the hours with a grown-up!',
          'Keep a sleep diary for a week: write down bedtime, wake time, and how you felt. Do you notice a pattern?'
        ),
      },
    ],
    labPrompt: at('Tap each part of a good night’s sleep!', 'Discover each part of sleep, then order a night from bedtime to morning.'),
    lab: {
      title: 'Night of Sleep',
      items: [
        { id: 'bedtime', emoji: '🛏️', name: 'Bedtime', fact: at('Lights out, time to rest!', 'A regular bedtime helps your body clock.') },
        { id: 'light', emoji: '💤', name: 'Light Sleep', fact: at('You drift off softly.', 'The first stage: easy to wake up.') },
        { id: 'deep', emoji: '🌊', name: 'Deep Sleep', fact: at('Super deep sleep helps you grow!', 'Growth hormone is released; hard to wake up.') },
        { id: 'rem', emoji: '💭', name: 'REM Dreams', fact: at('Dream time! Your eyes zip around.', 'Vivid dreams; most muscles relax.') },
        { id: 'morning', emoji: '🌅', name: 'Wake Up', fact: at('Good morning! Your brain sorted your memories.', 'After several cycles, you wake refreshed.') },
      ],
      sort: {
        prompt: at('Put the night in order, from bedtime to morning!', 'Order one sleep cycle, from bedtime to waking.'),
        order: ['bedtime', 'light', 'deep', 'rem', 'morning'],
        firstLabel: 'Night',
        lastLabel: 'Morning',
      },
    },
    facts: [
      {
        key: 'memory',
        emoji: '🗃️',
        title: 'Sleep Sorts Memories',
        summary: at('Your brain puts away what you learned while you sleep.', 'During sleep the brain replays and strengthens important memories.'),
        prompt: at('What does your brain do while you sleep?', 'How does sleep help learning?'),
        little: ['Puts away what you learned', 'Turns completely off', 'Forgets everything'],
        big: ['It strengthens the day’s important memories', 'It erases everything you learned', 'It stops working until morning', 'It only controls snoring'],
        hint: at('Like tidying a toy box.', 'The brain replays the day.'),
        explanation: at('Yes! Your brain tidies up your memories.', 'Right! Sleep helps lock in memories.'),
      },
      {
        key: 'rem',
        emoji: '💭',
        title: 'REM Dreams',
        summary: at('Most dreams happen when your eyes zip around in sleep.', 'Vivid dreams usually happen during REM (rapid eye movement) sleep.'),
        prompt: at('When do most dreams happen?', 'During which sleep stage do vivid dreams usually happen?'),
        little: ['When eyes zip around in sleep', 'When you brush your teeth', 'At lunch'],
        big: ['REM sleep', 'Right as you lie down', 'Only during naps', 'While awake'],
        hint: at('Your eyes move fast under your eyelids.', 'R-E-M stands for rapid eye movement.'),
        explanation: at('Yes! REM is dream time.', 'Correct! REM sleep is when vivid dreams happen.'),
      },
      {
        key: 'muscles',
        emoji: '🧘',
        title: 'Muscles Pause',
        summary: at('Your body stays still in dream sleep.', 'During REM, most muscles relax so you don’t act out dreams.'),
        prompt: at('Why don’t you run around when you dream about running?', 'Why don’t people act out their dreams?'),
        little: ['Your muscles stay relaxed', 'Your bed holds you down', 'Dreams are boring'],
        big: ['The brain relaxes most muscles during REM', 'Blankets are too heavy', 'Dreams only happen when awake', 'Legs fall asleep first'],
        hint: at('Your brain tells muscles to rest.', 'Only breathing and eye muscles keep working.'),
        explanation: at('Yes! Your muscles relax while you dream.', 'Right! The brain pauses most muscles.'),
      },
      {
        key: 'hours',
        emoji: '⏰',
        title: 'How Much Sleep',
        summary: at('Kids need lots of sleep: around 10 hours or more.', 'Experts recommend 10–13 hours for ages 3–5 and 9–12 hours for ages 6–12.'),
        prompt: at('How much sleep do kids need?', 'How much sleep is recommended for kids aged 6 to 12?'),
        little: ['About 10 hours or more', 'About 2 hours', 'No sleep'],
        big: ['9 to 12 hours', '4 to 5 hours', '15 to 18 hours', '6 hours'],
        hint: at('A lot more than a nap!', 'It is more than most grown-ups need.'),
        explanation: at('Yes! Lots of sleep helps you grow.', 'Correct! 9 to 12 hours for school-age kids.'),
      },
    ],
  },
];

export const BRAIN_SEGMENT: Segment = {
  id: SEG,
  order: 9,
  title: 'Your Brain & Senses',
  tagline: 'Optical illusions, taste tricks, and why we dream!',
  emoji: '🧠',
  accentHex: '#8B5CF6',
  gradientClass: 'from-violet-500 via-purple-500 to-fuchsia-500',
  status: 'live',
  lessons: BRAIN_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
