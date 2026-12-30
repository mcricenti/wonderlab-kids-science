import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'weather-water-sky';

export const WEATHER_LESSONS: LessonSpec[] = [
  /* 1. WATER CYCLE ----------------------------------------------------------- */
  {
    id: 'wx-cycle',
    title: 'The Endless Water Cycle',
    subtitle: at('Follow a drop up, up, and down again!', 'Evaporation, condensation, rain, and a trip that never ends'),
    emoji: '💧',
    palette: 'blue',
    sticker: { title: 'Drop Traveler', description: 'Rode the water cycle all the way around!' },
    slides: [
      {
        title: at('Up Goes the Water', 'Evaporation'),
        narration: at(
          'The Sun warms a puddle. The water turns into a gas and floats up into the air. Bye-bye, puddle!',
          'The Sun’s heat turns liquid water into an invisible gas called water vapor. That is evaporation. Most of the water that rises into the air comes from the oceans, about 90% of it.'
        ),
        scienceWord: {
          term: 'Evaporation',
          pronunciation: 'ih-vap-uh-RAY-shun',
          meaning: at('When water turns into a gas and goes into the air.', 'When a liquid turns into a gas.'),
        },
        tryItNow: at(
          'Paint a picture on the sidewalk with water on a sunny day. Watch it disappear!',
          'Draw chalk around a puddle on a sunny day. Check every half hour and draw a new line. How fast does it shrink?'
        ),
      },
      {
        title: at('Making a Cloud', 'Condensation'),
        narration: at(
          'High in the sky it is cold. The water gas turns back into tiny drops. Lots of tiny drops make a cloud!',
          'High up, the air is colder. Water vapor cools and turns back into tiny droplets. That is condensation. You see it on the outside of a cold glass, too!'
        ),
        scienceWord: {
          term: 'Condensation',
          pronunciation: 'kon-den-SAY-shun',
          meaning: at('When water gas cools into tiny drops.', 'When a gas cools and turns into a liquid.'),
        },
      },
      {
        title: at('Down Comes the Rain', 'Precipitation'),
        narration: at(
          'When the drops get big and heavy, they fall. Rain! If it is very cold, snow falls instead.',
          'When droplets or ice crystals get heavy enough, they fall as rain, snow, sleet, or hail. Scientists call it all precipitation. Then rivers and streams carry much of the water back to the sea.'
        ),
        scienceWord: {
          term: 'Precipitation',
          pronunciation: 'prih-sip-ih-TAY-shun',
          meaning: at('Rain, snow, or hail falling from the sky.', 'Water that falls from clouds as rain, snow, sleet, or hail.'),
        },
      },
      {
        title: at('Around and Around Forever', 'The Same Old Water'),
        narration: at(
          'Then it starts all over again! Earth uses the same water again and again. A dinosaur may have drunk the water in your cup!',
          'Water keeps going around, so Earth reuses the same water over and over. A drop stays in the air about nine days before it falls. Some of the water in your glass may once have been sipped by a dinosaur!'
        ),
        whoaFact: at('Almost all of Earth’s water is salty ocean!', 'About 96.5% of all Earth’s water is in the salty oceans.'),
      },
    ],
    labPrompt: at('Tap each stop on the trip!', 'Discover each stop, then put a drop’s trip in order.'),
    lab: {
      title: 'A Drop’s Journey',
      items: [
        { id: 'evap', emoji: '☀️', name: 'Evaporation', fact: at('The Sun lifts water into the air.', 'Heat turns liquid water into vapor.') },
        { id: 'cond', emoji: '☁️', name: 'Condensation', fact: at('Tiny drops make a cloud.', 'Cooling vapor turns into droplets.') },
        { id: 'precip', emoji: '🌧️', name: 'Precipitation', fact: at('Rain or snow falls down.', 'Heavy drops or crystals fall.') },
        { id: 'again', emoji: '🔁', name: 'Around Again', fact: at('It never ends!', 'Earth keeps reusing the same water.') },
        { id: 'river', emoji: '🏞️', name: 'Rivers to the Sea', fact: at('Water runs downhill to the ocean.', 'Streams and rivers carry water back to the sea.') },
      ],
      sort: {
        prompt: at('Start with a puddle. What happens first?', 'Start in the ocean and order the drop’s trip.'),
        order: ['evap', 'cond', 'precip', 'river'],
        firstLabel: 'First',
        lastLabel: 'Last',
      },
    },
    facts: [
      {
        key: 'evap',
        emoji: '☀️',
        title: 'Evaporation',
        summary: at('The Sun turns water into a gas that floats up.', 'Evaporation is liquid water turning into water vapor, a gas.'),
        prompt: at('A puddle dries up on a sunny day. Where did the water go?', 'What do we call liquid water turning into a gas?'),
        little: ['Up into the air', 'Into your shoe', 'It is gone forever'],
        big: ['Evaporation', 'Condensation', 'Precipitation', 'Hibernation'],
        hint: at('The Sun warmed it.', 'It starts with E.'),
        explanation: at('Yes! It turned into a gas and went up.', 'Right! Evaporation sends water up into the air.'),
      },
      {
        key: 'cond',
        emoji: '☁️',
        title: 'Condensation',
        summary: at('Water gas cools into tiny drops and makes clouds.', 'Condensation is water vapor cooling and turning back into liquid drops.'),
        prompt: at('What are clouds made of?', 'What makes drops form on the outside of a cold glass?'),
        little: ['Lots of tiny water drops', 'Cotton', 'Smoke'],
        big: ['Condensation', 'Evaporation', 'A leak in the glass', 'Melting glass'],
        hint: at('They are too tiny to see one by one.', 'Water vapor in the air gets cold there.'),
        explanation: at('Yes! Tiny drops, all together.', 'Correct! Vapor in the air cools on the glass and turns to liquid.'),
      },
      {
        key: 'precip',
        emoji: '🌧️',
        title: 'Precipitation',
        summary: at('Rain and snow fall when drops get heavy.', 'Precipitation is water falling from clouds as rain, snow, sleet, or hail.'),
        prompt: at('What happens when cloud drops get big and heavy?', 'What one word means rain, snow, sleet, and hail?'),
        little: ['They fall as rain', 'They fly to the Moon', 'They turn into birds'],
        big: ['Precipitation', 'Evaporation', 'Condensation', 'Transportation'],
        hint: at('Get your umbrella!', 'It starts with P.'),
        explanation: at('Yes! Down comes the rain.', 'Right! It is all precipitation.'),
      },
      {
        key: 'reuse',
        emoji: '🔁',
        title: 'Same Old Water',
        summary: at('Earth uses the same water over and over.', 'The water cycle never ends, so Earth reuses the same water over and over.'),
        prompt: at('Could a dinosaur have drunk the water in your cup?', 'Why might your glass hold water that a dinosaur once drank?'),
        little: ['Yes, Earth uses water again and again', 'No, water is new every day', 'No, dinosaurs drank milk'],
        big: ['Earth keeps reusing the same water', 'Dinosaurs filled the pipes', 'Water is made from fossils', 'Old water is stored in the Sun'],
        hint: at('Around and around it goes.', 'It is a cycle!'),
        explanation: at('Yes! The same water goes around and around.', 'Correct! Water cycles through sea, sky, and land again and again.'),
      },
    ],
  },

  /* 2. CLOUDS & RAIN --------------------------------------------------------- */
  {
    id: 'wx-clouds',
    title: 'How Clouds & Rain Form',
    subtitle: at('Build a cloud and make it rain!', 'Dust, droplets, hamburger-shaped rain, and six-sided snow'),
    emoji: '☁️',
    palette: 'slate',
    sticker: { title: 'Cloud Crafter', description: 'Built a cloud and made it rain!' },
    slides: [
      {
        title: at('A Cloud Needs Dust', 'Droplets Grab On to Dust'),
        narration: at(
          'Tiny water drops need something to hold on to. They grab bits of dust in the air! That is how a cloud starts.',
          'When rising air cools enough, its water vapor starts to condense. Each tiny droplet forms on a speck of dust, smoke, or sea salt. Millions and millions of droplets make a cloud you can see.'
        ),
      },
      {
        title: at('Drops Bump and Grow', 'From Droplet to Raindrop'),
        narration: at(
          'Cloud drops are so tiny that they float. They bump and stick together. When one gets heavy, plop! It rains.',
          'Cloud droplets are so small that rising air holds them up. They bump together and join, or freeze into ice crystals that grow and melt on the way down. When they are too heavy to stay up, they fall.'
        ),
        tryItNow: at(
          'Drip water drops close together on a plate. Push them so they touch. They join into one big drop!',
          'Drip water onto wax paper and tilt it. Watch small drops join into big ones that roll faster, like raindrops growing.'
        ),
      },
      {
        title: at('Raindrops Aren’t Teardrops', 'The Hamburger Raindrop'),
        narration: at(
          'People draw raindrops with a pointy top. Real ones aren’t like that! Little ones are round, and bigger ones look like the top of a hamburger bun.',
          'Small raindrops are round like tiny balls. As bigger ones fall, air pushes up and flattens the bottom, so they look like a hamburger bun. The biggest ones break apart. None of them are shaped like teardrops!'
        ),
      },
      {
        title: at('Snowflakes Have Six Sides', 'The Six-Sided Rule'),
        narration: at(
          'If it is very cold, water vapor turns into ice crystals. Snowflakes! Each one has six sides or six arms.',
          'In a freezing cloud, water vapor turns straight into ice on a speck of dust. Water molecules lock together in a six-sided pattern, so snowflakes grow with six sides or six arms.'
        ),
        scienceWord: {
          term: 'Crystal',
          pronunciation: 'KRIS-tul',
          meaning: at('Something solid with a neat pattern, like a snowflake.', 'A solid whose tiny parts are locked in a repeating pattern.'),
        },
        whoaFact: at('It is very hard to find two snowflakes just alike!', 'Each flake falls through its own mix of cold and damp air, so no two big snowflakes are likely to match.'),
      },
    ],
    labPrompt: at('Tap each part of a cloud!', 'Discover each step, then order these from smallest to biggest.'),
    lab: {
      title: 'Inside a Cloud',
      items: [
        { id: 'dust', emoji: '🌫️', name: 'Speck of Dust', fact: at('Tiny drops hold on to it.', 'Vapor condenses on specks of dust, smoke, or salt.') },
        { id: 'droplet', emoji: '☁️', name: 'Cloud Droplet', fact: at('So tiny that it floats!', 'Too small to fall fast, so rising air holds it up.') },
        { id: 'raindrop', emoji: '💧', name: 'Raindrop', fact: at('Round, or like a hamburger bun!', 'Small ones are round. Bigger ones get flat bottoms.') },
        { id: 'flake', emoji: '❄️', name: 'Snowflake', fact: at('Always six sides or arms!', 'Ice molecules lock into a six-sided pattern.') },
        { id: 'fog', emoji: '🌁', name: 'Fog', fact: at('A cloud on the ground!', 'Fog is a cloud that forms near the ground.') },
      ],
      sort: {
        prompt: at('Go from the tiniest to the biggest!', 'Order these from smallest to biggest.'),
        order: ['dust', 'droplet', 'raindrop'],
        firstLabel: 'Smallest',
        lastLabel: 'Biggest',
      },
    },
    facts: [
      {
        key: 'dust',
        emoji: '🌫️',
        title: 'Clouds Need Dust',
        summary: at('Cloud drops form on tiny bits of dust.', 'Cloud droplets form when water vapor condenses on specks of dust, smoke, or sea salt.'),
        prompt: at('What do tiny cloud drops hold on to?', 'What does water vapor need to condense on to make a cloud droplet?'),
        little: ['Bits of dust', 'Airplanes', 'Balloons'],
        big: ['A speck, like dust or sea salt', 'A bird’s feather', 'Another cloud', 'A beam of light'],
        hint: at('You see it on a shelf.', 'It is a tiny solid bit floating in the air.'),
        explanation: at('Yes! Tiny bits of dust.', 'Right! Each droplet starts on a tiny speck.'),
      },
      {
        key: 'grow',
        emoji: '🌧️',
        title: 'Growing Raindrops',
        summary: at('Tiny drops join together until they are heavy enough to fall.', 'Cloud droplets join or grow until they are too heavy to stay up, and then they fall as rain.'),
        prompt: at('How do tiny cloud drops turn into rain?', 'Why don’t tiny cloud droplets fall like rain right away?'),
        little: ['They join and get heavy', 'They get thirsty', 'Birds push them'],
        big: ['They are so small that rising air holds them up', 'They are tied to the cloud', 'They have wings of ice', 'They weigh too much'],
        hint: at('Bump, stick, plop!', 'Think about how small they are.'),
        explanation: at('Yes! Big, heavy drops fall down.', 'Correct! They have to grow before they can fall as rain.'),
      },
      {
        key: 'shape',
        emoji: '🍔',
        title: 'Raindrop Shape',
        summary: at('Raindrops are round or shaped like a hamburger bun.', 'Small raindrops are round, and bigger ones are flat on the bottom like a hamburger bun.'),
        prompt: at('What does a big falling raindrop look like?', 'What shape is a small raindrop as it falls?'),
        little: ['The top of a hamburger bun', 'A pointy teardrop', 'A star'],
        big: ['Round like a ball', 'Pointed like a teardrop', 'Square like a box', 'Long like a needle'],
        hint: at('It is flat on the bottom. Yum!', 'It isn’t the shape people draw.'),
        explanation: at('Yes! Flat on the bottom and round on top.', 'Right! Small ones are round, and bigger ones flatten.'),
      },
      {
        key: 'six',
        emoji: '❄️',
        title: 'Six-Sided Snow',
        summary: at('Snowflakes have six sides or six arms.', 'Snowflakes have six sides or arms because water molecules freeze in a six-sided pattern.'),
        prompt: at('How many arms does a star-shaped snowflake have?', 'Why do snowflakes have six sides?'),
        little: ['6', '3', '10'],
        big: ['Water molecules lock into a six-sided pattern', 'They are cut by the wind', 'They spin six times', 'Six raindrops freeze together'],
        hint: at('Count one more than your fingers on one hand.', 'It is about how ice is built.'),
        explanation: at('Yes! Six arms.', 'Correct! Ice crystals grow in a six-sided pattern.'),
      },
    ],
  },

  /* 3. STORMS & RAINBOWS ----------------------------------------------------- */
  {
    id: 'wx-storms',
    title: 'Thunder, Lightning & Rainbows',
    subtitle: at('Flash! Boom! Then a rainbow!', 'Ice that makes sparks, counting to the storm, and finding rainbows'),
    emoji: '⛈️',
    palette: 'purple',
    sticker: { title: 'Storm Counter', description: 'Counted the seconds from flash to boom!' },
    slides: [
      {
        title: at('How Lightning Starts', 'Ice Makes the Spark'),
        narration: at(
          'In a storm cloud, bits of ice bump into each other. That builds up a giant zap. FLASH! Lightning!',
          'High in a storm cloud, tiny ice crystals bump into soft hail. The bumps move electric charge around, so part of the cloud becomes positive and part negative. When the difference is big enough, a giant spark jumps: lightning!'
        ),
      },
      {
        title: at('Count to the Boom', 'How Far Is the Storm?'),
        narration: at(
          'You see the flash first and hear the boom later. Light is faster than sound! If you count a long time, the storm is far away.',
          'Light reaches you almost at once, but sound takes about 5 seconds to travel a mile (3 seconds for a kilometer). Count the seconds from flash to thunder and divide by 5 to get the miles.'
        ),
        tryItNow: at(
          'From inside the house, count with a grown-up: one Mississippi, two Mississippi...',
          'From indoors, time three flashes in a row. Is the storm coming closer or moving away?'
        ),
      },
      {
        title: at('Thunder Means Go Inside', 'When Thunder Roars, Go Indoors'),
        narration: at(
          'If you hear thunder, go inside right away! Don’t stand under a tree. Wait 30 minutes after the last boom to go back out.',
          'If you can hear thunder, lightning is close enough to strike you. Get into a building or a car with a hard roof, and never shelter under a lone tree. Stay out of water. Wait 30 minutes after the last thunder.'
        ),
      },
      {
        title: at('Find the Rainbow', 'Turn Your Back to the Sun'),
        narration: at(
          'Sun behind you and rain in front of you? Look for a rainbow! Raindrops bend the sunlight into colors.',
          'Each raindrop bends sunlight, bounces it off the back of the drop, and bends it again on the way out, which spreads out the colors. So a rainbow is always on the opposite side of the sky from the Sun, with red on the outside.'
        ),
        whoaFact: at(
          'A rainbow is really a whole circle! The ground hides the bottom.',
          'A rainbow is actually a full circle. From the ground the horizon hides the lower part, but people in airplanes sometimes see the whole ring.'
        ),
      },
    ],
    labPrompt: at('Tap each stormy clue!', 'Discover each clue, then order these storms from closest to farthest.'),
    lab: {
      title: 'Storm Watch',
      items: [
        { id: 'ice', emoji: '🧊', name: 'Bumping Ice', fact: at('Ice bits bump and make a charge.', 'Ice crystals and soft hail trade charge when they collide.') },
        { id: 'five', emoji: '🖐️', name: '5 Second Boom', fact: at('That storm is close! Stay inside.', '5 seconds means about 1 mile away.') },
        { id: 'inside', emoji: '🏠', name: 'Safe Inside', fact: at('Hear thunder? Go in!', 'Wait 30 minutes after the last thunder.') },
        { id: 'rainbow', emoji: '🌈', name: 'Rainbow', fact: at('Look away from the Sun to find it.', 'It is always opposite the Sun.') },
        { id: 'fifteen', emoji: '⏱️', name: '15 Second Boom', fact: at('A bit farther away.', '15 seconds means about 3 miles away.') },
        { id: 'thirty', emoji: '🌩️', name: '30 Second Boom', fact: at('Farther, but still go inside!', '30 seconds means about 6 miles. Lightning can still reach you.') },
      ],
      sort: {
        prompt: at('Which storm is closest? Go from close to far!', 'Order the storms from closest to farthest.'),
        order: ['five', 'fifteen', 'thirty'],
        firstLabel: 'Closest',
        lastLabel: 'Farthest',
      },
    },
    facts: [
      {
        key: 'spark',
        emoji: '⚡',
        title: 'What Starts Lightning',
        summary: at('Bits of ice bumping in a storm cloud make lightning.', 'Colliding ice in a storm cloud separates electric charge, and lightning is the giant spark.'),
        prompt: at('What bumps together in a storm cloud to make lightning?', 'What builds up the electric charge inside a storm cloud?'),
        little: ['Bits of ice', 'Two birds', 'The Sun and Moon'],
        big: ['Ice crystals and soft hail colliding', 'Clouds rubbing on mountains', 'Sunlight heating the rain', 'Wind blowing on trees'],
        hint: at('It is very cold up there.', 'It is frozen, and it bumps.'),
        explanation: at('Yes! Bumping ice builds up a giant zap.', 'Right! Those bumps move charge around until a spark jumps.'),
      },
      {
        key: 'count',
        emoji: '⏱️',
        title: 'Flash Before Boom',
        summary: at('You see lightning before you hear thunder, because light is faster.', 'Sound takes about 5 seconds to go a mile, so count the seconds and divide by 5.'),
        prompt: at('What comes first: the flash or the boom?', 'You count 10 seconds from flash to thunder. About how many miles away is the lightning?'),
        little: ['The flash', 'The boom', 'A rainbow'],
        big: ['2 miles', '10 miles', '1 mile', '50 miles'],
        hint: at('Light is super fast!', 'Every 5 seconds is a mile.'),
        explanation: at('Yes! Light gets to you first.', 'Correct! 10 divided by 5 is 2.'),
      },
      {
        key: 'safety',
        emoji: '🏠',
        title: 'Thunder Safety',
        summary: at('When you hear thunder, go inside.', 'When thunder roars, go indoors, and wait 30 minutes after the last thunder.'),
        prompt: at('You are playing outside and hear thunder. What should you do?', 'How long should you wait after the last thunder before going back outside?'),
        little: ['Go inside', 'Stand under a tree', 'Go swimming'],
        big: ['30 minutes', '30 seconds', '3 minutes', '5 minutes'],
        hint: at('When thunder roars...', 'It is half of an hour.'),
        explanation: at('Yes! Inside is the safe place.', 'Right! Wait a full 30 minutes to be safe.'),
      },
      {
        key: 'rainbow',
        emoji: '🌈',
        title: 'Finding Rainbows',
        summary: at('Put the Sun behind you to find a rainbow.', 'A rainbow is always opposite the Sun: Sun behind you, rain in front.'),
        prompt: at('Where is the Sun when you see a rainbow?', 'You want to find a rainbow. Which way should you face?'),
        little: ['Behind you', 'In front of you', 'Under your feet'],
        big: ['Away from the Sun, toward the rain', 'Toward the Sun', 'Straight up', 'Always north'],
        hint: at('Turn your back to it.', 'The light has to bounce back to you.'),
        explanation: at('Yes! Sun behind you, rain in front.', 'Correct! Sunlight bounces back to you from the drops.'),
      },
    ],
  },

  /* 4. WIND & SEASONS -------------------------------------------------------- */
  {
    id: 'wx-seasons',
    title: 'Wind, Seasons & Earth’s Tilt',
    subtitle: at('Why wind blows and summer comes!', 'Moving air, a tilted planet, and upside-down seasons'),
    emoji: '🍁',
    palette: 'emerald',
    sticker: { title: 'Season Spinner', description: 'Tilted Earth and turned the seasons!' },
    slides: [
      {
        title: at('What Is Wind?', 'Wind Is Moving Air'),
        narration: at(
          'The Sun warms the ground, and the ground warms the air. Warm air floats up. Cool air slides in under it. Whoosh! That is wind.',
          'The Sun heats some places more than others. Warm air is lighter, so it rises, and cooler air flows in to take its place. That moving air is wind. At the beach on a sunny day, cool wind blows in from the sea.'
        ),
      },
      {
        title: at('Earth Leans Over', 'The Tilt That Makes Seasons'),
        narration: at(
          'Earth leans to one side as it goes around the Sun. When your part leans toward the Sun, it is summer! When it leans away, it is winter.',
          'Earth’s axis is tilted about 23.5 degrees, and it always leans the same way as Earth orbits. For part of the year your half leans toward the Sun, with longer days and more direct light. That is summer.'
        ),
        scienceWord: {
          term: 'Axis',
          pronunciation: 'AK-sis',
          meaning: at('The pretend line Earth spins around.', 'The imaginary line through the poles that Earth spins around.'),
        },
        tryItNow: at(
          'Tilt a ball toward a lamp. Which half gets more light?',
          'Shine a flashlight straight down on paper, then at a slant. Trace both spots. The slanted light is spread thinner, like winter sunlight.'
        ),
      },
      {
        title: at('Summer in December!', 'Opposite Seasons'),
        narration: at(
          'When it is winter here, it is summer in Australia! Kids there can go to the beach in December.',
          'When the northern half of Earth leans toward the Sun, the southern half leans away. So their seasons are opposite. In Australia, December is summer and July is winter.'
        ),
      },
      {
        title: at('Closer Doesn’t Mean Summer', 'It’s Not About Distance'),
        narration: at(
          'Guess what? Earth is a little closer to the Sun in January, when it is winter here! The tilt makes the seasons, not how close we are.',
          'Many people think summer comes when Earth is closest to the Sun. It’s not true! Earth is closest in early January, in the middle of the northern winter. The tilt makes the seasons.'
        ),
        whoaFact: at('Near the North Pole, summer has no night at all!', 'Near the poles, because of the tilt, the Sun stays up all day and night in the middle of summer.'),
      },
    ],
    labPrompt: at('Tap each wind and season clue!', 'Discover each clue, then put the northern seasons in order from January.'),
    lab: {
      title: 'Season Wheel',
      items: [
        { id: 'wind', emoji: '🌬️', name: 'Sea Breeze', fact: at('Cool air blows in from the sea.', 'Land warms faster than water, so its air rises and sea air moves in.') },
        { id: 'tilt', emoji: '🌍', name: 'Earth’s Tilt', fact: at('Earth leans to one side.', 'About 23.5 degrees, always leaning the same way.') },
        { id: 'aus', emoji: '🦘', name: 'Australia in December', fact: at('Hot summer time!', 'The southern half leans toward the Sun in December.') },
        { id: 'jan', emoji: '⛄', name: 'January Up North', fact: at('Winter, even though the Sun is closest!', 'Earth is closest to the Sun in early January.') },
        { id: 'spring', emoji: '🌷', name: 'April Up North', fact: at('Spring flowers!', 'Neither half leans toward the Sun much, so days are mild.') },
        { id: 'summer', emoji: '🏖️', name: 'July Up North', fact: at('Summer sun!', 'The northern half leans toward the Sun.') },
        { id: 'fall', emoji: '🍂', name: 'October Up North', fact: at('Falling leaves!', 'Days get shorter as the north begins to lean away.') },
      ],
      sort: {
        prompt: at('Start in January and go around the year!', 'Order the northern year, starting in January.'),
        order: ['jan', 'spring', 'summer', 'fall'],
        firstLabel: 'January',
        lastLabel: 'October',
      },
    },
    facts: [
      {
        key: 'wind',
        emoji: '🌬️',
        title: 'What Makes Wind',
        summary: at('Warm air goes up and cool air slides in. That is wind.', 'Wind is air moving in to replace warm air that has risen.'),
        prompt: at('What does warm air do: go up or go down?', 'What makes the wind blow?'),
        little: ['It goes up', 'It goes down', 'It stays still'],
        big: ['Warm air rises and cooler air moves in', 'Trees wave their branches', 'Earth’s spin pushes you over', 'Clouds push the air'],
        hint: at('Think of a hot-air balloon.', 'It starts with the Sun heating some places more.'),
        explanation: at('Yes! Warm air goes up, and cool air slides in.', 'Right! Uneven heating gets the air moving.'),
      },
      {
        key: 'tilt',
        emoji: '🌍',
        title: 'Tilt Makes Seasons',
        summary: at('Earth leans, and that makes the seasons.', 'Earth’s 23.5-degree tilt makes the seasons.'),
        prompt: at('Your part of Earth leans toward the Sun. What season is it?', 'What causes the seasons?'),
        little: ['Summer', 'Winter', 'Bedtime'],
        big: ['Earth’s tilt', 'Earth’s distance from the Sun', 'The Moon’s orbit', 'The wind'],
        hint: at('It gets lots of sunshine.', 'Earth leans about 23.5 degrees.'),
        explanation: at('Yes! Leaning toward the Sun means summer.', 'Correct! The tilt changes how directly sunlight hits each half.'),
      },
      {
        key: 'opposite',
        emoji: '🦘',
        title: 'Opposite Seasons',
        summary: at('When it is winter here, it is summer in Australia.', 'The northern and southern halves of Earth have opposite seasons.'),
        prompt: at('It is snowy winter here. What season is it in Australia?', 'It is July. What season is it in Australia?'),
        little: ['Summer', 'Winter too', 'There are no seasons'],
        big: ['Winter', 'Summer', 'Spring', 'The same as in Texas'],
        hint: at('It is the opposite!', 'Think about what July is in Texas, then flip it.'),
        explanation: at('Yes! They get summer when we get winter.', 'Right! When the north leans toward the Sun, the south leans away.'),
      },
      {
        key: 'distance',
        emoji: '⛄',
        title: 'Not About Distance',
        summary: at('Earth is closest to the Sun in January, in our winter.', 'Earth is closest to the Sun in early January, so distance doesn’t make the seasons.'),
        prompt: at('Is it summer because Earth is closer to the Sun?', 'In which month is Earth closest to the Sun?'),
        little: ['No, it is because Earth leans', 'Yes, it is closer', 'It is because of the Moon'],
        big: ['January', 'July', 'April', 'October'],
        hint: at('Earth is tilted.', 'It is a cold month in Texas.'),
        explanation: at('Yes! The lean makes summer, not how close we are.', 'Correct! It is closest in early January.'),
      },
    ],
  },
];

export const WEATHER_SEGMENT: Segment = {
  id: SEG,
  order: 14,
  title: 'Weather, Water & The Sky',
  tagline: 'Watch raindrops evaporate, form clouds, and spark lightning!',
  emoji: '⛈️',
  accentHex: '#0EA5E9',
  gradientClass: 'from-sky-500 via-cyan-600 to-blue-600',
  status: 'live',
  lessons: WEATHER_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
