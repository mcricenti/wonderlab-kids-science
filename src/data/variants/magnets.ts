import { ask, type VariantTable } from './types';

export const MAGNET_VARIANTS: VariantTable = {
  'me-poles-c-attract': [
    ask(
      'How many ends, or poles, does a magnet have?', ['Two', 'One', 'Ten'], 'North and...',
      'You bring a north pole near a south pole. What do you feel?', ['They pull together', 'They push apart', 'Nothing', 'They get hot'], 'Opposites...',
      ['Yes! A north pole and a south pole.', 'Right! Opposite poles attract.']
    ),
    ask(
      'A magnet has a north pole. What is the other end called?', ['The south pole', 'The top pole', 'The flag pole'], 'It is the opposite of north.',
      'What does “attract” mean?', ['Pull together', 'Push apart', 'Spin around', 'Break in half'], 'It is what opposite poles do.',
      ['Yes! North and south.', 'Right! Opposite poles attract, so they pull together.']
    ),
  ],
  'me-poles-c-repel': [
    ask(
      'Two magnets won’t touch. They push apart! Which ends are facing?', ['Two of the same', 'Two different ones', 'No ends at all'], 'Matching ends don’t like to meet.',
      'What is the word for magnets pushing each other away?', ['Repel', 'Attract', 'Reflect', 'Rotate'], 'It is the opposite of attract.',
      ['Yes! Matching poles push apart.', 'Right! Matching poles repel.']
    ),
    ask(
      'You try to push north and north together. What does it feel like?', ['An invisible pillow', 'Glue', 'Ice cream'], 'They push back!',
      'Your magnets are pushing apart. How can you make them snap together?', ['Turn one of them around', 'Paint one of them', 'Get them wet', 'Warm them in your hand'], 'You need opposite poles facing.',
      ['Yes! It is a push you can’t see.', 'Right! Flip one, and opposite poles face each other.']
    ),
  ],
  'me-poles-c-iron': [
    ask(
      'Will a wooden block stick to a magnet?', ['No', 'Yes', 'Only on Tuesdays'], 'Magnets like iron.',
      'Which three metals do magnets pull on strongly?', ['Iron, nickel, and cobalt', 'Gold, silver, and copper', 'Aluminum, tin, and lead', 'Copper, brass, and gold'], 'Steel has the first one in it.',
      ['Yes, you’re right: it won’t stick. Wood has no iron in it.', 'Right! Iron, nickel, and cobalt.']
    ),
    ask(
      'Does a magnet stick to every kind of metal?', ['No, only some', 'Yes, every one', 'It sticks to no metals'], 'Try it on a soda can.',
      'A magnet won’t stick to a shiny can. What metal might the can be?', ['Aluminum', 'Iron', 'Steel', 'Nickel'], 'Most soda cans are made of it.',
      ['Yes! It sticks to iron and steel, but not to a soda can.', 'Right! Aluminum isn’t pulled by a magnet.']
    ),
  ],
  'me-poles-c-cut': [
    ask(
      'You cut a magnet into two pieces. Do the pieces still work?', ['Yes, both of them', 'No, they are broken', 'Only one does'], 'Now you have two!',
      'Can you cut a magnet so that one piece is only a north pole?', ['No, every piece has both poles', 'Yes, if you cut in the middle', 'Yes, with a very sharp saw', 'Yes, but only once'], 'Nobody has ever found a magnet with one pole.',
      ['Yes! Each piece is a magnet.', 'Right! Every piece gets its own north and south.']
    ),
    ask(
      'You have 1 magnet and cut it in half. How many magnets now?', ['2', '1', '0'], 'Count the pieces.',
      'You cut a magnet into 3 pieces. How many poles are there altogether?', ['6 poles', '3 poles', '2 poles', '1 pole'], 'Each piece has two.',
      ['Yes! Two magnets.', 'Right! 3 magnets with 2 poles each.']
    ),
  ],
  'me-earth-c-core': [
    ask(
      'What giant round thing is a magnet, and you live on it?', ['Earth', 'A beach ball', 'A pizza'], 'It is our planet!',
      'Which layer of Earth makes the magnetic field?', ['The liquid outer core', 'The rocky crust', 'The oceans', 'The clouds'], 'It is deep down, and it is melted metal.',
      ['Yes! Earth is a giant magnet.', 'Right! The outer core is swirling liquid metal.']
    ),
    ask(
      'Is the metal deep inside Earth hot or cold?', ['Hot and melted', 'Cold and frozen', 'Just like bathwater'], 'It can swirl because it is melted.',
      'What does the liquid iron in the outer core have to do to make a magnetic field?', ['Keep moving', 'Freeze solid', 'Rise to the surface', 'Glow in the dark'], 'It swirls and makes electric currents.',
      ['Yes! It is hot, melted, and swirling.', 'Right! Moving liquid iron makes electric currents and a field.']
    ),
  ],
  'me-earth-c-compass': [
    ask(
      'You are lost in the woods. What tool points north?', ['A compass', 'A spoon', 'A balloon'], 'It has a little needle that spins.',
      'What is the needle of a compass made to be?', ['A small magnet', 'A small battery', 'A small clock hand', 'A small mirror'], 'It has to feel Earth’s magnetic field.',
      ['Yes! A compass shows you north.', 'Right! It is a small magnet that turns freely.']
    ),
    ask(
      'What is inside a compass?', ['A tiny magnet', 'A tiny bird', 'A tiny light'], 'It can spin around.',
      'Is magnetic north exactly the same spot as the North Pole on a map?', ['No, but it is close', 'Yes, exactly', 'No, it is at the South Pole', 'No, it is on the Moon'], 'It even moves a little every year.',
      ['Yes! A tiny magnet that spins.', 'Right! Magnetic north is near the North Pole, but not the same spot.']
    ),
  ],
  'me-earth-c-aurora': [
    ask(
      'What color do auroras often glow?', ['Green', 'Black', 'Brown'], 'It is the color of grass.',
      'Where on Earth are you most likely to see an aurora?', ['Near the poles', 'At the equator', 'Only in Hawaii', 'Under the ocean'], 'Earth’s field guides the particles there.',
      ['Yes! Often green, and sometimes red.', 'Right! Earth’s magnetic field guides particles toward the poles.']
    ),
    ask(
      'What sends the tiny bits that make the sky glow?', ['The Sun', 'A lamp', 'The Moon'], 'It shines all day.',
      'Which gas makes the green light in an aurora?', ['Oxygen', 'Helium', 'Water vapor', 'Neon'], 'You breathe it.',
      ['Yes! They come from the Sun.', 'Right! Oxygen glows green and red.']
    ),
  ],
  'me-earth-c-flip': [
    ask(
      'If Earth’s magnet flipped, which way would a compass point?', ['South', 'North', 'Up'], 'The opposite of north!',
      'About when did Earth’s magnetic poles last do a full flip?', ['About 780,000 years ago', 'About 78 years ago', 'About 780 years ago', 'It has never happened'], 'It was long before there were cities.',
      ['Yes! It would point the other way.', 'Right! It was about 780,000 years ago.']
    ),
    ask(
      'Does Earth’s magnet always stay just the same?', ['No, it can flip', 'Yes, forever', 'It turns off at night'], 'It changes very, very slowly.',
      'Did past flips of the magnetic poles seem to harm living things?', ['No, fossils show no sign of it', 'Yes, all the animals died', 'Yes, the oceans dried up', 'Yes, it started the Ice Age'], 'Scientists checked the fossils.',
      ['Yes! Once in a long, long while, it flips.', 'Right! Life carried on through many flips.']
    ),
  ],
  'me-static-c-electrons': [
    ask(
      'How do you give a balloon static electricity?', ['Rub it on your hair', 'Pop it', 'Tell it a joke'], 'Rub, rub, rub!',
      'A balloon picked up extra electrons. What did your hair do?', ['Lost some electrons', 'Gained some electrons', 'Turned into rubber', 'Nothing changed'], 'They had to come from somewhere.',
      ['Yes! Rubbing moves electrons.', 'Right! Electrons moved from your hair to the balloon.']
    ),
    ask(
      'Are electrons big or tiny?', ['Super tiny', 'As big as a car', 'As big as you'], 'You can’t see them.',
      'What are electrons part of?', ['Atoms', 'Magnets only', 'Batteries only', 'Clouds only'], 'Everything is made of them.',
      ['Yes! Way too tiny to see.', 'Right! Electrons are tiny parts of atoms.']
    ),
  ],
  'me-static-c-hair': [
    ask(
      'You take off a hat and your hair goes wild! What is that called?', ['Static electricity', 'Gravity', 'A rainbow'], 'It is a kind of electricity.',
      'Why do charged hairs spread out instead of clumping together?', ['They all have the same charge', 'They have opposite charges', 'They are wet', 'They are magnets'], 'Think of two north poles.',
      ['Yes! Static makes hair stand up.', 'Right! Matching charges repel.']
    ),
    ask(
      'Your hairs have the same charge. Do they push apart or stick together?', ['Push apart', 'Stick together', 'Fall out'], 'They want space!',
      'What do opposite charges do?', ['Attract each other', 'Repel each other', 'Ignore each other', 'Turn into light'], 'It is just like magnet poles.',
      ['Yes! Same charges push apart.', 'Right! Opposites attract, and matching charges repel.']
    ),
  ],
  'me-static-c-stick': [
    ask(
      'A balloon is stuck to the wall with static. What happens after a while?', ['It falls down', 'It grows bigger', 'It stays forever'], 'The extra electrons leak away.',
      'Why does a balloon on the wall fall down after a while?', ['Its extra charge leaks away', 'The wall gets tired', 'The balloon gets heavier', 'Gravity gets stronger'], 'What was holding it there?',
      ['Yes! Down it comes.', 'Right! With no extra charge, nothing holds it up.']
    ),
    ask(
      'You bring a rubbed balloon near tiny bits of tissue paper. What do they do?', ['Jump to the balloon', 'Run away', 'Melt'], 'They want to stick!',
      'A rubbed balloon has extra electrons. What happens to the electrons in the wall next to it?', ['They get pushed back a little', 'They jump into the air', 'They disappear', 'They turn into protons'], 'Matching charges repel.',
      ['Yes! Static pulls them up.', 'Right! That leaves the wall’s surface slightly positive, so it attracts the balloon.']
    ),
  ],
  'me-static-c-zap': [
    ask(
      'You shuffle on the carpet in socks and touch a doorknob. What happens?', ['Zap!', 'It snows', 'The door sings'], 'Ouch, a tiny spark!',
      'Why do you get more static shocks in winter?', ['The air is dry', 'The days are short', 'Doorknobs are bigger', 'Snow is magnetic'], 'Damp air helps charge leak away.',
      ['Yes! A tiny spark jumps.', 'Right! In dry air, charge can build up.']
    ),
    ask(
      'Which is bigger: a doorknob zap or lightning?', ['Lightning', 'A doorknob zap', 'They are the same'], 'One lights up the whole sky.',
      'How is lightning like a doorknob zap?', ['Both are sparks of static electricity', 'Both come from magnets', 'Both need a battery', 'Both are made of fire'], 'One is just much, much bigger.',
      ['Yes! Lightning is a giant zap.', 'Right! Charge builds up, then jumps.']
    ),
  ],
  'me-circuits-c-loop': [
    ask(
      'There is a gap in the wire. Does the bulb light up?', ['No', 'Yes', 'It turns purple'], 'Electricity can’t jump the gap.',
      'What is the word for a complete path that electricity flows around?', ['A circuit', 'A conductor', 'A switch', 'A charge'], 'It sounds a bit like “circle”.',
      ['Yes, you’re right: no light. The loop is broken.', 'Right! A circuit is a complete loop.']
    ),
    ask(
      'What pushes electricity around the loop?', ['A battery', 'A pencil', 'A sandwich'], 'You put one in a flashlight.',
      'Electricity leaves one end of a battery. Where does it have to end up?', ['Back at the other end of the battery', 'In the bulb forever', 'In the ground', 'Outside the wire'], 'It has to go all the way around.',
      ['Yes! The battery gives the push.', 'Right! It needs a complete loop, out and back.']
    ),
  ],
  'me-circuits-c-switch': [
    ask(
      'The switch is like a bridge. Bridge up means the light is...', ['Off', 'On', 'Pink'], 'Electricity can’t get across.',
      'When a switch is closed, is the light on or off?', ['On', 'Off', 'Half on', 'Broken'], 'Closed means the metal parts touch.',
      ['Yes! Bridge up, light off.', 'Right! A closed switch completes the loop.']
    ),
    ask(
      'What part of a flashlight do you push to turn it on?', ['The switch', 'The glass', 'The battery'], 'Click!',
      'What do the metal parts inside a switch do when you turn it on?', ['Touch, so the loop is complete', 'Move apart, so there is a gap', 'Melt together', 'Turn into plastic'], 'The loop has to be whole.',
      ['Yes! Click, and the loop closes.', 'Right! Touching metal closes the gap.']
    ),
  ],
  'me-circuits-c-conductor': [
    ask(
      'You put a rubber eraser in a circuit. Will the bulb light?', ['No, rubber blocks it', 'Yes, very bright', 'It will explode'], 'Electricity likes metal.',
      'What is a material that blocks electricity called?', ['An insulator', 'A conductor', 'A magnet', 'A circuit'], 'Rubber and plastic are two.',
      ['Yes, you’re right: no light. Rubber stops electricity.', 'Right! Insulators block electricity, and conductors carry it.']
    ),
    ask(
      'Why do wires have a plastic coat?', ['To keep us safe', 'To keep them warm', 'To make them tasty'], 'Electricity can’t get through plastic.',
      'You fill a gap in a circuit with a steel paper clip. What happens to the bulb?', ['It lights up', 'It stays dark', 'It pops', 'It turns into a magnet'], 'Is steel a metal?',
      ['Yes! Plastic keeps the electricity inside.', 'Right! Steel is a metal, so it conducts.']
    ),
  ],
  'me-circuits-c-safety': [
    ask(
      'Is it safe to poke something into a wall outlet?', ['No, never', 'Yes, with a fork', 'Yes, with a stick'], 'It is very strong electricity.',
      'Why is a wall outlet so much more dangerous than an AA battery?', ['Its push is much stronger', 'It is bigger', 'It is white', 'It is higher up'], 'One can light a whole house.',
      ['Yes, you’re right: never, ever!', 'Right! An outlet’s electricity is strong enough to kill.']
    ),
    ask(
      'You see a hair dryer near a bathtub full of water. What should you do?', ['Stay away and tell a grown-up', 'Drop it in', 'Play with it'], 'Water and plugs don’t mix.',
      'You see a wire hanging down from a power pole. What should you do?', ['Stay far away and tell a grown-up', 'Move it with a stick', 'Touch it to see if it works', 'Pour water on it'], 'It could still be carrying electricity.',
      ['Yes! Stay away and get help.', 'Right! Keep far back and get a grown-up to call for help.']
    ),
  ],
};
