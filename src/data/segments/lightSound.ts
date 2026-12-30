import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'light-sound-colors';

export const LIGHT_LESSONS: LessonSpec[] = [
  /* 1. SHADOWS --------------------------------------------------------------- */
  {
    id: 'ls-shadows',
    title: 'Why We See Shadows',
    subtitle: at('Make big shadows and tiny shadows!', 'Straight beams, giant shadow puppets, and see-through things'),
    emoji: '🔦',
    palette: 'amber',
    sticker: { title: 'Shadow Star', description: 'Made giant and tiny shadows!' },
    slides: [
      {
        title: at('Light Zooms Straight', 'Light Travels in Straight Lines'),
        narration: at(
          'Light zooms in straight lines, super fast! It is the fastest thing there is.',
          'Light travels in straight lines, and nothing is faster: about 300,000 kilometers every second. Sunlight still takes about 8 minutes to reach us, because the Sun is so far away.'
        ),
      },
      {
        title: at('Block the Light', 'What a Shadow Is'),
        narration: at(
          'Light can’t go through you. So there is a dark spot behind you, where the light can’t reach. That is your shadow!',
          'When something blocks light, the light can’t bend around it to fill the space behind. That dark area is a shadow. A shadow isn’t a thing. It is a place with less light.'
        ),
        tryItNow: at(
          'Shine a flashlight on the wall and make a bunny with your hand!',
          'In a dark room, shine a flashlight at a wall and make shadow animals. Which finger shapes make the best ears?'
        ),
      },
      {
        title: at('Giant Shadow Puppets', 'How to Grow a Shadow'),
        narration: at(
          'Move your hand close to the flashlight. Your shadow gets huge! Move it close to the wall and it gets small.',
          'Light spreads out from a flashlight. Close to the light, your hand blocks a big part of the beam, so the shadow is huge. Close to the wall, it blocks less, so the shadow is small and sharp.'
        ),
        whoaFact: at(
          'Your outdoor shadow is long in the morning and short at lunchtime!',
          'Sun shadows change too. They are long in the morning and evening, when the Sun is low, and shortest around the middle of the day.'
        ),
      },
      {
        title: at('See-Through Things', 'Clear, Cloudy, or Solid'),
        narration: at(
          'Light goes right through a window. It can’t go through a book. Wax paper lets just a little light in!',
          'Clear things, like glass, are transparent: light goes straight through. Wax paper is translucent: some light gets through, but it is blurry. A book is opaque: it blocks the light and makes a dark shadow.'
        ),
        scienceWord: {
          term: 'Opaque',
          pronunciation: 'oh-PAYK',
          meaning: at('Light can’t get through it.', 'Blocking light completely, so you can’t see through.'),
        },
      },
    ],
    labPrompt: at('Tap each thing. Does light get through?', 'Discover each one, then order them from most light getting through to least.'),
    lab: {
      title: 'Light Tester',
      items: [
        { id: 'beam', emoji: '🔦', name: 'Flashlight Beam', fact: at('The light goes in a straight line.', 'Light travels straight until something is in its way.') },
        { id: 'shadow', emoji: '🐰', name: 'Bunny Shadow', fact: at('Your hand blocks the light!', 'The dark shape is where the light can’t reach.') },
        { id: 'big', emoji: '🐘', name: 'Giant Shadow', fact: at('Get close to the light to grow!', 'Close to the light, you block more of the beam.') },
        { id: 'window', emoji: '🪟', name: 'Clear Window', fact: at('Light goes right through!', 'Transparent: you can see clearly through it.') },
        { id: 'wax', emoji: '📜', name: 'Wax Paper', fact: at('A little light gets through.', 'Translucent: some light passes, but things look blurry.') },
        { id: 'book', emoji: '📕', name: 'Book', fact: at('No light gets through.', 'Opaque: it blocks light and makes a dark shadow.') },
      ],
      sort: {
        prompt: at('Go from the most light to no light!', 'Order these from most light getting through to least.'),
        order: ['window', 'wax', 'book'],
        firstLabel: 'Lots of light',
        lastLabel: 'No light',
      },
    },
    facts: [
      {
        key: 'straight',
        emoji: '🔦',
        title: 'Straight and Fast',
        summary: at('Light travels in straight lines, faster than anything.', 'Light travels in straight lines at about 300,000 kilometers per second, faster than anything else.'),
        prompt: at('What is the fastest thing there is?', 'About how long does sunlight take to reach Earth?'),
        little: ['Light', 'A cheetah', 'A race car'],
        big: ['About 8 minutes', 'About 8 seconds', 'About 8 days', 'About 8 years'],
        hint: at('You turn it on in your room.', 'It is about as long as one science mission!'),
        explanation: at('Yes! Nothing is faster than light.', 'Right! It is about 8 minutes, even at 300,000 kilometers per second.'),
      },
      {
        key: 'shadow',
        emoji: '🐰',
        title: 'What a Shadow Is',
        summary: at('A shadow is a dark spot where light is blocked.', 'A shadow is the darker area behind something that blocks light.'),
        prompt: at('What makes a shadow?', 'What is a shadow, really?'),
        little: ['Something blocks the light', 'Black paint', 'The wind'],
        big: ['A place where light is blocked', 'A reflection of you', 'Dark light', 'A kind of smoke'],
        hint: at('Your hand is in the way!', 'It isn’t a thing. It is a place with less of something.'),
        explanation: at('Yes! Block the light to make a shadow.', 'Correct! It is an area that light can’t reach.'),
      },
      {
        key: 'size',
        emoji: '🐘',
        title: 'Growing a Shadow',
        summary: at('Move closer to the flashlight to make a bigger shadow.', 'The closer an object is to a small light, the bigger its shadow.'),
        prompt: at('How do you make your hand’s shadow giant?', 'Where should you hold a puppet to make its shadow as big as possible?'),
        little: ['Move it close to the flashlight', 'Move it close to the wall', 'Turn off the light'],
        big: ['Close to the light', 'Close to the wall', 'Exactly halfway', 'Behind the flashlight'],
        hint: at('Get near the light!', 'It blocks more of the beam there.'),
        explanation: at('Yes! Close to the light makes it huge.', 'Right! Near the light, it blocks more of the spreading beam.'),
      },
      {
        key: 'opaque',
        emoji: '📕',
        title: 'Clear, Cloudy, Solid',
        summary: at('Light goes through a window but not through a book.', 'Transparent things let light through, translucent things let some through, and opaque things block it.'),
        prompt: at('Which one lets light go right through: a window or a book?', 'What do we call something that blocks all light, like a book?'),
        little: ['A window', 'A book', 'A shoe'],
        big: ['Opaque', 'Transparent', 'Translucent', 'Magnetic'],
        hint: at('You can see outside through it.', 'It starts with O.'),
        explanation: at('Yes! You can see through a window.', 'Correct! Opaque things make dark shadows.'),
      },
    ],
  },

  /* 2. RAINBOWS & COLOR ------------------------------------------------------ */
  {
    id: 'ls-rainbow',
    title: 'Splitting Light into Rainbows',
    subtitle: at('White light is hiding a rainbow!', 'Prisms, why apples look red, and how screens make every color'),
    emoji: '🌈',
    palette: 'pink',
    sticker: { title: 'Rainbow Maker', description: 'Split white light into every color!' },
    slides: [
      {
        title: at('A Secret Rainbow', 'White Light Is a Mix'),
        narration: at(
          'White light has a secret. All the colors of the rainbow are mixed inside it!',
          'White light looks plain, but it is a mix of every color. A glass wedge called a prism can split it apart. Isaac Newton used prisms to show this more than 300 years ago.'
        ),
        scienceWord: {
          term: 'Prism',
          pronunciation: 'PRIZ-um',
          meaning: at('A piece of glass that splits light into colors.', 'A clear, angled block that bends light and splits it into colors.'),
        },
      },
      {
        title: at('Always the Same Order', 'Red Bends Least, Violet Bends Most'),
        narration: at(
          'Rainbow colors always line up the same way: red, orange, yellow, green, blue, and violet!',
          'Light bends when it enters glass, and each color bends a different amount. Red bends the least and violet bends the most, so the colors always fan out in the same order: red, orange, yellow, green, blue, violet.'
        ),
        tryItNow: at(
          'Look for a little rainbow on a soap bubble or the back of an old CD!',
          'Set a clear glass of water on a sunny windowsill over white paper and hunt for a rainbow. Never look at the Sun.'
        ),
      },
      {
        title: at('Why Is an Apple Red?', 'Color Is Light That Bounces'),
        narration: at(
          'Light hits an apple. The apple soaks up most colors and bounces red back to your eyes. So it looks red!',
          'A red apple soaks up most of the colors in white light and bounces red light to your eyes. A white shirt bounces almost all colors, and a black shirt soaks up most of them, which is why black gets warmer in the sun.'
        ),
      },
      {
        title: at('Mixing Colored Light', 'Three Lights Make Every Color'),
        narration: at(
          'Mix red light and green light. You get yellow light! Add blue light and it turns white. Mixing light is different from mixing paint.',
          'TV and tablet screens have only three kinds of tiny lights: red, green, and blue. Red and green light make yellow. All three together make white. Paint works the other way: mix lots of paints and it gets darker.'
        ),
        whoaFact: at(
          'Your tablet has millions of tiny lights!',
          'A screen is covered in tiny dots called pixels, and each one has a red, a green, and a blue part.'
        ),
      },
    ],
    labPrompt: at('Tap each colorful clue!', 'Discover each clue, then put the colors in rainbow order.'),
    lab: {
      title: 'Color Lab',
      items: [
        { id: 'white', emoji: '⚪', name: 'White Light', fact: at('All the colors are mixed inside!', 'A mix of every color of light.') },
        { id: 'prism', emoji: '🔺', name: 'Prism', fact: at('It splits light into a rainbow.', 'Each color bends by a different amount.') },
        { id: 'apple', emoji: '🍎', name: 'Red Apple', fact: at('It bounces red light to you.', 'It soaks up most other colors and reflects red.') },
        { id: 'screen', emoji: '📱', name: 'Screen Pixels', fact: at('Tiny red, green, and blue lights!', 'Three colors of light can make all the rest.') },
        { id: 'red', emoji: '🔴', name: 'Red', fact: at('Red is first in the rainbow.', 'Red light bends the least.') },
        { id: 'green', emoji: '🟢', name: 'Green', fact: at('Green is in the middle.', 'Green sits between yellow and blue.') },
        { id: 'violet', emoji: '🟣', name: 'Violet', fact: at('Violet is last.', 'Violet light bends the most.') },
      ],
      sort: {
        prompt: at('Put the colors in rainbow order!', 'Order these colors from the one that bends least to the one that bends most.'),
        order: ['red', 'green', 'violet'],
        firstLabel: 'Bends least',
        lastLabel: 'Bends most',
      },
    },
    facts: [
      {
        key: 'white',
        emoji: '⚪',
        title: 'White Light Is a Mix',
        summary: at('White light has all the rainbow colors inside.', 'White light is a mix of all the colors, and a prism can split them apart.'),
        prompt: at('What is hiding inside white light?', 'What did Newton’s prisms show about white light?'),
        little: ['All the colors', 'Milk', 'Nothing'],
        big: ['It is a mix of all the colors', 'It has no color in it at all', 'It is the only real color', 'It is made of glass'],
        hint: at('Think of a rainbow.', 'He split it apart.'),
        explanation: at('Yes! A whole rainbow is in there.', 'Right! White light is every color mixed together.'),
      },
      {
        key: 'order',
        emoji: '🌈',
        title: 'Rainbow Order',
        summary: at('Rainbow colors always go red, orange, yellow, green, blue, violet.', 'Red light bends least and violet bends most, so rainbow colors always come in the same order.'),
        prompt: at('Which color comes first in a rainbow, before orange?', 'Which color of light bends the most in a prism?'),
        little: ['Red', 'Green', 'Blue'],
        big: ['Violet', 'Red', 'Yellow', 'Green'],
        hint: at('It is the color of a strawberry.', 'It is at the far end from red.'),
        explanation: at('Yes! Red is first.', 'Correct! Violet bends most, and red bends least.'),
      },
      {
        key: 'bounce',
        emoji: '🍎',
        title: 'Why Things Have Color',
        summary: at('A red apple bounces red light to your eyes.', 'Things look the color of the light they reflect. A red apple reflects red and absorbs most other colors.'),
        prompt: at('Which color of light does a red apple bounce to your eyes?', 'Why does a red apple look red?'),
        little: ['Red', 'Blue', 'Green'],
        big: ['It reflects red light and soaks up most other colors', 'It soaks up red light', 'It makes its own red light', 'Red paint is under the skin'],
        hint: at('It is the color you see!', 'Which light gets to your eyes?'),
        explanation: at('Yes! Red bounces back to you.', 'Right! You see the light that bounces off.'),
      },
      {
        key: 'mix',
        emoji: '📱',
        title: 'Mixing Light',
        summary: at('Red, green, and blue light together make white.', 'Screens mix red, green, and blue light. All three together make white.'),
        prompt: at('Mix red, green, and blue light. What color do you get?', 'Which three colors of light does a screen mix to make all the others?'),
        little: ['White', 'Black', 'Brown'],
        big: ['Red, green, and blue', 'Red, yellow, and blue', 'Orange, green, and purple', 'Black, white, and gray'],
        hint: at('It is the color of snow.', 'It isn’t the same three as paint.'),
        explanation: at('Yes! All three make white light.', 'Correct! Light mixes with red, green, and blue.'),
      },
    ],
  },

  /* 3. MIRRORS & LENSES ------------------------------------------------------ */
  {
    id: 'ls-mirrors',
    title: 'Mirrors & Bending Lenses',
    subtitle: at('Bounce light and bend it!', 'Bouncing beams, a broken-looking straw, and how glasses work'),
    emoji: '🪞',
    palette: 'cyan',
    sticker: { title: 'Beam Bouncer', description: 'Bounced and bent beams of light!' },
    slides: [
      {
        title: at('Light Bounces', 'Mirrors Follow a Rule'),
        narration: at(
          'Light bounces off a mirror like a ball bounces off a wall. That is how you see your own face!',
          'A mirror is so smooth that light bounces off it neatly. It always leaves at the same angle it came in, like a ball bouncing off a wall. That is called reflection.'
        ),
        scienceWord: {
          term: 'Reflection',
          pronunciation: 'ri-FLEK-shun',
          meaning: at('Light bouncing back.', 'Light bouncing off a surface.'),
        },
      },
      {
        title: at('The Broken Straw Trick', 'Light Bends in Water'),
        narration: at(
          'Put a straw in a glass of water. It looks broken! Light bends when it goes from water into air, and that tricks your eyes.',
          'Light travels slower in water than in air. When it crosses from one to the other at a slant, it bends. That is refraction, and it makes a straw in water look broken at the surface.'
        ),
        scienceWord: {
          term: 'Refraction',
          pronunciation: 'ri-FRAK-shun',
          meaning: at('Light bending.', 'Light bending as it passes from one material into another.'),
        },
        tryItNow: at(
          'Put a straw or spoon in a clear glass of water. Look from the side!',
          'Draw an arrow on paper and slide it behind a round glass of water. Move it back slowly. The arrow flips!'
        ),
      },
      {
        title: at('Magnify!', 'Lenses Bend Light on Purpose'),
        narration: at(
          'A magnifying glass is fat in the middle. It bends the light so a tiny bug looks big!',
          'A lens is a curved piece of glass or plastic that bends light. A magnifying glass is thicker in the middle, so it bends light inward and makes close-up things look bigger.'
        ),
        whoaFact: at(
          'Never leave a magnifying glass in the sun. It can start a fire!',
          'Safety: a magnifying glass can squeeze sunlight into a spot hot enough to start a fire. Never leave one in the sun, and never look at the Sun through any lens.'
        ),
      },
      {
        title: at('Glasses Help Eyes', 'Lenses in Your Eyes and on Your Nose'),
        narration: at(
          'You have a lens inside each eye! If things look blurry, glasses bend the light a little more to help you see.',
          'Each of your eyes has a lens that helps focus light on the back of the eye. If the light doesn’t focus in the right place, things look blurry, and glasses add just the right extra bend.'
        ),
      },
    ],
    labPrompt: at('Tap each light bender and bouncer!', 'Discover which things bounce light and which ones bend it.'),
    lab: {
      title: 'Bounce or Bend?',
      items: [
        { id: 'mirror', emoji: '🪞', name: 'Mirror', fact: at('Light bounces off!', 'Bounce: light leaves at the same angle it came in.') },
        { id: 'straw', emoji: '🥤', name: 'Straw in Water', fact: at('It looks broken!', 'Bend: light changes direction as it leaves the water.') },
        { id: 'magnifier', emoji: '🔍', name: 'Magnifying Glass', fact: at('It makes tiny things look big.', 'Bend: its fat middle bends light inward.') },
        { id: 'glasses', emoji: '👓', name: 'Glasses', fact: at('They help blurry eyes.', 'Bend: they move the focus to the right spot in your eye.') },
        { id: 'lake', emoji: '🏞️', name: 'Still Lake', fact: at('It can look like a mirror!', 'Bounce: smooth water reflects the sky and trees.') },
        { id: 'telescope', emoji: '🔭', name: 'Telescope', fact: at('It helps you see far away.', 'Telescopes gather light with mirrors or lenses.') },
      ],
    },
    facts: [
      {
        key: 'reflect',
        emoji: '🪞',
        title: 'Reflection',
        summary: at('Light bounces off a mirror.', 'Reflection is light bouncing off a surface, at the same angle it came in.'),
        prompt: at('What does light do when it hits a mirror?', 'What do we call light bouncing off a mirror?'),
        little: ['It bounces', 'It stops and naps', 'It melts'],
        big: ['Reflection', 'Refraction', 'Friction', 'Evaporation'],
        hint: at('Like a ball on a wall!', 'It is what you see when you look in the mirror.'),
        explanation: at('Yes! Boing! Light bounces.', 'Right! Reflection is light bouncing.'),
      },
      {
        key: 'refract',
        emoji: '🥤',
        title: 'Refraction',
        summary: at('Light bends in water, so a straw looks broken.', 'Refraction is light bending when it passes from one material into another, like water into air.'),
        prompt: at('Why does a straw in water look broken?', 'What do we call light bending as it leaves water?'),
        little: ['Light bends', 'The straw snaps', 'Fish bite it'],
        big: ['Refraction', 'Reflection', 'Rotation', 'Repulsion'],
        hint: at('It is a trick on your eyes.', 'It sounds a lot like the word for bouncing.'),
        explanation: at('Yes! Bending light tricks your eyes.', 'Correct! Refraction is light bending.'),
      },
      {
        key: 'lens',
        emoji: '🔍',
        title: 'Lenses',
        summary: at('A magnifying glass bends light to make things look big.', 'A lens is curved so that it bends light. One that is thicker in the middle can make things look bigger.'),
        prompt: at('What makes a tiny bug look big?', 'Where is a magnifying glass thickest?'),
        little: ['A magnifying glass', 'A window', 'A spoonful of sugar'],
        big: ['In the middle', 'At the edges', 'At the handle', 'It is flat all over'],
        hint: at('Detectives use one.', 'Its shape bends light inward.'),
        explanation: at('Yes! It bends light to make things look big.', 'Right! Its fat middle bends the light inward.'),
      },
      {
        key: 'eyes',
        emoji: '👓',
        title: 'Eyes and Glasses',
        summary: at('Glasses bend light to help blurry eyes see.', 'Your eye has a lens that focuses light, and glasses add extra bend when things look blurry.'),
        prompt: at('What can you wear to help blurry eyes?', 'How do glasses fix blurry vision?'),
        little: ['Glasses', 'A hat', 'Mittens'],
        big: ['They bend light so it focuses in the right place', 'They make the room brighter', 'They make your eyes bigger', 'They clean the air'],
        hint: at('They sit on your nose.', 'They are lenses, so what do they do to light?'),
        explanation: at('Yes! Glasses bend the light just right.', 'Correct! They move the focus to the back of your eye.'),
      },
    ],
  },

  /* 4. SOUND ----------------------------------------------------------------- */
  {
    id: 'ls-sound',
    title: 'Vibrations, Pitch & Echoes',
    subtitle: at('Wiggles make sound!', 'High notes, low notes, echoes, and silent space'),
    emoji: '🎸',
    palette: 'violet',
    sticker: { title: 'Sound Scientist', description: 'Turned wiggles into music!' },
    slides: [
      {
        title: at('Sound Is a Wiggle', 'Vibrations Make Sound'),
        narration: at(
          'Pluck a guitar string. It wiggles super fast! The wiggle shakes the air, and the air shakes your ear. That is sound!',
          'Sound starts with a vibration, a fast back-and-forth wiggle. A guitar string pushes on the air next to it, that air pushes the next bit, and the wave travels to your ear.'
        ),
        scienceWord: {
          term: 'Vibration',
          pronunciation: 'vy-BRAY-shun',
          meaning: at('A fast wiggle.', 'A quick back-and-forth movement.'),
        },
        tryItNow: at('Put your hand on your throat and hum. Feel the wiggle?', 'Touch your throat and hum low, then high. Can you feel your vocal cords vibrate?'),
      },
      {
        title: at('High and Low', 'Fast Wiggles, High Notes'),
        narration: at(
          'Fast wiggles make high sounds, like a mouse squeak. Slow wiggles make low sounds, like a lion’s roar!',
          'Pitch is how high or low a sound is. The faster something vibrates, the higher the pitch. Short, thin, tight strings vibrate faster than long, thick, loose ones, so they sound higher.'
        ),
        scienceWord: {
          term: 'Pitch',
          pronunciation: 'PITCH',
          meaning: at('How high or low a sound is.', 'How high or low a sound is, set by how fast it vibrates.'),
        },
      },
      {
        title: at('Echo... echo...', 'Echoes Are Sound Bouncing'),
        narration: at(
          'Shout at a big cliff and your voice comes back! Sound bounced off the hard rock. That is an echo.',
          'Sound bounces off hard, smooth surfaces like cliffs and tiled walls. If the bounce comes back late enough, you hear an echo. Soft things like carpet, curtains, and pillows soak up sound instead.'
        ),
      },
      {
        title: at('Shhh! Space Is Silent', 'Sound Needs Something to Shake'),
        narration: at(
          'Sound needs something to wiggle, like air or water. In space there is no air. So nobody could hear you sing!',
          'Sound can travel through air, water, and even solid things, because it needs something to vibrate. Space is almost empty, so sound can’t get through. Astronauts on a spacewalk talk by radio.'
        ),
        whoaFact: at('Sound goes faster in water than in air!', 'Sound moves more than four times faster in water than in air.'),
      },
    ],
    labPrompt: at('Tap each sound maker!', 'Discover each sound, then order them from lowest pitch to highest.'),
    lab: {
      title: 'Sound Studio',
      items: [
        { id: 'string', emoji: '🎸', name: 'Guitar String', fact: at('It wiggles to make sound.', 'The string’s vibration shakes the air.') },
        { id: 'mouse', emoji: '🐭', name: 'Mouse Squeak', fact: at('Fast wiggles, high sound!', 'Very fast vibrations make a very high pitch.') },
        { id: 'cliff', emoji: '🏔️', name: 'Echo Cliff', fact: at('Your voice bounces back!', 'Hard rock reflects sound.') },
        { id: 'space', emoji: '🧑‍🚀', name: 'Outer Space', fact: at('No air, no sound!', 'Sound needs matter to travel through.') },
        { id: 'drum', emoji: '🥁', name: 'Big Drum', fact: at('Slow wiggles, low boom!', 'A big drum skin vibrates slowly, so it sounds low.') },
        { id: 'flute', emoji: '🪈', name: 'Flute', fact: at('The air inside wiggles.', 'The air inside vibrates faster than a big drum’s skin.') },
      ],
      sort: {
        prompt: at('Go from the lowest sound to the highest!', 'Order these from lowest pitch to highest.'),
        order: ['drum', 'flute', 'mouse'],
        firstLabel: 'Low',
        lastLabel: 'High',
      },
    },
    facts: [
      {
        key: 'vibrate',
        emoji: '🎸',
        title: 'Vibrations',
        summary: at('Sound is made by fast wiggles.', 'Every sound starts with a vibration, a fast back-and-forth movement.'),
        prompt: at('What does a guitar string do to make sound?', 'What does every sound start with?'),
        little: ['It wiggles', 'It sleeps', 'It glows'],
        big: ['A vibration', 'A light', 'A magnet', 'A smell'],
        hint: at('Pluck it and watch!', 'It is a fast back-and-forth movement.'),
        explanation: at('Yes! Fast wiggles make sound.', 'Right! Something has to vibrate.'),
      },
      {
        key: 'pitch',
        emoji: '🐭',
        title: 'Pitch',
        summary: at('Fast wiggles make high sounds.', 'The faster something vibrates, the higher its pitch.'),
        prompt: at('Which makes a high, squeaky sound: fast wiggles or slow wiggles?', 'What happens to the pitch when a string vibrates faster?'),
        little: ['Fast wiggles', 'Slow wiggles', 'No wiggles'],
        big: ['It gets higher', 'It gets lower', 'It gets softer', 'It stays the same'],
        hint: at('Think of a tiny mouse.', 'Think of a short, tight string.'),
        explanation: at('Yes! Fast wiggles sound high.', 'Correct! Faster vibrations mean a higher pitch.'),
      },
      {
        key: 'echo',
        emoji: '🏔️',
        title: 'Echoes',
        summary: at('An echo is sound bouncing back.', 'An echo is sound reflecting off a hard surface. Soft things soak sound up.'),
        prompt: at('You shout at a cliff and hear your voice again. What is that?', 'Why is there no echo in a bedroom full of pillows and curtains?'),
        little: ['An echo', 'A ghost', 'A bird'],
        big: ['Soft things soak up sound', 'Bedrooms have no air', 'Pillows are too heavy', 'Sound can’t go indoors'],
        hint: at('The sound bounced!', 'Hard things bounce sound. What do soft things do?'),
        explanation: at('Yes! Your voice bounced back.', 'Right! Soft things absorb sound, so it doesn’t bounce.'),
      },
      {
        key: 'space',
        emoji: '🧑‍🚀',
        title: 'Silent Space',
        summary: at('There is no sound in space because there is no air.', 'Sound needs something to travel through, so it can’t cross nearly empty space.'),
        prompt: at('Could you hear someone singing in space?', 'Why can’t sound travel through space?'),
        little: ['No, there is no air', 'Yes, very loud', 'Only on Mondays'],
        big: ['There is almost nothing there to vibrate', 'It is too dark', 'It is too cold for ears', 'Gravity pulls the sound down'],
        hint: at('Sound needs air or water to wiggle.', 'Sound needs matter.'),
        explanation: at('Yes! No air means no sound.', 'Correct! Without matter, nothing carries the vibration.'),
      },
    ],
  },
];

export const LIGHT_SEGMENT: Segment = {
  id: SEG,
  order: 12,
  title: 'Light, Sound & Colors',
  tagline: 'Bounce beams, split rainbows, and see invisible sound waves!',
  emoji: '🌈',
  accentHex: '#EC4899',
  gradientClass: 'from-pink-500 via-purple-500 to-indigo-500',
  status: 'live',
  lessons: LIGHT_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
