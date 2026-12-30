import { ask, type VariantTable } from './types';

export const MATTER_VARIANTS: VariantTable = {
  'mk-states-c-solid': [
    ask(
      'Is a wooden block a solid, a liquid, or a gas?', ['A solid', 'A liquid', 'A gas'], 'It is hard and keeps its shape.',
      'You put a marble in a square box. What shape is the marble now?', ['Still round', 'Square', 'Flat', 'No shape'], 'Does a solid change shape to fit its box?',
      ['Yes! A block is a solid.', 'Right! A solid keeps its own shape.']
    ),
    ask(
      'You put a rock in a cup. Does the rock change shape?', ['No', 'Yes', 'It turns to juice'], 'It is a solid.',
      'What do the particles in a solid do?', ['Wiggle in place', 'Slide past each other', 'Zoom all over', 'Stay perfectly still'], 'They are held tightly, but not frozen still.',
      ['Yes, you’re right: it stays the same. Solids keep their shape.', 'Right! Even in a rock, the particles wiggle.']
    ),
  ],
  'mk-states-c-liquid': [
    ask(
      'Which one can you pour: milk or a brick?', ['Milk', 'A brick', 'A spoon'], 'Splash!',
      'You pour juice from a tall glass into a wide bowl. What stays the same?', ['The amount of juice', 'The shape of the juice', 'The height of the juice', 'Nothing'], 'Only its shape changed.',
      ['Yes! Milk is a liquid, so it flows.', 'Right! The shape changes, but the amount doesn’t.']
    ),
    ask(
      'Is honey a solid or a liquid?', ['A liquid', 'A solid', 'A gas'], 'It flows, just very slowly.',
      'Which state of matter takes the shape of its container but doesn’t spread out to fill it?', ['Liquid', 'Solid', 'Gas', 'Ice'], 'Think of half a glass of water.',
      ['Yes! Slow and sticky, but it flows.', 'Right! A liquid flows, but it keeps the same amount of space.']
    ),
  ],
  'mk-states-c-gas': [
    ask(
      'Can you see the air around you?', ['No, but it is there', 'Yes, it is blue', 'There is no air'], 'Take a deep breath!',
      'How far apart are the particles in a gas, compared with a liquid?', ['Much farther apart', 'Much closer together', 'Exactly the same', 'They are stuck together'], 'That is why you can walk through air.',
      ['Yes! Air is a gas you can’t see.', 'Right! Gas particles are far apart and zoom around.']
    ),
    ask(
      'Someone bakes cookies. How does the smell get to your room?', ['It floats through the air', 'It walks', 'It comes in the mail'], 'Gases spread out!',
      'You can smell dinner from another room. What are the gas particles doing?', ['Spreading out through the air', 'Sinking into the floor', 'Turning solid', 'Staying in the pot'], 'A gas fills all the space it can.',
      ['Yes! The smell spreads through the air.', 'Right! Gas particles zoom around and spread out.']
    ),
  ],
  'mk-states-c-wiggle': [
    ask(
      'What is everything made of?', ['Tiny bits', 'Tiny cats', 'Tiny cars'], 'They are too small to see.',
      'Are the particles in an ice cube moving?', ['Yes, they wiggle in place', 'No, they are frozen still', 'Only when you look', 'Only when it melts'], 'Particles never stop completely.',
      ['Yes! Super tiny bits called particles.', 'Right! Even in ice, particles vibrate.']
    ),
    ask(
      'Where do the tiny bits wiggle faster: in hot cocoa or in ice water?', ['In hot cocoa', 'In ice water', 'They don’t wiggle'], 'Warm means wiggly!',
      'You put water in the freezer. What happens to its particles?', ['They slow down', 'They speed up', 'They disappear', 'They get bigger'], 'Cold is the opposite of hot.',
      ['Yes! Hot things wiggle faster.', 'Right! Cooling slows particles down.']
    ),
  ],
  'mk-melt-c-freeze': [
    ask(
      'An ice cube gets warm. What does it turn into?', ['Water', 'Sand', 'Milk'], 'Drip, drip.',
      'At what temperature does ice melt?', ['0°C (32°F)', '32°C (90°F)', '100°C (212°F)', '−20°C (−4°F)'], 'It is the same as the freezing point.',
      ['Yes! Ice melts into water.', 'Right! Freezing and melting happen at the same temperature.']
    ),
    ask(
      'Can you freeze water, melt it, and freeze it again?', ['Yes, again and again', 'No, only once', 'No, never'], 'It is still water!',
      'Water freezes into ice. Is it a new substance?', ['No, it is still water', 'Yes, it is a new substance', 'Yes, it is glass', 'No, it is air'], 'Let it melt and see what you get.',
      ['Yes! Around and around you go.', 'Right! Ice is just solid water.']
    ),
  ],
  'mk-melt-c-float': [
    ask(
      'When water freezes, does it get bigger or smaller?', ['Bigger', 'Smaller', 'It stays the same'], 'It is a strange trick!',
      'About how much more space does water take up when it freezes?', ['About 9% more', 'About 90% more', 'Twice as much', 'None, it shrinks'], 'It is a bit less than a tenth.',
      ['Yes! Water grows when it freezes.', 'Right! That is why ice is less dense than water.']
    ),
    ask(
      'You see an iceberg. Where is most of it?', ['Under the water', 'On top of the water', 'In the sky'], 'It is hiding!',
      'Why can fish live in a lake with ice on top?', ['Ice floats, so there is water below', 'Fish melt the ice', 'Ice sinks to the bottom', 'Fish sleep in the ice'], 'Lakes freeze from the top down.',
      ['Yes! Most of an iceberg hides underwater.', 'Right! Floating ice leaves liquid water underneath.']
    ),
  ],
  'mk-melt-c-bubbles': [
    ask(
      'Who should be near a pot of boiling water?', ['Only a grown-up', 'A baby', 'A puppy'], 'It is very, very hot.',
      'At what temperature does water boil at the beach?', ['100°C (212°F)', '50°C (122°F)', '0°C (32°F)', '500°C (932°F)'], 'It is a nice round number in Celsius.',
      ['Yes! Boiling water can burn you.', 'Right! At sea level, water boils at 100°C.']
    ),
    ask(
      'Water gets super hot and makes big bubbles. What is that called?', ['Boiling', 'Freezing', 'Sleeping'], 'Bubble, bubble!',
      'A pot boils for a long time and the water gets lower. Where did the water go?', ['It turned into gas and went into the air', 'It soaked into the pot', 'It burned up', 'It froze'], 'Remember what is in the bubbles.',
      ['Yes! Boiling makes bubbles.', 'Right! It left as water vapor.']
    ),
  ],
  'mk-melt-c-mountain': [
    ask(
      'Does water boil hotter at the beach or on top of a mountain?', ['At the beach', 'On top of a mountain', 'The same'], 'Up high it boils sooner.',
      'About what temperature does water boil at on top of Mount Everest?', ['About 70°C (158°F)', 'About 100°C (212°F)', 'About 130°C (266°F)', 'About 10°C (50°F)'], 'It is lower than at the beach.',
      ['Yes! It gets hotter at the beach before it boils.', 'Right! It boils at only about 70°C up there.']
    ),
    ask(
      'You camp on a high mountain and boil an egg. Do you wait longer or shorter?', ['Longer', 'Shorter', 'Eggs can’t cook there'], 'The boiling water isn’t as hot.',
      'Why does pasta take longer to cook in the mountains?', ['The water boils at a cooler temperature', 'Mountain pasta is thicker', 'Fire doesn’t work there', 'The water never boils'], 'Less heat reaches the food.',
      ['Yes! You need a little more time.', 'Right! Cooler boiling water cooks more slowly.']
    ),
  ],
  'mk-mix-c-mixture': [
    ask(
      'Which one is a mixture: a bowl of mixed fruit or one plain apple?', ['A bowl of mixed fruit', 'One plain apple', 'Neither one'], 'It has different things in it.',
      'You mix sand and iron bits. How could you separate them?', ['Use a magnet', 'Freeze them', 'Sing to them', 'You can’t'], 'Only one of them sticks to it.',
      ['Yes! Lots of fruits mixed together.', 'Right! The magnet pulls out the iron and leaves the sand.']
    ),
    ask(
      'You mix red blocks and blue blocks. Did they turn into purple blocks?', ['No, they are still red and blue', 'Yes, all purple', 'They disappeared'], 'Mixing doesn’t change them.',
      'Is a salad a mixture? How do you know?', ['Yes, you can still pick out each part', 'No, it is one new food', 'No, it isn’t a liquid', 'Yes, because it is green'], 'Think about the tomatoes.',
      ['Yes, you’re right! You can sort them out again.', 'Right! The parts are together, but unchanged.']
    ),
  ],
  'mk-mix-c-dissolve': [
    ask(
      'You stir and stir, and the sugar disappears into the water. What did it do?', ['It dissolved', 'It ran away', 'It burned'], 'It is hiding in tiny bits.',
      'What makes sugar dissolve faster?', ['Stirring and warm water', 'Ice and no stirring', 'A bigger cup', 'Turning off the light'], 'Get those particles moving!',
      ['Yes! It broke into bits too tiny to see.', 'Right! Heat and stirring both speed it up.']
    ),
    ask(
      'Does sand dissolve in water like sugar does?', ['No, it sinks', 'Yes, it is gone', 'It floats away'], 'Think of the bottom of a puddle at the beach.',
      'What do we call an even mixture, like sugar dissolved in water?', ['A solution', 'A reaction', 'A solid', 'A crystal'], 'It is also a word for the answer to a problem!',
      ['Yes, you’re right: sand stays sand.', 'Right! In a solution, every sip is the same.']
    ),
  ],
  'mk-mix-c-salt': [
    ask(
      'You leave a dish of salty water in the sun. Where does the water go?', ['Into the air', 'Into the salt', 'Down the drain'], 'The Sun dries it up.',
      'Salt water evaporates from a dish. What goes into the air?', ['Only the water', 'Only the salt', 'Both the water and the salt', 'Neither one'], 'Look at what is left in the dish.',
      ['Yes! The water floats off, and the salt stays.', 'Right! The salt gets left behind.']
    ),
    ask(
      'How do people get salt from the sea?', ['Let the water dry up', 'Ask a fish', 'Dig up the beach'], 'The Sun helps!',
      'What would you see at the bottom of a cup after salt water dries up?', ['Salt crystals', 'Sugar cubes', 'Nothing at all', 'Fresh water'], 'They look like tiny cubes.',
      ['Yes! The water goes, and the salt stays.', 'Right! Dissolved salt comes back as crystals.']
    ),
  ],
  'mk-mix-c-oil': [
    ask(
      'You shake up oil and water. What happens if you wait?', ['They split apart again', 'They turn to ice', 'They stay mixed forever'], 'They don’t like to mix.',
      'Why does oil float on water?', ['It is less dense', 'It is more dense', 'It is hotter', 'It is a gas'], 'It is lighter for its size.',
      ['Yes! The oil floats back up.', 'Right! Less dense things float on denser ones.']
    ),
    ask(
      'Your hands are greasy. What helps the water wash them?', ['Soap', 'Sand', 'Paper'], 'Bubbles!',
      'What is special about soap?', ['One end holds water and the other holds oil', 'Both ends hold only water', 'It eats oil', 'It turns water into oil'], 'It is a go-between.',
      ['Yes! Soap helps water grab the grease.', 'Right! That lets water carry oil away.']
    ),
  ],
  'mk-fizz-c-fizz': [
    ask(
      'You pour vinegar on baking soda. What do you see?', ['Lots of bubbles', 'Ice', 'A rainbow'], 'Fizz!',
      'What fills the bubbles in a baking soda volcano?', ['Carbon dioxide gas', 'Vinegar', 'Smoke', 'Hot lava'], 'It is a new gas made by the reaction.',
      ['Yes! Fizzy bubbles.', 'Right! Carbon dioxide is made when they react.']
    ),
    ask(
      'Where is a good place to make a fizzy volcano?', ['In the sink, with a grown-up', 'On the couch', 'In your bed'], 'It gets messy!',
      'All the vinegar has been used up. You add more baking soda. What happens?', ['No more fizz', 'Twice as much fizz', 'It turns to ice', 'It starts to glow'], 'A reaction needs both of them.',
      ['Yes! The sink is easy to clean.', 'Right! With no vinegar left, nothing reacts.']
    ),
  ],
  'mk-fizz-c-newstuff': [
    ask(
      'Ice melts into water. Is that something brand new?', ['No, it is still water', 'Yes, it is juice', 'Yes, it is glass'], 'You can freeze it back.',
      'Is melting ice a chemical reaction?', ['No, it is still water', 'Yes, it makes new stuff', 'Yes, it makes gas', 'Yes, it changes color'], 'Did a new substance form?',
      ['Yes, you’re right: it’s just water!', 'Right! Nothing new was made.']
    ),
    ask(
      'You bake cake batter. Can you turn the cake back into batter?', ['No, it changed for good', 'Yes, just stir it', 'Yes, put it in the fridge'], 'It is something new now!',
      'What might tell you a chemical reaction is happening?', ['Bubbles, a new color, or heat', 'It gets poured into a new cup', 'It is cut in half', 'It is put on a shelf'], 'Look for signs of something new.',
      ['Yes, you’re right! Cake is a new thing.', 'Right! Those are clues that something new formed.']
    ),
  ],
  'mk-fizz-c-acid': [
    ask(
      'Lemons taste sour. What is in them that makes them sour?', ['Acid', 'Sugar', 'Salt'], 'It starts with A.',
      'Lemon juice and vinegar are both what?', ['Acids', 'Bases', 'Metals', 'Gases'], 'They both taste sour.',
      ['Yes! Acid makes things sour.', 'Right! Sour foods have acids in them.']
    ),
    ask(
      'You put baking soda in purple cabbage juice. What color does it turn?', ['Blue', 'Pink', 'White'], 'It is the color of the sky.',
      'What does an indicator, like cabbage juice, do?', ['Changes color to show acids and bases', 'Makes things taste sour', 'Turns water to ice', 'Makes bubbles in soda'], 'It indicates, or shows, something.',
      ['Yes! Baking soda turns it blue.', 'Right! Pink or red means acid. Blue or green means base.']
    ),
  ],
  'mk-fizz-c-safe': [
    ask(
      'Who should you ask before you do a kitchen experiment?', ['A grown-up', 'A goldfish', 'Nobody'], 'Real scientists stay safe.',
      'What can happen if someone mixes bleach and vinegar?', ['It makes poisonous gas', 'It makes a pretty rainbow', 'It makes better cleaner', 'Nothing at all'], 'It is why you never mix cleaners.',
      ['Yes! Always ask a grown-up first.', 'Right! It makes chlorine gas, which is poisonous.']
    ),
    ask(
      'You see bottles under the sink. What should you do?', ['Leave them alone', 'Mix them', 'Smell them'], 'Those are for grown-ups.',
      'Why shouldn’t you fizz baking soda and vinegar in a closed bottle?', ['The gas can build up and burst it', 'It won’t taste good', 'The bottle will freeze', 'It will turn into soap'], 'Where can the gas go?',
      ['Yes! Hands off cleaning stuff.', 'Right! Trapped gas pushes harder and harder.']
    ),
  ],
};
