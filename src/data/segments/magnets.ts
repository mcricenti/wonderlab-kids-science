import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'magnets-electricity';

export const MAGNET_LESSONS: LessonSpec[] = [
  /* 1. POLES ----------------------------------------------------------------- */
  {
    id: 'me-poles',
    title: 'North & South Poles',
    subtitle: at('Snap! Push! Magnets are magic to feel!', 'Attract, repel, and what happens when you cut a magnet in half'),
    emoji: '🧲',
    palette: 'red',
    sticker: { title: 'Pole Pal', description: 'Snapped and pushed magnets together!' },
    slides: [
      {
        title: at('Snap Together!', 'Opposites Attract'),
        narration: at(
          'Every magnet has two ends: a north pole and a south pole. Put north next to south and SNAP! They pull together.',
          'Every magnet has a north pole and a south pole. Opposite poles attract: put a north near a south and they pull together, even before they touch.'
        ),
        scienceWord: {
          term: 'Attract',
          pronunciation: 'uh-TRAKT',
          meaning: at('To pull together.', 'To pull toward each other.'),
        },
      },
      {
        title: at('Push Apart!', 'Matching Poles Repel'),
        narration: at(
          'Now put north next to north. They push each other away! It feels like an invisible pillow between them.',
          'Matching poles repel. North pushes away north, and south pushes away south. You can feel the push through empty air. Some trains even use magnets to float above their track!'
        ),
        scienceWord: {
          term: 'Repel',
          pronunciation: 'ri-PELL',
          meaning: at('To push away.', 'To push away from each other.'),
        },
      },
      {
        title: at('What Sticks?', 'Only Some Metals'),
        narration: at(
          'Magnets pull on iron and steel, like a paper clip. They don’t pull on wood, plastic, or a soda can!',
          'Magnets pull strongly on iron, nickel, cobalt, and most steel, which is made from iron. They don’t pull on wood, plastic, or many other metals. Aluminum cans and copper pennies don’t stick!'
        ),
        tryItNow: at(
          'With a grown-up, touch a big fridge magnet to things around the house. What sticks? Never put a magnet in your mouth!',
          'With a grown-up, test ten things with a large fridge magnet and guess first. Keep magnets away from your mouth, and away from phones and medical devices.'
        ),
        whoaFact: at(
          'Safety first! If anyone swallows a magnet, tell a grown-up right away.',
          'Magnet safety: two swallowed magnets can pull together inside the body and cause serious harm. If it ever happens, tell a grown-up right away, because it is an emergency.'
        ),
      },
      {
        title: at('Cut It in Half', 'You Can’t Get Just One Pole'),
        narration: at(
          'What if you cut a magnet in half? You get two little magnets! Each one has its own north and its own south.',
          'Cut a bar magnet in half and you don’t get a separate north and south. You get two smaller magnets, each with both poles. Nobody has ever found a magnet with only one pole.'
        ),
      },
    ],
    labPrompt: at('Tap each thing. Does it stick to a magnet?', 'Discover what magnets pull on, and what they ignore.'),
    lab: {
      title: 'Stick or Not?',
      items: [
        { id: 'ns', emoji: '🧲', name: 'North Meets South', fact: at('They snap together!', 'Opposite poles attract.') },
        { id: 'nn', emoji: '↔️', name: 'North Meets North', fact: at('They push apart!', 'Matching poles repel.') },
        { id: 'clip', emoji: '📎', name: 'Steel Paper Clip', fact: at('It sticks!', 'Most paper clips are steel, which is mostly iron.') },
        { id: 'half', emoji: '✂️', name: 'Magnet Cut in Half', fact: at('Now there are two magnets!', 'Each half has its own north and south.') },
        { id: 'can', emoji: '🥫', name: 'Aluminum Can', fact: at('It does not stick.', 'Aluminum is a metal, but magnets don’t pull on it.') },
        { id: 'pencil', emoji: '✏️', name: 'Wooden Pencil', fact: at('It does not stick.', 'Wood is not magnetic.') },
      ],
    },
    facts: [
      {
        key: 'attract',
        emoji: '🧲',
        title: 'Opposites Attract',
        summary: at('A north pole and a south pole pull together.', 'Opposite poles attract: north and south pull together.'),
        prompt: at('What happens when north and south poles meet?', 'Which two poles pull toward each other?'),
        little: ['They snap together', 'They push apart', 'They melt'],
        big: ['North and south', 'North and north', 'South and south', 'East and west'],
        hint: at('Snap!', 'Opposites attract.'),
        explanation: at('Yes! Opposite poles pull together.', 'Right! Opposite poles attract.'),
      },
      {
        key: 'repel',
        emoji: '↔️',
        title: 'Matching Poles Repel',
        summary: at('Two north poles push each other away.', 'Matching poles repel: they push each other away.'),
        prompt: at('What do two north poles do?', 'You push two south poles together. What do you feel?'),
        little: ['Push each other away', 'Hug', 'Fall asleep'],
        big: ['They push apart', 'They snap together', 'Nothing at all', 'They get cold'],
        hint: at('It feels like an invisible pillow.', 'Matching poles don’t like to meet.'),
        explanation: at('Yes! Matching poles push apart.', 'Correct! Matching poles repel.'),
      },
      {
        key: 'iron',
        emoji: '📎',
        title: 'What Magnets Pull',
        summary: at('Magnets pull on iron and steel, not on wood or plastic.', 'Magnets pull on iron, nickel, cobalt, and most steel, but not on aluminum or copper.'),
        prompt: at('What will stick to a magnet?', 'Why does a steel paper clip stick to a magnet, but not an aluminum can?'),
        little: ['A steel paper clip', 'A wooden spoon', 'A banana'],
        big: ['Steel is mostly iron, and aluminum isn’t magnetic', 'The can is too big', 'Aluminum isn’t a metal', 'The can is empty'],
        hint: at('It is made of a metal with iron in it.', 'Which metal has iron in it?'),
        explanation: at('Yes! Steel has iron, and magnets pull on iron.', 'Right! Magnets pull on iron, nickel, and cobalt.'),
      },
      {
        key: 'cut',
        emoji: '✂️',
        title: 'Cutting a Magnet',
        summary: at('Cut a magnet in half and you get two magnets.', 'Cut a magnet and each piece still has both a north and a south pole.'),
        prompt: at('You cut a magnet in half. What do you have now?', 'You cut a bar magnet in half. How many poles does each piece have?'),
        little: ['Two little magnets', 'Two rocks', 'Nothing'],
        big: ['2 poles', '1 pole', '0 poles', '4 poles'],
        hint: at('Each piece still works!', 'You can’t get just a north.'),
        explanation: at('Yes! Each half is a whole new magnet.', 'Correct! Each piece has its own north and south.'),
      },
    ],
  },

  /* 2. EARTH ----------------------------------------------------------------- */
  {
    id: 'me-earth',
    title: 'Earth Is a Giant Magnet',
    subtitle: at('Compasses and dancing lights in the sky!', 'Compasses, a magnetic shield, auroras, and flipping poles'),
    emoji: '🧭',
    palette: 'indigo',
    sticker: { title: 'Compass Captain', description: 'Followed Earth’s giant magnet!' },
    slides: [
      {
        title: at('A Magnet as Big as a Planet', 'Where Earth’s Magnetism Comes From'),
        narration: at(
          'Earth is a giant magnet! Deep down, there is hot, melted metal that swirls and swirls. That makes Earth magnetic.',
          'Deep inside Earth, the outer core is liquid iron and nickel. As it swirls, it makes electric currents, and those make a magnetic field that reaches far out into space.'
        ),
      },
      {
        title: at('The Compass Points the Way', 'How a Compass Works'),
        narration: at(
          'A compass has a tiny magnet that can spin. Earth’s big magnet turns it so it points north. Now you won’t get lost!',
          'A compass needle is a small magnet that turns freely. It lines up with Earth’s magnetic field, so one end points toward magnetic north. That is close to the North Pole on a map, but not exactly the same spot.'
        ),
        scienceWord: {
          term: 'Compass',
          pronunciation: 'KUM-puss',
          meaning: at('A tool that points north.', 'A tool with a magnetic needle that shows direction.'),
        },
        tryItNow: at(
          'With a grown-up, open a compass on a phone. Which way is north from your front door?',
          'With a grown-up, find north with a compass. Then bring a fridge magnet near a real compass needle and watch it swing.'
        ),
      },
      {
        title: at('Dancing Lights', 'Auroras: The Sky Glows'),
        narration: at(
          'The Sun blows tiny bits at Earth. Earth’s magnet steers them toward the top and bottom of the world, and the sky glows green and red!',
          'The Sun sends out a stream of charged particles. Earth’s magnetic field turns most of them away, and guides some toward the poles. When they hit gases high in the air, the gases glow. Oxygen glows green and red, and nitrogen glows blue and purple.'
        ),
        scienceWord: {
          term: 'Aurora',
          pronunciation: 'uh-ROR-uh',
          meaning: at('Glowing lights in the night sky.', 'Lights in the sky near the poles, made when particles from the Sun hit the air.'),
        },
      },
      {
        title: at('The Flip!', 'The Poles Can Swap'),
        narration: at(
          'Long, long ago, Earth’s magnet flipped upside down! A compass back then would have pointed south.',
          'Earth’s magnetic poles wander, and now and then they swap places. The last big flip was about 780,000 years ago. Flips take a very long time, and fossils show no sign that they harmed living things.'
        ),
        whoaFact: at('The magnetic north pole moves every year!', 'Magnetic north is on the move. In recent years it has traveled tens of miles a year!'),
      },
    ],
    labPrompt: at('Tap each magnetic surprise!', 'Discover how Earth’s magnetism shows up around the world.'),
    lab: {
      title: 'Planet Magnet',
      items: [
        { id: 'core', emoji: '🌍', name: 'Outer Core', fact: at('Hot, melted metal swirls down there.', 'Swirling liquid iron makes Earth’s magnetic field.') },
        { id: 'compass', emoji: '🧭', name: 'Compass', fact: at('Its tiny magnet points north.', 'The needle lines up with Earth’s magnetic field.') },
        { id: 'aurora', emoji: '🌌', name: 'Aurora', fact: at('Green and red lights in the sky!', 'Particles from the Sun make gases in the air glow.') },
        { id: 'flip', emoji: '🔄', name: 'Pole Flip', fact: at('Long ago, a compass would point south.', 'The last full flip was about 780,000 years ago.') },
        { id: 'turtle', emoji: '🐢', name: 'Sea Turtle', fact: at('Turtles can feel Earth’s magnet!', 'Sea turtles sense the magnetic field and use it to find their way.') },
      ],
    },
    facts: [
      {
        key: 'core',
        emoji: '🌍',
        title: 'Earth’s Magnetic Core',
        summary: at('Swirling melted metal inside Earth makes it a magnet.', 'Swirling liquid iron in the outer core makes Earth’s magnetic field.'),
        prompt: at('What swirls deep inside Earth and makes it a magnet?', 'What makes Earth’s magnetic field?'),
        little: ['Hot, melted metal', 'Cold milk', 'Ocean water'],
        big: ['Swirling liquid iron in the outer core', 'Magnets buried by people', 'The Moon’s gravity', 'Ice at the North Pole'],
        hint: at('It is very hot and very deep.', 'It is a liquid metal layer.'),
        explanation: at('Yes! Swirling, melted metal does it.', 'Right! Moving liquid iron makes electric currents and a magnetic field.'),
      },
      {
        key: 'compass',
        emoji: '🧭',
        title: 'Compass',
        summary: at('A compass has a tiny magnet that points north.', 'A compass needle is a magnet that lines up with Earth’s magnetic field.'),
        prompt: at('Which way does a compass point?', 'Why does a compass needle turn to point north?'),
        little: ['North', 'Up to the sky', 'To the kitchen'],
        big: ['It lines up with Earth’s magnetic field', 'It is pulled by the wind', 'It follows the Sun', 'It has a tiny motor'],
        hint: at('It is where polar bears live.', 'The needle is a small magnet.'),
        explanation: at('Yes! It points north.', 'Correct! The needle is a magnet that lines up with Earth’s field.'),
      },
      {
        key: 'aurora',
        emoji: '🌌',
        title: 'Auroras',
        summary: at('Tiny bits from the Sun make the sky glow near the poles.', 'Earth’s field guides particles from the Sun toward the poles, where they make the air glow.'),
        prompt: at('What are the dancing green lights in the sky called?', 'What makes an aurora glow?'),
        little: ['An aurora', 'A rainbow', 'A flashlight'],
        big: ['Particles from the Sun hitting gases in the air', 'Moonlight shining on snow', 'City lights', 'Fire in the clouds'],
        hint: at('Uh-ROR-uh!', 'It starts with the Sun and ends high in our air.'),
        explanation: at('Yes! It is an aurora.', 'Right! Oxygen glows green and red, and nitrogen glows blue and purple.'),
      },
      {
        key: 'flip',
        emoji: '🔄',
        title: 'Flipping Poles',
        summary: at('Long ago, Earth’s magnet flipped.', 'Earth’s magnetic poles have swapped many times. The last big flip was about 780,000 years ago.'),
        prompt: at('Long ago, Earth’s magnet did something funny. What?', 'What happens to Earth’s magnetic poles once in a very long while?'),
        little: ['It flipped', 'It fell off', 'It turned to ice'],
        big: ['They swap places', 'They disappear forever', 'They move to the Moon', 'They melt the ice caps'],
        hint: at('A compass would have pointed the other way!', 'North became south.'),
        explanation: at('Yes! North and south traded places.', 'Correct! It has happened many times in Earth’s past.'),
      },
    ],
  },

  /* 3. STATIC ---------------------------------------------------------------- */
  {
    id: 'me-static',
    title: 'Static Electricity & Zaps',
    subtitle: at('Make hair stand up and balloons stick!', 'Electrons on the move, sticky balloons, and tiny lightning'),
    emoji: '🎈',
    palette: 'yellow',
    sticker: { title: 'Zap Zapper', description: 'Made hair stand up with a balloon!' },
    slides: [
      {
        title: at('Tiny Bits That Jump', 'Rubbing Moves Electrons'),
        narration: at(
          'Everything is made of tiny bits. Some super tiny bits are called electrons. When you rub a balloon on your hair, electrons jump onto the balloon!',
          'Everything is made of atoms, and atoms have tiny parts called electrons. Rub a balloon on your hair and some electrons move onto the balloon. Now the balloon has extra, and your hair is missing some.'
        ),
        scienceWord: {
          term: 'Electron',
          pronunciation: 'ih-LEK-tron',
          meaning: at('A super tiny bit that can move and make electricity.', 'A tiny part of an atom with a negative charge.'),
        },
      },
      {
        title: at('Crazy Hair', 'Why Your Hair Stands Up'),
        narration: at(
          'Now every hair has the same kind of charge, and matching charges push apart. So your hairs spread out and stand up!',
          'Matching charges repel, and opposite charges attract. After rubbing, all your hairs have the same charge, so they push apart and stand up. The balloon has the opposite charge, so your hair reaches for it.'
        ),
        tryItNow: at(
          'With a grown-up, rub a blown-up balloon on your hair ten times. Lift it slowly and look in a mirror!',
          'With a grown-up, rub a balloon on your hair, then hold it near tiny bits of tissue paper. Watch them jump! Throw away any popped balloon pieces.'
        ),
      },
      {
        title: at('Sticky Balloon', 'A Balloon on the Wall'),
        narration: at(
          'Put the rubbed balloon on a wall. It sticks with no glue! After a while, the extra electrons leak away and it falls.',
          'A rubbed balloon can stick to a wall. Its extra electrons push the wall’s electrons back a little, so the wall’s surface becomes slightly positive and pulls on the balloon. As the extra electrons leak away, the balloon drops.'
        ),
      },
      {
        title: at('Zap!', 'The Spark'),
        narration: at(
          'Shuffle your socks on the carpet, then touch a metal doorknob. ZAP! The extra electrons jump all at once. Lightning is a giant zap just like that!',
          'Shuffling on carpet can load you with extra electrons. When you reach for a metal doorknob, they jump across in a tiny spark. Lightning is the same idea on a giant scale: a huge spark from a storm cloud.'
        ),
        whoaFact: at(
          'You get more zaps in winter, because the air is dry!',
          'Zaps are more common in winter. Damp air helps extra charge leak away, but dry air lets it build up.'
        ),
      },
    ],
    labPrompt: at('Tap each one to see static at work!', 'Discover static electricity around the house and in the sky.'),
    lab: {
      title: 'Static Safari',
      items: [
        { id: 'balloon', emoji: '🎈', name: 'Rubbed Balloon', fact: at('It picked up extra electrons!', 'Rubbing moved electrons from your hair to the balloon.') },
        { id: 'hair', emoji: '🙆', name: 'Hair Standing Up', fact: at('Each hair pushes the others away.', 'Hairs with the same charge repel.') },
        { id: 'wall', emoji: '🧱', name: 'Balloon on a Wall', fact: at('It sticks with no glue!', 'Opposite charges attract, so it holds on.') },
        { id: 'knob', emoji: '⚡', name: 'Doorknob Zap', fact: at('Electrons jump in a tiny spark!', 'Extra electrons leap to the metal all at once.') },
        { id: 'laundry', emoji: '🧦', name: 'Clingy Socks', fact: at('Dryer socks stick together!', 'Clothes rub in the dryer, pick up charge, and cling.') },
        { id: 'lightning', emoji: '🌩️', name: 'Lightning', fact: at('A giant zap from a cloud!', 'Charge builds up in a storm cloud, then jumps.') },
      ],
      sort: {
        prompt: at('Go from the smallest zap to the biggest!', 'Order these from least to most powerful.'),
        order: ['laundry', 'knob', 'lightning'],
        firstLabel: 'Tiny',
        lastLabel: 'Giant',
      },
    },
    facts: [
      {
        key: 'electrons',
        emoji: '🎈',
        title: 'Rubbing Moves Electrons',
        summary: at('Rubbing a balloon on your hair moves tiny electrons.', 'Rubbing can move electrons from one thing to another, which leaves both charged.'),
        prompt: at('You rub a balloon on your hair. What tiny things jump onto the balloon?', 'What moves from your hair to a balloon when you rub it?'),
        little: ['Electrons', 'Ants', 'Raindrops'],
        big: ['Electrons', 'Magnets', 'Germs', 'Air bubbles'],
        hint: at('They start with E.', 'They are tiny parts of atoms.'),
        explanation: at('Yes! Tiny electrons jump over.', 'Right! Electrons move, so both things become charged.'),
      },
      {
        key: 'hair',
        emoji: '🙆',
        title: 'Hair Standing Up',
        summary: at('Hairs with the same charge push apart.', 'Matching charges repel, so charged hairs spread out.'),
        prompt: at('Why does your hair stand up after you rub it with a balloon?', 'What do two things with the same charge do?'),
        little: ['The hairs push each other away', 'The hairs are scared', 'The balloon is windy'],
        big: ['They repel (push apart)', 'They attract (pull together)', 'They stop moving forever', 'They turn into magnets'],
        hint: at('Each hair wants its own space!', 'It is like two north poles.'),
        explanation: at('Yes! Matching charges push apart.', 'Correct! Matching charges repel, just like matching poles.'),
      },
      {
        key: 'stick',
        emoji: '🧱',
        title: 'Sticky Balloon',
        summary: at('A rubbed balloon can stick to a wall.', 'Opposite charges attract, so a charged balloon can cling to a wall.'),
        prompt: at('How can you make a balloon stick to a wall with no glue?', 'Why does a rubbed balloon stick to a wall?'),
        little: ['Rub it on your hair first', 'Paint it', 'Sing to it'],
        big: ['Opposite charges attract', 'The wall is a magnet', 'The balloon is wet', 'Gravity pushes it sideways'],
        hint: at('You need to give it extra electrons.', 'Think about what opposites do.'),
        explanation: at('Yes! Rubbing gives it extra electrons.', 'Right! The charged balloon pulls on the opposite charge in the wall.'),
      },
      {
        key: 'zap',
        emoji: '⚡',
        title: 'The Zap',
        summary: at('A zap is electrons jumping all at once.', 'A static shock is extra electrons jumping in a tiny spark. Lightning is a giant one.'),
        prompt: at('What is a giant zap from a storm cloud called?', 'What is the spark when you touch a doorknob in winter?'),
        little: ['Lightning', 'Snow', 'A cloud'],
        big: ['Extra electrons jumping to the metal', 'Heat from your hand', 'A magnet inside the door', 'Dust burning up'],
        hint: at('It flashes in the sky.', 'You picked up something extra from the carpet.'),
        explanation: at('Yes! Lightning is a giant zap.', 'Correct! The extra electrons jump across all at once.'),
      },
    ],
  },

  /* 4. CIRCUITS -------------------------------------------------------------- */
  {
    id: 'me-circuits',
    title: 'Simple Circuits & Switches',
    subtitle: at('Light up a bulb!', 'Loops, switches, conductors, and staying safe'),
    emoji: '💡',
    palette: 'blue',
    sticker: { title: 'Circuit Champ', description: 'Built a loop and lit the bulb!' },
    slides: [
      {
        title: at('Electricity Needs a Loop', 'A Complete Circuit'),
        narration: at(
          'Electricity travels around and around in a loop, like a race track. If there is a gap, everything stops, and the light goes out!',
          'Electricity flows only around a complete loop, called a circuit. A battery pushes electrons out one end, through the wire and the bulb, and back to the other end. Break the loop anywhere and the bulb goes dark.'
        ),
        scienceWord: {
          term: 'Circuit',
          pronunciation: 'SUR-kit',
          meaning: at('A loop for electricity.', 'A complete path that electricity can flow around.'),
        },
      },
      {
        title: at('On and Off', 'What a Switch Does'),
        narration: at(
          'A switch is like a little bridge. Bridge down: the light is on! Bridge up: the light is off!',
          'A switch opens and closes a gap in the circuit. Switch on, and the metal parts touch to complete the loop. Switch off, and there is a gap, so the flow stops.'
        ),
        tryItNow: at(
          'Hold hands in a circle with your family. Squeeze one hand and pass the squeeze around. Now let go in one spot: it can’t get past the gap!',
          'Make a hand-holding circle and pass a squeeze around. Break the circle in one place. That is an open switch!'
        ),
      },
      {
        title: at('Wires Love Metal', 'Conductors and Insulators'),
        narration: at(
          'Electricity zips through metal. It can’t get through rubber or plastic. That is why wires have metal inside and plastic outside!',
          'Conductors let electricity flow easily. Metals like copper are great ones. Insulators, like plastic, rubber, and dry wood, block it. That is why a wire is copper inside with a plastic coat outside.'
        ),
        scienceWord: {
          term: 'Conductor',
          pronunciation: 'kun-DUK-ter',
          meaning: at('Something electricity can zip through, like metal.', 'A material that electricity flows through easily.'),
        },
      },
      {
        title: at('Stay Safe!', 'Electricity Safety'),
        narration: at(
          'Wall plugs are very strong and can hurt you. Never put anything in an outlet. Keep plugged-in things away from water!',
          'A small AA battery gives a gentle push, but a wall outlet is strong enough to hurt or kill. Never put anything into an outlet. Keep plugged-in things away from water, because tap water conducts electricity, and stay far from power lines.'
        ),
        whoaFact: at('Water and plugged-in things don’t mix!', 'Your body conducts electricity too, partly because it is full of salty water. That is why shocks are dangerous.'),
      },
    ],
    labPrompt: at('Tap each circuit part!', 'Discover the parts of a circuit and what lets electricity through.'),
    lab: {
      title: 'Circuit Parts',
      items: [
        { id: 'loop', emoji: '🔋', name: 'Battery Loop', fact: at('Electricity needs a whole loop.', 'The battery pushes electrons around a complete circuit.') },
        { id: 'switch', emoji: '🔘', name: 'Switch', fact: at('A little bridge for electricity.', 'Closed means on. Open means off.') },
        { id: 'copper', emoji: '🪙', name: 'Copper Wire', fact: at('Electricity zips through!', 'Copper is a great conductor.') },
        { id: 'outlet', emoji: '🔌', name: 'Wall Outlet', fact: at('Never put anything in it!', 'Outlets are strong enough to kill. Only grown-ups handle them.') },
        { id: 'rubber', emoji: '🧤', name: 'Rubber', fact: at('Electricity can’t get through.', 'Rubber is an insulator.') },
        { id: 'bulb', emoji: '💡', name: 'Light Bulb', fact: at('It glows when the loop is closed!', 'It turns electricity into light.') },
      ],
    },
    facts: [
      {
        key: 'loop',
        emoji: '🔋',
        title: 'A Complete Loop',
        summary: at('Electricity needs a whole loop to flow.', 'Electricity flows only around a complete loop called a circuit.'),
        prompt: at('What shape of path does electricity need?', 'There is a tiny gap in the wire. Why does the bulb stay dark?'),
        little: ['A whole loop', 'A zigzag', 'A dead end'],
        big: ['The circuit isn’t complete', 'The bulb is shy', 'The battery is too big', 'The wire is too shiny'],
        hint: at('Like a race track!', 'Electricity has to get all the way around.'),
        explanation: at('Yes! Around and around in a loop.', 'Right! A gap breaks the circuit.'),
      },
      {
        key: 'switch',
        emoji: '🔘',
        title: 'Switches',
        summary: at('A switch opens and closes the loop.', 'A switch opens or closes a gap in a circuit to turn it off or on.'),
        prompt: at('What turns a light on and off?', 'You flip a light switch off. What did you do to the circuit?'),
        little: ['A switch', 'A sandwich', 'A magnet'],
        big: ['Opened a gap in it', 'Made it longer', 'Used up the electricity', 'Turned it into a magnet'],
        hint: at('It is on the wall in your room.', 'Think of a drawbridge going up.'),
        explanation: at('Yes! A switch is like a little bridge.', 'Correct! Off means the loop has a gap.'),
      },
      {
        key: 'conductor',
        emoji: '🪙',
        title: 'Conductors',
        summary: at('Electricity goes through metal but not through plastic or rubber.', 'Conductors, like copper, let electricity flow. Insulators, like plastic and rubber, block it.'),
        prompt: at('What does electricity zip through?', 'Why are wires copper on the inside and plastic on the outside?'),
        little: ['Metal', 'Plastic', 'Rubber'],
        big: ['Copper carries electricity and plastic blocks it', 'Plastic carries it and copper blocks it', 'Copper is softer to hold', 'Plastic makes it go faster'],
        hint: at('It is shiny and hard.', 'One is a conductor, and one is an insulator.'),
        explanation: at('Yes! Metal lets electricity through.', 'Right! Copper conducts, and plastic insulates.'),
      },
      {
        key: 'safety',
        emoji: '🔌',
        title: 'Electricity Safety',
        summary: at('Never put anything in a wall outlet.', 'Never put anything in an outlet, and keep plugged-in things away from water.'),
        prompt: at('What should you never put things into?', 'Why should you keep plugged-in things away from water?'),
        little: ['A wall outlet', 'A toy box', 'A backpack'],
        big: ['Tap water conducts electricity', 'Water makes electricity cold', 'Water turns off gravity', 'It makes the water taste bad'],
        hint: at('It is where grown-ups plug in lamps.', 'It could carry a shock to you.'),
        explanation: at('Yes! Stay away from outlets.', 'Correct! Tap water can carry a dangerous shock.'),
      },
    ],
  },
];

export const MAGNETS_SEGMENT: Segment = {
  id: SEG,
  order: 11,
  title: 'Magnets & Electricity',
  tagline: 'Snap magnetic poles together and light up safe circuits!',
  emoji: '🧲',
  accentHex: '#3B82F6',
  gradientClass: 'from-blue-600 via-indigo-500 to-cyan-500',
  status: 'live',
  lessons: MAGNET_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
