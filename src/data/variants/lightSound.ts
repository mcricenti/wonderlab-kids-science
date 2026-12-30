import { ask, type VariantTable } from './types';

export const LIGHT_VARIANTS: VariantTable = {
  'ls-shadows-c-straight': [
    ask(
      'Does light zoom in a straight line or a wiggly line?', ['A straight line', 'A wiggly line', 'A circle'], 'Look at a flashlight beam.',
      'What is the fastest thing in the universe?', ['Light', 'Sound', 'A rocket', 'A cheetah'], 'It goes about 300,000 kilometers every second.',
      ['Yes! Light goes straight.', 'Right! Nothing is faster than light.']
    ),
    ask(
      'Which is faster: light or a rocket?', ['Light', 'A rocket', 'They tie'], 'Nothing beats it!',
      'Why can’t you see around a corner without a mirror?', ['Light travels in straight lines', 'Corners soak up light', 'Light is too slow', 'Air blocks light'], 'Light can’t turn by itself.',
      ['Yes! Light is the fastest of all.', 'Right! Light travels straight, so it can’t turn the corner to reach you.']
    ),
  ],
  'ls-shadows-c-shadow': [
    ask(
      'You stand in the sun. What is the dark shape on the ground?', ['Your shadow', 'A hole', 'Your twin'], 'It moves when you move.',
      'Which side of you is your shadow on when the Sun is in front of you?', ['Behind you', 'In front of you', 'On top of you', 'There is no shadow'], 'It is where the light can’t reach.',
      ['Yes! It is your shadow.', 'Right! The shadow falls on the side away from the light.']
    ),
    ask(
      'It is totally dark in your room. Can you make a shadow?', ['No, you need light', 'Yes, a big one', 'Yes, a red one'], 'What does a shadow need?',
      'What two things do you need to make a shadow?', ['A light and something to block it', 'Two mirrors', 'A magnet and a wall', 'Water and glass'], 'One shines, and one gets in the way.',
      ['Yes! No light means no shadow.', 'Right! Something has to block the light.']
    ),
  ],
  'ls-shadows-c-size': [
    ask(
      'Your hand is close to the wall. Is its shadow big or small?', ['Small', 'Giant', 'Invisible'], 'It is far from the flashlight.',
      'You move a puppet away from the flashlight, toward the wall. What happens to its shadow?', ['It gets smaller', 'It gets bigger', 'It disappears', 'It turns blue'], 'It now blocks less of the beam.',
      ['Yes! Close to the wall makes a small shadow.', 'Right! Farther from the light, the shadow shrinks.']
    ),
    ask(
      'When is your outdoor shadow long: early morning or lunchtime?', ['Early morning', 'Lunchtime', 'Never'], 'The Sun is low in the sky.',
      'When is your outdoor shadow the shortest?', ['Around the middle of the day', 'At sunrise', 'At sunset', 'It is always the same'], 'The Sun is highest then.',
      ['Yes! A low Sun makes a long shadow.', 'Right! A high Sun makes a short shadow.']
    ),
  ],
  'ls-shadows-c-opaque': [
    ask(
      'Can light go through a thick book?', ['No', 'Yes', 'Only on Sundays'], 'Hold one up to a lamp.',
      'What is the word for something you can see clearly through, like a window?', ['Transparent', 'Opaque', 'Magnetic', 'Solid'], '“Trans” means across or through.',
      ['Yes, you’re right: it can’t. A book blocks the light.', 'Right! Transparent things let light straight through.']
    ),
    ask(
      'Which makes a darker shadow: a book or a clear cup?', ['A book', 'A clear cup', 'They are the same'], 'Which one blocks more light?',
      'Wax paper lets some light through, but things look blurry. What is the word for that?', ['Translucent', 'Transparent', 'Opaque', 'Reflective'], 'It is in between clear and solid.',
      ['Yes! The book blocks all the light.', 'Right! Translucent means some light gets through.']
    ),
  ],
  'ls-rainbow-c-white': [
    ask(
      'What can split white light into a rainbow?', ['A prism', 'A pillow', 'A pencil'], 'It is a wedge of glass.',
      'What does a prism do to white light?', ['Splits it into colors', 'Turns it black', 'Makes it faster', 'Soaks it all up'], 'Think of Newton’s experiment.',
      ['Yes! A prism makes a rainbow.', 'Right! It spreads the hidden colors apart.']
    ),
    ask(
      'Sunlight looks white. How many colors are really in it?', ['All of them', 'Just one', 'None'], 'Rain can show you!',
      'What do you get if you mix all the colors of light back together?', ['White light', 'Black light', 'Brown light', 'No light'], 'It is the reverse of what a prism does.',
      ['Yes! It is full of colors.', 'Right! Every color together makes white.']
    ),
  ],
  'ls-rainbow-c-order': [
    ask(
      'What color comes last in a rainbow, after blue?', ['Violet', 'Red', 'Yellow'], 'It is like purple.',
      'Which color of light bends the least in a prism?', ['Red', 'Violet', 'Blue', 'Green'], 'It is always at the start of the list.',
      ['Yes! Violet is last.', 'Right! Red bends least, and violet bends most.']
    ),
    ask(
      'Red, orange, yellow... what color is next in a rainbow?', ['Green', 'Red', 'Pink'], 'It is the color of grass.',
      'Why do rainbow colors always come in the same order?', ['Each color bends by its own amount', 'They are painted that way', 'The wind sorts them', 'Red is the heaviest'], 'Think about what glass or water does to each color.',
      ['Yes! Green comes after yellow.', 'Right! Red always bends least and violet most.']
    ),
  ],
  'ls-rainbow-c-bounce': [
    ask(
      'A leaf looks green. What color of light bounces off it to you?', ['Green', 'Red', 'Purple'], 'You see the color that bounces.',
      'What does a black shirt do with most of the light that hits it?', ['Soaks it up', 'Bounces it all back', 'Splits it into a rainbow', 'Lets it pass through'], 'That is why it gets warm in the sun.',
      ['Yes! Green light bounces to your eyes.', 'Right! Black soaks up most colors, so little light bounces back.']
    ),
    ask(
      'Which gets warmer in the sun: a black shirt or a white shirt?', ['A black shirt', 'A white shirt', 'They are the same'], 'One soaks up more light.',
      'A shirt looks white. What is it doing with the colors of light?', ['Reflecting almost all of them', 'Soaking up almost all of them', 'Reflecting only blue', 'Making its own light'], 'White is a mix of...',
      ['Yes! Black soaks up more light and gets warm.', 'Right! All the colors bounce back together, so you see white.']
    ),
  ],
  'ls-rainbow-c-mix': [
    ask(
      'Red light and green light shine on the same spot. What color do you see?', ['Yellow', 'Blue', 'Black'], 'It is the color of a banana.',
      'What color do red light and green light make together?', ['Yellow', 'Brown', 'Purple', 'White'], 'It would surprise a painter!',
      ['Yes! Red and green light make yellow.', 'Right! Mixing light isn’t like mixing paint.']
    ),
    ask(
      'What are the tiny lights in a tablet called?', ['Pixels', 'Pickles', 'Pebbles'], 'It starts with “pix”.',
      'You mix lots of paints and it gets dark. What happens when you mix lots of colored lights?', ['It gets lighter, toward white', 'It gets darker, toward black', 'It turns brown', 'Nothing changes'], 'Each new light adds more light.',
      ['Yes! Tiny lights called pixels.', 'Right! Adding light makes things brighter.']
    ),
  ],
  'ls-mirrors-c-reflect': [
    ask(
      'What do you see when light bounces off a mirror to your eyes?', ['Yourself', 'A dinosaur', 'Nothing'], 'Make a silly face!',
      'Light hits a mirror at a slant. How does it leave?', ['At the same slant, the other way', 'Straight back every time', 'It goes through the mirror', 'It stops'], 'Think of a ball bouncing off a wall.',
      ['Yes! That is your reflection.', 'Right! It leaves at the same angle it came in.']
    ),
    ask(
      'A quiet lake shows trees upside down. What is the water acting like?', ['A mirror', 'A window', 'A lamp'], 'It is smooth and shiny.',
      'Why can you see your face in a calm pond but not in a wavy one?', ['Smooth surfaces bounce light neatly', 'Wavy water is darker', 'Fish are in the way', 'Waves soak up your face'], 'What makes a mirror work?',
      ['Yes! Smooth water works like a mirror.', 'Right! A bumpy surface scatters the light every which way.']
    ),
  ],
  'ls-mirrors-c-refract': [
    ask(
      'A spoon in a glass of water looks bent. Is it really bent?', ['No, light is playing a trick', 'Yes, water bends spoons', 'It melted'], 'Pull it out and look!',
      'Why does light bend when it goes from water into air at a slant?', ['It changes speed', 'It gets tired', 'It gets wet', 'It gets heavier'], 'Light is slower in water.',
      ['Yes, you’re right: it’s a trick! The light bends, not the spoon.', 'Right! Changing speed makes light change direction.']
    ),
    ask(
      'Where can you see the broken straw trick?', ['In a glass of water', 'In a shoe', 'In a sandbox'], 'You need something clear and wet.',
      'Bouncing light is reflection. What is bending light called?', ['Refraction', 'Reflection', 'Attraction', 'Vibration'], 'Swap “flec” for “frac”.',
      ['Yes! Try it with a straw.', 'Right! Refraction is bending.']
    ),
  ],
  'ls-mirrors-c-lens': [
    ask(
      'You look at an ant through a magnifying glass. Does it look bigger or smaller?', ['Bigger', 'Smaller', 'The same'], 'Detectives like this trick.',
      'What does a lens do to light?', ['Bends it', 'Stops it', 'Colors it', 'Freezes it'], 'It is curved on purpose.',
      ['Yes! It makes the ant look big.', 'Right! A lens bends light.']
    ),
    ask(
      'Is it safe to leave a magnifying glass in the sun?', ['No, it can start a fire', 'Yes, always', 'Yes, on paper'], 'It squeezes sunlight into a hot spot.',
      'Why should you never leave a magnifying glass in the sun?', ['It can focus sunlight and start a fire', 'It will melt', 'It will turn into a mirror', 'It will lose its bend'], 'It bends light inward to one hot spot.',
      ['Yes, you’re right: put it away!', 'Right! Focused sunlight gets hot enough to burn.']
    ),
  ],
  'ls-mirrors-c-eyes': [
    ask(
      'What is inside your eye that helps you see clearly?', ['A lens', 'A lamp', 'A mirror'], 'Glasses have them too.',
      'Where does your eye’s lens help focus light?', ['On the back of your eye', 'On your nose', 'On your forehead', 'Outside your eye'], 'That is where your light sensors are.',
      ['Yes! You have a lens in each eye.', 'Right! The light has to focus on the back of your eye.']
    ),
    ask(
      'Things look blurry without them. What are they?', ['Glasses', 'Gloves', 'Socks'], 'You wear them on your face.',
      'What are the clear parts of a pair of glasses?', ['Lenses', 'Prisms', 'Mirrors', 'Windows'], 'They are curved to bend light.',
      ['Yes! Glasses help blurry eyes.', 'Right! Each one is a lens that bends light just enough.']
    ),
  ],
  'ls-sound-c-vibrate': [
    ask(
      'Put your hand on your throat and hum. What do you feel?', ['Wiggling', 'Raindrops', 'Nothing'], 'Hummmm!',
      'How does the sound of a guitar string get to your ear?', ['The air carries the vibration', 'The string flies to you', 'Light carries it', 'It travels through your eyes'], 'The string shakes what is next to it.',
      ['Yes! Your voice wiggles, too.', 'Right! Vibrating air carries sound to your ear.']
    ),
    ask(
      'You hit a drum. What does the drum’s skin do?', ['Shakes', 'Sleeps', 'Melts'], 'Boom, boom!',
      'You touch a ringing bell and it goes quiet. Why?', ['You stopped it from vibrating', 'You scared it', 'You made it cold', 'You blocked the light'], 'What does sound need?',
      ['Yes! It shakes and makes sound.', 'Right! No vibration means no sound.']
    ),
  ],
  'ls-sound-c-pitch': [
    ask(
      'Which makes a low sound: a lion’s roar or a mouse’s squeak?', ['A lion’s roar', 'A mouse’s squeak', 'A bird’s tweet'], 'Low and rumbly!',
      'Which guitar string sounds lower: a thick one or a thin one?', ['The thick one', 'The thin one', 'They sound the same', 'Neither makes sound'], 'Heavy strings vibrate more slowly.',
      ['Yes! Slow wiggles make low sounds.', 'Right! Thick strings vibrate slowly, so they sound low.']
    ),
    ask(
      'Slow wiggles make what kind of sound?', ['A low sound', 'A high sound', 'No sound'], 'Like a big drum.',
      'You press a guitar string to make the vibrating part shorter. What happens to the note?', ['It gets higher', 'It gets lower', 'It gets louder', 'It stops'], 'Short strings vibrate faster.',
      ['Yes! Slow wiggles sound low.', 'Right! Shorter means faster, and faster means higher.']
    ),
  ],
  'ls-sound-c-echo': [
    ask(
      'Where can you hear a good echo?', ['In a big canyon', 'Under a blanket', 'In a pile of pillows'], 'You need big, hard walls.',
      'What happens to sound when it hits a big, hard wall?', ['It bounces back', 'It gets soaked up', 'It turns into light', 'It falls down'], 'Hello... hello... hello...',
      ['Yes! Sound bounces off the rock.', 'Right! Hard surfaces reflect sound.']
    ),
    ask(
      'What soaks up sound: a tile wall or a fluffy pillow?', ['A fluffy pillow', 'A tile wall', 'A mirror'], 'Think soft.',
      'You want a room with less echo. What should you add?', ['A carpet and curtains', 'More tile', 'A big mirror', 'Metal walls'], 'Soft things soak up sound.',
      ['Yes! Soft things soak up sound.', 'Right! Carpet and curtains absorb sound.']
    ),
  ],
  'ls-sound-c-space': [
    ask(
      'What does sound need to travel through?', ['Something like air or water', 'Nothing', 'A phone'], 'It has to wiggle something.',
      'How do astronauts on a spacewalk talk to each other?', ['By radio', 'By shouting', 'By whispering', 'By echo'], 'Shouting won’t work out there.',
      ['Yes! Air, water, or even a wall.', 'Right! Radio waves can cross empty space. Sound can’t.']
    ),
    ask(
      'You ring a bell in space. What do you hear?', ['Nothing', 'Ding-dong', 'A roar'], 'There is no air out there.',
      'Can sound travel through water?', ['Yes, and faster than in air', 'No, never', 'Yes, but slower than in air', 'Only in salt water'], 'Think of whales singing.',
      ['Yes! Space is silent.', 'Right! It goes more than four times faster in water than in air.']
    ),
  ],
};
