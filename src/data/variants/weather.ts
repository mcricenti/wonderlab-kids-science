import { ask, type VariantTable } from './types';

export const WEATHER_VARIANTS: VariantTable = {
  'wx-cycle-c-evap': [
    ask(
      'What dries up a puddle?', ['The Sun’s warmth', 'The Moon', 'A frog'], 'It shines down on it.',
      'Where does most of the water that rises into the air come from?', ['The oceans', 'Lakes', 'Puddles', 'Swimming pools'], 'They cover most of Earth.',
      ['Yes! The Sun turns water into a gas.', 'Right! About 90% comes from the oceans.']
    ),
    ask(
      'You hang up a wet towel. The next day it is dry. Where did the water go?', ['Into the air', 'Into the wall', 'Into the towel’s pocket'], 'The same place as a puddle’s water.',
      'What is water called when it is an invisible gas in the air?', ['Water vapor', 'Fog', 'Steam cloud', 'Dew'], 'It starts with “water”.',
      ['Yes! It went up into the air.', 'Right! Water vapor is water as a gas.']
    ),
  ],
  'wx-cycle-c-cond': [
    ask(
      'Your cold cup gets wet on the outside. Where did the drops come from?', ['The air', 'A hole in the cup', 'A sneaky cat'], 'Water gas got cold.',
      'What has to happen to water vapor before it can become a cloud?', ['It has to cool down', 'It has to heat up', 'It has to get salty', 'It has to touch the ground'], 'It is colder high in the sky.',
      ['Yes! Water in the air turned into drops.', 'Right! Cooling turns vapor back into droplets.']
    ),
    ask(
      'You breathe on a cold window. What do you see?', ['Fog made of tiny drops', 'Fire', 'Sparkles'], 'Your breath has water in it.',
      'Evaporation turns liquid into gas. What does condensation do?', ['Turns gas into liquid', 'Turns liquid into solid', 'Turns solid into gas', 'Turns gas into light'], 'It is the opposite.',
      ['Yes! Tiny drops, just like a cloud.', 'Right! It is evaporation in reverse.']
    ),
  ],
  'wx-cycle-c-precip': [
    ask(
      'It is freezing cold up in the clouds. What might fall?', ['Snow', 'Leaves', 'Warm rain'], 'You can build a person with it!',
      'After rain falls on a mountain, where does much of it go?', ['Down rivers to the sea', 'Back up the mountain', 'Straight to the Sun', 'Nowhere, it stays put'], 'Water runs downhill.',
      ['Yes! Snow falls when it is very cold.', 'Right! Streams and rivers carry it to the sea.']
    ),
    ask(
      'Rain, snow, and hail all fall from what?', ['Clouds', 'Trees', 'The Moon'], 'Look up!',
      'Hail is falling. Is that precipitation?', ['Yes, it is water falling from clouds', 'No, only rain counts', 'No, hail is a rock', 'Yes, because it is loud'], 'Rain isn’t the only kind.',
      ['Yes! They all come from clouds.', 'Right! Rain, snow, sleet, and hail all count.']
    ),
  ],
  'wx-cycle-c-reuse': [
    ask(
      'Rain falls, dries up, and makes a new cloud. Then what?', ['It rains again', 'It is all over', 'The cloud turns to stone'], 'Around and around!',
      'About how long does a drop of water stay in the air before it falls?', ['About 9 days', 'About 9 minutes', 'About 9 years', 'About 9,000 years'], 'It is a bit longer than a week.',
      ['Yes! The cycle never stops.', 'Right! Then down it comes as rain or snow.']
    ),
    ask(
      'What do we call water’s trip up to the sky and back down?', ['The water cycle', 'The water bicycle', 'The water slide'], 'It goes around, like a wheel.',
      'About how much of Earth’s water is in the salty oceans?', ['Almost all of it', 'About half of it', 'Very little of it', 'None of it'], 'It is about 96.5%.',
      ['Yes! It goes around and around.', 'Right! Fresh water is a tiny share.']
    ),
  ],
  'wx-clouds-c-dust': [
    ask(
      'Tiny dust and tiny water drops make what in the sky?', ['A cloud', 'A kite', 'A star'], 'It is white and fluffy.',
      'You could look inside a brand-new cloud droplet. What might you find in the middle?', ['A speck of dust, smoke, or salt', 'A tiny bubble of oil', 'A seed', 'A spark'], 'The vapor needed something to grab.',
      ['Yes! They make a cloud.', 'Right! Vapor condenses on a tiny speck.']
    ),
    ask(
      'What do you call a cloud that touches the ground?', ['Fog', 'A puddle', 'A blanket'], 'It is hard to see when you walk in it.',
      'Why might sea air be good at making clouds?', ['It has lots of water vapor and salt specks', 'It has fish in it', 'It is blue', 'It has no water in it'], 'A cloud needs two things.',
      ['Yes! Fog is a cloud on the ground.', 'Right! Clouds need vapor and tiny specks.']
    ),
  ],
  'wx-clouds-c-grow': [
    ask(
      'Two tiny drops bump into each other. What do they make?', ['One bigger drop', 'A spark', 'Two bugs'], 'They stick together.',
      'What happens when a cloud droplet gets big and heavy?', ['It falls', 'It floats higher', 'It turns into dust', 'It pops like a balloon'], 'Rising air can’t hold it up anymore.',
      ['Yes! That is how raindrops grow.', 'Right! When it is too heavy to stay up, it falls.']
    ),
    ask(
      'Why do clouds float?', ['Their drops are super tiny', 'They have wings', 'They are full of balloons'], 'Tiny things fall very slowly.',
      'Some raindrops start as something frozen. What is it?', ['Ice crystals that melt on the way down', 'Frozen fish', 'Icicles from rooftops', 'Chips of the Moon'], 'It is cold high in the clouds.',
      ['Yes! Tiny drops float on rising air.', 'Right! Ice crystals can grow, fall, and melt into rain.']
    ),
  ],
  'wx-clouds-c-shape': [
    ask(
      'Do real raindrops have pointy tops?', ['No', 'Yes', 'Only on Fridays'], 'People draw them wrong!',
      'What flattens the bottom of a big raindrop?', ['Air pushing up as it falls', 'Hitting a cloud', 'The Sun’s heat', 'Gravity from the Moon'], 'Stick your hand out of a moving car’s window. What do you feel?',
      ['Yes, you’re right! They are round or shaped like a bun.', 'Right! Air pushes on the bottom as the drop falls.']
    ),
    ask(
      'What shape is a very small raindrop?', ['A little ball', 'A square', 'A heart'], 'Like a bead.',
      'What happens to a raindrop that gets too big?', ['It breaks into smaller drops', 'It turns into hail', 'It floats back up', 'It becomes a perfect cube'], 'It can’t hold itself together.',
      ['Yes! Round like a ball.', 'Right! Air pushes it apart.']
    ),
  ],
  'wx-clouds-c-six': [
    ask(
      'What is a snowflake made of?', ['Ice', 'Paper', 'Sugar'], 'It melts on your hand.',
      'How many sides does a simple snow crystal have?', ['6', '4', '8', '5'], 'It is the same as a honeycomb cell.',
      ['Yes! A tiny ice crystal.', 'Right! Ice builds in a six-sided pattern.']
    ),
    ask(
      'You cut a paper snowflake to look real. How many arms should it have?', ['6', '4', '1'], 'Count: 1, 2, 3, 4, 5...',
      'Snowflakes aren’t frozen raindrops. How do they form?', ['Water vapor turns straight into ice', 'Rain freezes on the ground', 'Hail melts and refreezes', 'Clouds are cut by the wind'], 'They skip the liquid step.',
      ['Yes! Real ones have six.', 'Right! Vapor freezes onto a speck of dust and grows into a crystal.']
    ),
  ],
  'wx-storms-c-spark': [
    ask(
      'What is lightning?', ['A giant spark', 'A flashlight', 'A falling star'], 'It is electric!',
      'Lightning is a giant spark of what?', ['Electricity', 'Fire', 'Sunlight', 'Magnetism'], 'Think of a doorknob zap.',
      ['Yes! A giant electric spark.', 'Right! Charge builds up in the cloud until it jumps.']
    ),
    ask(
      'Is it cold or hot way up inside a storm cloud?', ['Cold, with ice', 'Hot, like an oven', 'Just like your room'], 'Bits of ice are bumping around.',
      'What do bumping bits of ice do inside a storm cloud?', ['Move electric charge around', 'Melt the cloud', 'Make rainbows', 'Block the wind'], 'One part becomes positive and another becomes negative.',
      ['Yes! It is freezing up there, with lots of ice.', 'Right! The separated charge ends in a flash.']
    ),
  ],
  'wx-storms-c-count': [
    ask(
      'You count a long, long time from the flash to the boom. Is the storm close or far?', ['Far away', 'Very close', 'In your house'], 'The sound had a long trip.',
      'Why do you see lightning before you hear thunder?', ['Light travels much faster than sound', 'Thunder happens later', 'Your eyes are faster than your ears', 'Clouds slow the light down'], 'They start at the same moment.',
      ['Yes! A long count means it is far.', 'Right! Light gets to you almost at once.']
    ),
    ask(
      'Flash, then BOOM right away! Is the lightning close?', ['Yes, very close', 'No, it is far away', 'There is no lightning'], 'The sound didn’t have far to go.',
      'You count 15 seconds from flash to thunder. About how many miles away is the lightning?', ['3 miles', '15 miles', '5 miles', '1 mile'], 'Divide by 5.',
      ['Yes! Stay inside.', 'Right! 15 divided by 5 is 3.']
    ),
  ],
  'wx-storms-c-safety': [
    ask(
      'Is it safe to stand under a tree in a thunderstorm?', ['No', 'Yes', 'Only a big tree'], 'Lightning often hits tall things.',
      'You are swimming and hear thunder. What should you do?', ['Get out and go inside', 'Dive deeper', 'Float on your back', 'Wait for rain'], 'Stay out of water in a storm.',
      ['Yes, you’re right: go inside instead.', 'Right! Water is a dangerous place in a storm.']
    ),
    ask(
      'Which is safer in a thunderstorm: a house or a tent?', ['A house', 'A tent', 'Both are the same'], 'You want strong walls and a roof.',
      'There is no building nearby, but you hear thunder. Which is the safest choice?', ['A car with a hard roof', 'Under a lone tree', 'An open field', 'A picnic shelter'], 'You want metal all around you, with the windows up.',
      ['Yes! Go into a real building.', 'Right! A hard-topped car with the windows closed is a good shelter.']
    ),
  ],
  'wx-storms-c-rainbow': [
    ask(
      'What two things do you need for a rainbow?', ['Sun and rain', 'Snow and wind', 'Stars and Moon'], 'One shines, and one falls.',
      'What does each raindrop do to sunlight to help make a rainbow?', ['Bends it and bounces it', 'Freezes it', 'Colors it with paint', 'Blocks it'], 'In, off the back, and out again.',
      ['Yes! Sunshine and raindrops.', 'Right! That spreads the colors out.']
    ),
    ask(
      'What shape is a whole rainbow, if you could see it all?', ['A circle', 'A square', 'A triangle'], 'The ground hides the bottom.',
      'Who might see a rainbow as a full circle?', ['Someone in an airplane', 'Someone in a cave', 'Someone underwater', 'Someone at night'], 'The ground can’t be in the way.',
      ['Yes! A big, round circle.', 'Right! From up high, the horizon doesn’t cut it off.']
    ),
  ],
  'wx-seasons-c-wind': [
    ask(
      'What is wind made of?', ['Moving air', 'Moving water', 'Moving trees'], 'You can feel it, but you can’t see it.',
      'On a sunny day at the beach, the wind blows in from the sea. Why?', ['Air over the warm land rises, and sea air moves in', 'Waves push the air', 'Fish flap their tails', 'The sea is hotter than the land'], 'Land heats up faster than water.',
      ['Yes! Wind is air on the move.', 'Right! Cooler sea air takes the place of the rising warm air.']
    ),
    ask(
      'Why does a hot-air balloon go up?', ['Warm air rises', 'It has a rocket', 'Birds lift it'], 'There is a flame under it.',
      'What warms the ground and starts the wind?', ['The Sun', 'The Moon', 'Volcanoes', 'City lights'], 'It is the energy behind most weather.',
      ['Yes! Warm air goes up.', 'Right! The Sun heats some places more than others.']
    ),
  ],
  'wx-seasons-c-tilt': [
    ask(
      'Your part of Earth leans away from the Sun. What season is it?', ['Winter', 'Summer', 'Pancake time'], 'Brrr!',
      'Your half of Earth is leaning toward the Sun. What happens to your days?', ['They get longer', 'They get shorter', 'They stay the same', 'They stop'], 'Think about bedtime in summer.',
      ['Yes! Leaning away means winter.', 'Right! Summer has longer days and more direct sunlight.']
    ),
    ask(
      'Does Earth stand straight up or lean over?', ['It leans over', 'It stands straight up', 'It lies flat'], 'Like a tipped top!',
      'If Earth had no tilt, what would happen to the seasons?', ['There would be almost none', 'They’d be much stronger', 'They’d go backward', 'It would always be snowy'], 'The tilt is what makes them.',
      ['Yes! Earth leans a little to one side.', 'Right! Without the tilt, each place would get about the same sunlight all year.']
    ),
  ],
  'wx-seasons-c-opposite': [
    ask(
      'What might a kid in Australia do in December?', ['Go to the beach', 'Build a snowman', 'Rake fall leaves'], 'It is summer there!',
      'It is December. Which half of Earth is leaning toward the Sun?', ['The southern half', 'The northern half', 'Both halves', 'Neither half'], 'It is winter in Texas.',
      ['Yes! December is hot in Australia.', 'Right! So it is summer in the south.']
    ),
    ask(
      'It is summer here. What season is it on the other half of Earth, way down south?', ['Winter', 'Summer', 'No season'], 'Flip it!',
      'A penguin near the South Pole sees sunlight all day long. Which month could it be?', ['December', 'June', 'July', 'August'], 'When is it summer in the south?',
      ['Yes! It is the opposite.', 'Right! December is the middle of the southern summer.']
    ),
  ],
  'wx-seasons-c-distance': [
    ask(
      'When is Earth a little closer to the Sun: in our winter or our summer?', ['In our winter', 'In our summer', 'Never'], 'It is a surprise!',
      'How do we know that distance doesn’t cause the seasons?', ['Earth is closest to the Sun in northern winter', 'Earth never moves', 'The Sun moves away in summer', 'The Moon blocks the heat'], 'Think about January.',
      ['Yes! So it isn’t closeness that makes summer.', 'Right! And the two halves of Earth have opposite seasons at the same time.']
    ),
    ask(
      'What makes summer warm?', ['Our part of Earth leans toward the Sun', 'The Sun turns up its heat', 'We move next to the Sun'], 'Lean in!',
      'A friend says, “It’s summer because Earth is closer to the Sun.” What is the real reason?', ['Earth’s tilt', 'The Sun gets hotter', 'The Moon is closer', 'There is less wind'], 'It is about leaning.',
      ['Yes! It’s all about the lean.', 'Right! The tilt gives us more direct sunlight and longer days.']
    ),
  ],
};
