import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'rocks-volcanoes-earth';

export const EARTH_LESSONS: LessonSpec[] = [
  /* 1. EARTH'S LAYERS ------------------------------------------------------- */
  {
    id: 'er-layers',
    title: 'Earth’s Hidden Layers',
    subtitle: at('Earth is layered like a peach!', 'Crust, mantle, outer core, and inner core'),
    emoji: '🌍',
    palette: 'yellow',
    sticker: { title: 'Core Explorer', description: 'Traveled to the center of the Earth!' },
    slides: [
      {
        title: at('Earth Is Like a Peach', 'Four Layers Inside'),
        narration: at(
          'If you could cut Earth in half, it would look a bit like a peach: a thin skin, a thick middle, and a hard pit in the center!',
          'Earth has four main layers: the thin rocky crust, the thick mantle, the liquid outer core, and the solid inner core. Like a peach, the outside skin is the thinnest part.'
        ),
      },
      {
        title: at('The Thin Crust', 'The Crust We Live On'),
        narration: at(
          'We live on the crust, the thin rocky outside. Even the deepest hole people ever dug only scratched the crust!',
          'The crust is about 5 to 70 kilometers thick, thinnest under the oceans and thickest under big mountains. The deepest hole ever drilled, in Russia, reached about 12 kilometers, still only part way through the crust.'
        ),
        scienceWord: {
          term: 'Crust',
          pronunciation: 'KRUST',
          meaning: at('Earth’s thin, rocky outer skin.', 'Earth’s solid outer layer of rock, where we live.'),
        },
      },
      {
        title: at('The Mantle: Slow-Moving Rock', 'The Mantle'),
        narration: at(
          'Under the crust is the mantle, the thickest layer. It is super hot rock that moves very, very slowly, like thick, sticky taffy.',
          'The mantle is about 2,900 kilometers thick, the biggest layer. It is solid rock, but it is so hot that over millions of years it slowly flows, like very stiff putty. These slow currents help move the plates on the surface.'
        ),
        tryItNow: at(
          'Squish some play dough slowly. It bends and flows a little, kind of like the mantle!',
          'Slowly squeeze a ball of putty or modeling clay. It is solid, yet it flows when pushed for a long time, like mantle rock.'
        ),
      },
      {
        title: at('The Metal Core', 'Outer Core and Inner Core'),
        narration: at(
          'In the very middle is the core, made of metal. The outer part is runny liquid metal, and the very center is a solid metal ball as hot as the outside of the Sun!',
          'The outer core is liquid iron and nickel. As it swirls, it creates Earth’s magnetic field, which makes compasses point north. The inner core is a solid iron-nickel ball about as hot as the surface of the Sun, kept solid by enormous pressure.'
        ),
        whoaFact: at('The swirling metal core makes Earth a giant magnet!', 'Earth’s magnetic field shields us from harmful particles streaming from the Sun.'),
      },
    ],
    labPrompt: at('Tap each layer, then go from the outside to the center!', 'Discover each layer, then order them from the surface to the center.'),
    lab: {
      title: 'Journey to the Center of the Earth',
      items: [
        { id: 'crust', emoji: '🏔️', name: 'Crust', fact: at('The thin rocky skin we live on.', '5 to 70 km thick: the thinnest layer.') },
        { id: 'mantle', emoji: '🟠', name: 'Mantle', fact: at('Hot rock that moves super slowly.', 'About 2,900 km thick: hot rock that slowly flows.') },
        { id: 'outer', emoji: '🌀', name: 'Outer Core', fact: at('Liquid metal that makes Earth a magnet!', 'Liquid iron and nickel whose swirling makes the magnetic field.') },
        { id: 'inner', emoji: '🔴', name: 'Inner Core', fact: at('A solid metal ball as hot as the Sun’s surface!', 'Solid iron-nickel, about as hot as the Sun’s surface.') },
      ],
      sort: {
        prompt: at('Dig down from the outside to the very center!', 'Order the layers from the surface to the center.'),
        order: ['crust', 'mantle', 'outer', 'inner'],
        firstLabel: 'Surface',
        lastLabel: 'Center',
      },
    },
    facts: [
      {
        key: 'crust',
        emoji: '🏔️',
        title: 'The Thin Crust',
        summary: at('We live on the crust, Earth’s thin outside layer.', 'The crust (5 to 70 km thick) is Earth’s thinnest layer; we live on it.'),
        prompt: at('Which layer of Earth do we live on?', 'Which layer of Earth is the thinnest?'),
        little: ['The crust', 'The core', 'The mantle'],
        big: ['The crust', 'The mantle', 'The outer core', 'The inner core'],
        hint: at('It is like the peach skin.', 'It is the outside layer.'),
        explanation: at('Yes! We live on the thin crust.', 'Right! The crust is the thinnest layer.'),
      },
      {
        key: 'mantle',
        emoji: '🟠',
        title: 'The Mantle',
        summary: at('The mantle is hot rock that moves very slowly.', 'The mantle is the thickest layer: solid but hot rock that slowly flows.'),
        prompt: at('What is the mantle like?', 'Which statement about the mantle is true?'),
        little: ['Hot rock that moves slowly', 'Cold ice', 'Fluffy clouds'],
        big: ['It is the thickest layer and slowly flows', 'It is the thinnest layer', 'It is made of liquid water', 'It is hollow'],
        hint: at('Remember slowly squishing play dough.', 'It is about 2,900 km thick.'),
        explanation: at('Yes! Hot rock that slowly flows.', 'Correct! The thickest layer, slowly flowing hot rock.'),
      },
      {
        key: 'magnet',
        emoji: '🧭',
        title: 'Earth Is a Magnet',
        summary: at('Swirling liquid metal makes Earth a magnet.', 'The swirling liquid-iron outer core creates Earth’s magnetic field.'),
        prompt: at('What makes Earth a giant magnet?', 'What creates Earth’s magnetic field?'),
        little: ['Swirling liquid metal inside', 'Magnets on the beach', 'The Moon'],
        big: ['The swirling liquid-iron outer core', 'Magnets buried by people', 'Sunlight on the oceans', 'The crust’s mountains'],
        hint: at('It is deep in the core.', 'It is the layer that is liquid metal.'),
        explanation: at('Yes! The swirling metal core.', 'Right! The outer core’s moving iron makes the field.'),
      },
      {
        key: 'inner',
        emoji: '🔴',
        title: 'The Inner Core',
        summary: at('The center of Earth is a solid metal ball as hot as the Sun’s surface.', 'The inner core is solid iron-nickel, about as hot as the Sun’s surface, kept solid by pressure.'),
        prompt: at('What is at the very center of Earth?', 'Why is the super-hot inner core solid?'),
        little: ['A hot metal ball', 'A pool of water', 'A cave of crystals'],
        big: ['Enormous pressure squeezes it solid', 'It is actually cold', 'It is made of ice', 'It is made of diamonds'],
        hint: at('It is made of metal.', 'Think about the weight of everything on top.'),
        explanation: at('Yes! A super-hot ball of metal.', 'Correct! Huge pressure keeps it solid even though it is so hot.'),
      },
    ],
  },

  /* 2. VOLCANOES ------------------------------------------------------------ */
  {
    id: 'er-volcano',
    title: 'How Volcanoes Erupt',
    subtitle: at('Magma, lava, and big fizzy eruptions!', 'Magma chambers, gas pressure, volcano types, and Olympus Mons'),
    emoji: '🌋',
    palette: 'red',
    sticker: { title: 'Lava Legend', description: 'Discovered how volcanoes erupt!' },
    slides: [
      {
        title: at('Magma and Lava', 'Magma Becomes Lava'),
        narration: at(
          'Deep underground, some rock gets so hot it melts. Melted rock underground is called magma. When it comes out of a volcano, we call it lava!',
          'In some places, rock deep underground melts into magma. Magma is lighter than the rock around it, so it rises and collects in a magma chamber. Once it pours out onto the surface, it is called lava, and it can be over 1,000°C.'
        ),
        scienceWord: {
          term: 'Magma',
          pronunciation: 'MAG-muh',
          meaning: at('Melted rock under the ground.', 'Molten rock beneath Earth’s surface; it is called lava once it erupts.'),
        },
      },
      {
        title: at('Like a Shaken Soda!', 'Gas Pressure Drives Eruptions'),
        narration: at(
          'Magma has gas bubbles inside, like a shaken soda bottle. When the pressure gets too big, whoosh, the volcano erupts!',
          'Magma holds dissolved gases like water vapor and carbon dioxide. As it rises, pressure drops and the gas forms bubbles, the way a soda fizzes when opened. Thick, sticky magma traps gas and explodes; runny magma lets gas escape and oozes out gently.'
        ),
        tryItNow: at(
          'With a grown-up, mix baking soda and vinegar in a cup. Watch the fizzy bubbles push up and out, like a volcano!',
          'With a grown-up, add vinegar to baking soda in a bottle. The gas it makes pushes the foam out, just like gas pushing magma.'
        ),
      },
      {
        title: at('Gentle Giants and Explosive Peaks', 'Shield Volcanoes and Stratovolcanoes'),
        narration: at(
          'Some volcanoes are wide and gentle, with runny lava, like the ones in Hawaii. Others are tall and pointy and can explode, like Mount Fuji!',
          'Shield volcanoes, like Mauna Loa in Hawaii, are wide and gently sloped because runny lava flows far. Mauna Loa is the largest active volcano on Earth. Stratovolcanoes, like Mount Fuji and Mount St. Helens, are steep cones built from layers of ash and sticky lava and can erupt explosively.'
        ),
      },
      {
        title: at('The Biggest Volcano of All', 'Olympus Mons on Mars'),
        narration: at(
          'The biggest volcano we know is not on Earth. It is on Mars! It is called Olympus Mons, and it is more than twice as tall as Mount Everest.',
          'Olympus Mons on Mars is the largest volcano in the solar system, about 22 kilometers high, roughly two and a half times the height of Everest, and about as wide as the state of Arizona.'
        ),
        whoaFact: at('New islands can be made by volcanoes!', 'The Hawaiian Islands were built by volcanoes, and the Big Island is still growing.'),
      },
    ],
    labPrompt: at('Tap each step, then show how a volcano erupts!', 'Discover each stage, then order the eruption from start to finish.'),
    lab: {
      title: 'Eruption Simulator',
      items: [
        { id: 'melt', emoji: '🔥', name: 'Rock Melts', fact: at('Deep rock gets so hot it melts into magma.', 'Heat deep underground melts rock into magma.') },
        { id: 'rise', emoji: '⬆️', name: 'Magma Rises', fact: at('Magma floats up because it is lighter.', 'Lighter magma rises and pools in a magma chamber.') },
        { id: 'pressure', emoji: '🫧', name: 'Gas Builds Up', fact: at('Gas bubbles push like a shaken soda.', 'Gas bubbles grow as pressure drops, building force.') },
        { id: 'erupt', emoji: '🌋', name: 'Eruption!', fact: at('Whoosh! Lava and ash burst out!', 'Magma escapes as lava, ash, and gas.') },
        { id: 'cool', emoji: '🪨', name: 'Lava Cools', fact: at('Lava cools into brand-new rock.', 'Lava hardens into new igneous rock, building land.') },
      ],
      sort: {
        prompt: at('Put the eruption steps in order!', 'Order the eruption from start to finish.'),
        order: ['melt', 'rise', 'pressure', 'erupt', 'cool'],
        firstLabel: 'Start',
        lastLabel: 'End',
      },
    },
    facts: [
      {
        key: 'magma',
        emoji: '🔥',
        title: 'Magma vs. Lava',
        summary: at('Melted rock is magma underground and lava above ground.', 'Molten rock is called magma underground and lava once it reaches the surface.'),
        prompt: at('What do we call melted rock once it comes out of a volcano?', 'What is the difference between magma and lava?'),
        little: ['Lava', 'Magma', 'Mud'],
        big: ['Magma is underground; lava has reached the surface', 'Lava is cold; magma is hot', 'Magma is on Mars; lava is on Earth', 'They are two different kinds of metal'],
        hint: at('It glows orange and flows down the mountain.', 'It is the same melted rock in two different places.'),
        explanation: at('Yes! Outside the volcano it is called lava.', 'Right! Same molten rock, different name depending on where it is.'),
      },
      {
        key: 'gas',
        emoji: '🫧',
        title: 'Gas Makes It Erupt',
        summary: at('Gas bubbles push magma out, like a shaken soda.', 'Dissolved gases form bubbles as magma rises; the pressure drives eruptions.'),
        prompt: at('What pushes lava out of a volcano?', 'What drives a volcanic eruption?'),
        little: ['Gas bubbles', 'Wind', 'Rain'],
        big: ['Pressure from gas bubbles in the magma', 'Ocean waves pushing on it', 'The Moon pulling it out', 'Animals digging tunnels'],
        hint: at('Think of a shaken soda bottle.', 'Think of opening a fizzy drink.'),
        explanation: at('Yes! Gas bubbles push it out.', 'Correct! Expanding gas builds pressure and pushes magma out.'),
      },
      {
        key: 'maunaloa',
        emoji: '🏝️',
        title: 'Mauna Loa',
        summary: at('Mauna Loa in Hawaii is Earth’s biggest active volcano.', 'Mauna Loa, a wide shield volcano in Hawaii, is the largest active volcano on Earth.'),
        prompt: at('Where is the biggest active volcano on Earth?', 'What is the largest active volcano on Earth?'),
        little: ['Hawaii', 'The North Pole', 'A playground'],
        big: ['Mauna Loa, a shield volcano in Hawaii', 'Mount Fuji in Japan', 'Mount Everest', 'Mount Rushmore'],
        hint: at('It is on an island in the Pacific Ocean.', 'It is wide and gently sloped from runny lava.'),
        explanation: at('Yes! Mauna Loa in Hawaii.', 'Right! Mauna Loa, a giant shield volcano.'),
      },
      {
        key: 'olympus',
        emoji: '🔴',
        title: 'Olympus Mons',
        summary: at('The biggest volcano in the solar system is on Mars.', 'Olympus Mons on Mars (~22 km high) is the largest volcano in the solar system.'),
        prompt: at('Where is the biggest volcano in the solar system?', 'Which is the largest known volcano in the solar system?'),
        little: ['On Mars', 'In my backyard', 'On the Sun'],
        big: ['Olympus Mons on Mars', 'Mauna Loa on Earth', 'Mount Fuji on Earth', 'A volcano on the Moon'],
        hint: at('It is on the red planet!', 'It is about 22 km tall.'),
        explanation: at('Yes! Olympus Mons on Mars.', 'Correct! Olympus Mons is about two and a half Everests tall.'),
      },
    ],
  },

  /* 3. THREE TYPES OF ROCKS -------------------------------------------------- */
  {
    id: 'er-rocks',
    title: 'The Three Types of Rocks',
    subtitle: at('Fire rocks, layer rocks, and changed rocks!', 'Igneous, sedimentary, metamorphic, and the never-ending rock cycle'),
    emoji: '🪨',
    palette: 'stone',
    sticker: { title: 'Rock Hound', description: 'Sorted all three types of rocks!' },
    slides: [
      {
        title: at('Fire Rocks', 'Igneous Rock'),
        narration: at(
          'When lava or magma cools down, it becomes hard rock called igneous rock. Some is shiny black glass, and one kind, pumice, is so bubbly it floats!',
          'Igneous rock forms when magma or lava cools and hardens. Granite cools slowly underground and has big crystals. Obsidian cools so fast it becomes natural glass, and pumice is so full of gas bubbles that it can float on water.'
        ),
        scienceWord: {
          term: 'Igneous',
          pronunciation: 'IG-nee-us',
          meaning: at('Rock made from cooled lava or magma.', 'Rock formed when molten rock cools; from the Latin word for fire.'),
        },
      },
      {
        title: at('Layer Rocks', 'Sedimentary Rock'),
        narration: at(
          'Sand, mud, and shells pile up in layers. Over a long time, the layers press together and turn into rock. This is where we find fossils!',
          'Sedimentary rock forms when bits of sand, mud, and shells settle in layers and slowly get pressed and cemented together. Sandstone and limestone are examples. Most fossils are found in sedimentary rock.'
        ),
        tryItNow: at(
          'Pour sand, then soil, then pebbles into a clear jar of water. Watch them settle into layers!',
          'Shake sand, soil, and gravel in a jar of water and let it settle overnight. You will see sediment layers, the start of sedimentary rock.'
        ),
      },
      {
        title: at('Changed Rocks', 'Metamorphic Rock'),
        narration: at(
          'Deep underground, rocks get squeezed and heated until they change into new rocks! Chalky limestone can turn into shiny marble.',
          'Metamorphic rock forms when heat and pressure deep underground change an existing rock without melting it. Limestone becomes marble, and the mudstone shale becomes slate.'
        ),
      },
      {
        title: at('The Rock Cycle', 'Rocks Recycle Themselves'),
        narration: at(
          'Rocks are always slowly changing from one kind to another. It takes a super long time, but rocks recycle, just like bottles and cans!',
          'Over millions of years, any rock can become another type. Rocks wear down into sediment, get buried and squeezed, melt into magma, and cool again. This slow loop is called the rock cycle.'
        ),
        whoaFact: at('Some rocks are older than the dinosaurs, way older!', 'The oldest known bits of Earth, tiny zircon crystals from Australia, are about 4.4 billion years old.'),
      },
    ],
    labPrompt: at('Tap each rock to find out how it was made!', 'Discover how each rock formed.'),
    lab: {
      title: 'Rock Collection',
      items: [
        { id: 'granite', emoji: '🪨', name: 'Granite', fact: at('A speckled fire rock that cooled slowly underground.', 'Igneous: cooled slowly underground, so it has big crystals.') },
        { id: 'obsidian', emoji: '⚫', name: 'Obsidian', fact: at('Shiny black glass from lava that cooled super fast!', 'Igneous: lava cooled so fast it became natural glass.') },
        { id: 'pumice', emoji: '🧽', name: 'Pumice', fact: at('So full of bubbles it can float!', 'Igneous: frothy lava full of gas holes; it can float.') },
        { id: 'sandstone', emoji: '🏜️', name: 'Sandstone', fact: at('Made of sand pressed into layers.', 'Sedimentary: sand grains cemented together.') },
        { id: 'limestone', emoji: '🐚', name: 'Limestone', fact: at('Made from old shells! Look for fossils.', 'Sedimentary: often built from shells and skeletons of sea life.') },
        { id: 'marble', emoji: '🏛️', name: 'Marble', fact: at('Limestone that got squeezed and heated!', 'Metamorphic: limestone changed by heat and pressure.') },
      ],
    },
    facts: [
      {
        key: 'igneous',
        emoji: '🔥',
        title: 'Igneous Rock',
        summary: at('Igneous rock is made from cooled lava or magma.', 'Igneous rock forms when magma or lava cools; pumice is so bubbly it can float.'),
        prompt: at('What makes igneous rock?', 'How does igneous rock form?'),
        little: ['Cooled lava', 'Pressed sand', 'Frozen water'],
        big: ['Molten rock cools and hardens', 'Sand layers get pressed together', 'Heat changes rock without melting it', 'Shells dissolve in water'],
        hint: at('"Igneous" comes from the word for fire.', 'It starts as magma or lava.'),
        explanation: at('Yes! Lava cools into igneous rock.', 'Right! Igneous rock is cooled molten rock.'),
      },
      {
        key: 'sedimentary',
        emoji: '🐚',
        title: 'Sedimentary Rock',
        summary: at('Layer rocks form from sand, mud, and shells, and hold fossils.', 'Sedimentary rock forms from pressed layers of sediment; most fossils are found in it.'),
        prompt: at('Which kind of rock usually holds fossils?', 'Where are most fossils found?'),
        little: ['Layer rock', 'Lava rock', 'Glass rock'],
        big: ['In sedimentary rock', 'In igneous rock', 'In obsidian', 'Inside the Earth’s core'],
        hint: at('Animals got buried in mud layers.', 'The rock forms from mud and sand that buried them.'),
        explanation: at('Yes! Layer rocks hold fossils.', 'Correct! Sedimentary rock forms from the mud and sand that bury remains.'),
      },
      {
        key: 'metamorphic',
        emoji: '🏛️',
        title: 'Metamorphic Rock',
        summary: at('Heat and squeezing change rocks, like limestone into marble.', 'Metamorphic rock forms when heat and pressure change rock without melting it (limestone to marble).'),
        prompt: at('What does limestone turn into when it is heated and squeezed?', 'How does metamorphic rock form?'),
        little: ['Marble', 'Lava', 'Sand'],
        big: ['Heat and pressure change it without melting', 'It cools quickly from lava', 'Wind blows it into dunes', 'It grows like a plant'],
        hint: at('It is a shiny rock used for statues.', '"Meta-morph" means "change form".'),
        explanation: at('Yes! It turns into marble.', 'Right! Heat and pressure transform it.'),
      },
      {
        key: 'cycle',
        emoji: '♻️',
        title: 'The Rock Cycle',
        summary: at('Rocks slowly change from one kind to another.', 'In the rock cycle, rocks slowly change between igneous, sedimentary, and metamorphic over millions of years.'),
        prompt: at('Can one kind of rock turn into another kind?', 'What is the rock cycle?'),
        little: ['Yes, very slowly', 'No, never', 'Only on Tuesdays'],
        big: ['Rocks slowly changing from one type to another', 'Rocks rolling down hills', 'Rocks being recycled in a factory', 'Rocks spinning around the Sun'],
        hint: at('Rocks recycle, just like bottles!', 'It is a slow loop that takes millions of years.'),
        explanation: at('Yes! Rocks slowly recycle into new kinds.', 'Correct! It is a slow, never-ending loop.'),
      },
    ],
  },

  /* 4. PLATES & EARTHQUAKES ------------------------------------------------- */
  {
    id: 'er-quakes',
    title: 'Moving Plates & Earthquakes',
    subtitle: at('Earth’s puzzle pieces move and shake!', 'Tectonic plates, earthquakes, the Ring of Fire, and staying safe'),
    emoji: '🧩',
    palette: 'orange',
    sticker: { title: 'Quake Expert', description: 'Learned how Earth’s plates shake and move!' },
    slides: [
      {
        title: at('A Giant Puzzle', 'Tectonic Plates'),
        narration: at(
          'Earth’s crust is broken into giant pieces like a puzzle. These pieces are called plates, and they move very slowly, about as fast as your fingernails grow!',
          'Earth’s crust and upper mantle are broken into huge slabs called tectonic plates. They drift a few centimeters each year, about as fast as fingernails grow, carried by slow currents in the mantle.'
        ),
        scienceWord: {
          term: 'Tectonic Plate',
          pronunciation: 'tek-TON-ik PLATE',
          meaning: at('A giant moving piece of Earth’s crust.', 'One of the huge slabs of crust and upper mantle that slowly move.'),
        },
      },
      {
        title: at('Shake, Rattle, and Roll', 'What Causes Earthquakes'),
        narration: at(
          'Sometimes two plates get stuck as they rub past each other. When they finally slip, the ground shakes. That is an earthquake!',
          'Plates grind past each other, but friction makes them stick. Stress builds up until the rock suddenly slips, sending out waves of energy that shake the ground. Scientists measure these waves with instruments called seismometers.'
        ),
        tryItNow: at(
          'Press your hands together hard and slide them. Feel them stick, then jump? That is how a quake starts!',
          'Press your palms together hard and try to slide them past each other. Feel the stick-then-slip? That jolt is how earthquakes start.'
        ),
      },
      {
        title: at('The Ring of Fire', 'The Pacific Ring of Fire'),
        narration: at(
          'Around the Pacific Ocean there is a giant loop where lots of earthquakes and volcanoes happen. It is called the Ring of Fire!',
          'The Ring of Fire is a horseshoe-shaped zone around the Pacific Ocean where plates meet. Most of the world’s earthquakes and a large share of its active volcanoes happen there.'
        ),
      },
      {
        title: at('Mountains and Safety', 'Mountain Building and Quake Safety'),
        narration: at(
          'When plates push together, they can crumple up into mountains! And if you ever feel an earthquake: Drop, Cover, and Hold On.',
          'When plates collide, the crust crumples upward. The Himalayas, including Everest, formed as India pushed into Asia, and they are still rising a few millimeters a year. If you feel a quake: Drop to your hands and knees, Cover your head under a sturdy table, and Hold On.'
        ),
        whoaFact: at('Mount Everest is still growing a tiny bit every year!', 'Millions of years ago, India was an island moving north toward Asia.'),
      },
    ],
    labPrompt: at('Tap each Earth-moving event to learn about it!', 'Discover each plate-tectonics clue.'),
    lab: {
      title: 'Plate Tectonics Lab',
      items: [
        { id: 'plates', emoji: '🧩', name: 'Plates', fact: at('Earth’s crust is like giant puzzle pieces.', 'Huge slabs of crust that move a few centimeters a year.') },
        { id: 'quake', emoji: '📳', name: 'Earthquake', fact: at('Stuck plates slip and the ground shakes!', 'Stored stress releases suddenly as the rock slips.') },
        { id: 'seismo', emoji: '📈', name: 'Seismometer', fact: at('A machine that feels and records shaking.', 'Records seismic waves so scientists can locate quakes.') },
        { id: 'ring', emoji: '⭕', name: 'Ring of Fire', fact: at('A loop of quakes and volcanoes around the Pacific.', 'Where most earthquakes happen, around the Pacific.') },
        { id: 'mountain', emoji: '🏔️', name: 'Mountains', fact: at('Pushing plates crumple up into mountains!', 'Colliding plates built the Himalayas, which still rise.') },
        { id: 'safety', emoji: '🛡️', name: 'Drop, Cover, Hold On', fact: at('Drop down, cover your head, and hold on!', 'The safest thing to do during an earthquake.') },
      ],
    },
    facts: [
      {
        key: 'plates',
        emoji: '🧩',
        title: 'Moving Plates',
        summary: at('Earth’s crust is in pieces that move slowly.', 'Tectonic plates move a few centimeters a year, about as fast as fingernails grow.'),
        prompt: at('How fast do Earth’s plates move?', 'About how fast do tectonic plates move?'),
        little: ['As slow as fingernails grow', 'As fast as a race car', 'They never move'],
        big: ['A few centimeters per year', 'A few kilometers per hour', 'One meter per day', 'They do not move'],
        hint: at('Very, very slowly!', 'Think about how fast your fingernails grow.'),
        explanation: at('Yes! As slow as fingernails grow.', 'Right! Just a few centimeters a year.'),
      },
      {
        key: 'quake',
        emoji: '📳',
        title: 'What Causes Earthquakes',
        summary: at('Earthquakes happen when stuck plates suddenly slip.', 'Stress builds where plates stick; a sudden slip releases waves that shake the ground.'),
        prompt: at('What causes an earthquake?', 'What causes most earthquakes?'),
        little: ['Stuck plates suddenly slip', 'Giants stomping', 'Thunder'],
        big: ['Rock suddenly slipping where plates are stuck', 'The Moon landing on Earth', 'Strong winds pushing on mountains', 'Rain soaking into the ground'],
        hint: at('Remember sliding your hands together.', 'Think stick, then slip.'),
        explanation: at('Yes! The plates slip and the ground shakes.', 'Correct! Built-up stress releases in a sudden slip.'),
      },
      {
        key: 'ring',
        emoji: '⭕',
        title: 'The Ring of Fire',
        summary: at('Lots of earthquakes and volcanoes happen around the Pacific.', 'The Ring of Fire around the Pacific has most of Earth’s earthquakes.'),
        prompt: at('What is the Ring of Fire?', 'What is the Ring of Fire?'),
        little: ['A loop of volcanoes and quakes', 'A circus hoop', 'A ring around the Sun'],
        big: ['A zone around the Pacific with many quakes and volcanoes', 'A ring of light around the Sun', 'A hot desert in Africa', 'A line of fires in forests'],
        hint: at('It goes around the biggest ocean.', 'It is where many plates meet around the Pacific.'),
        explanation: at('Yes! A big loop around the Pacific.', 'Right! Most earthquakes happen there.'),
      },
      {
        key: 'safety',
        emoji: '🛡️',
        title: 'Earthquake Safety',
        summary: at('In an earthquake: Drop, Cover, and Hold On.', 'During an earthquake: Drop, Cover (under a sturdy table), and Hold On.'),
        prompt: at('What should you do if you feel an earthquake?', 'What is the safest action during an earthquake?'),
        little: ['Drop, Cover, and Hold On', 'Run outside fast', 'Stand by a window'],
        big: ['Drop, Cover, and Hold On', 'Run outside right away', 'Stand in a doorway near glass', 'Take the elevator'],
        hint: at('Get down low and protect your head.', 'Three words: get low, take shelter, hang on.'),
        explanation: at('Yes! Drop, Cover, and Hold On.', 'Correct! It protects you from falling objects.'),
      },
    ],
  },
];

export const EARTH_SEGMENT: Segment = {
  id: SEG,
  order: 5,
  title: 'Rocks, Volcanoes & Earth',
  tagline: 'Peek beneath Earth’s crust to magma, crystals, and quakes!',
  emoji: '🌋',
  accentHex: '#EF4444',
  gradientClass: 'from-red-500 via-orange-500 to-amber-500',
  status: 'live',
  lessons: EARTH_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
