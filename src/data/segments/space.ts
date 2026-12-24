import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'space-solar-system';

export const SPACE_LESSONS: LessonSpec[] = [
  /* 1. THE SUN, DAY & NIGHT ------------------------------------------------ */
  {
    id: 'sp-sun',
    title: 'Our Star, the Sun',
    subtitle: at('The Sun is a star that gives us light and warmth!', 'Our nearest star, 8-minute sunlight, and why we get day and night'),
    emoji: '☀️',
    palette: 'amber',
    sticker: { title: 'Sun Seeker', description: 'Explored Our Star, the Sun!' },
    slides: [
      {
        title: at('The Sun Is a Star!', 'Meet the Closest Star'),
        narration: at(
          'The Sun is a star, just like the twinkly stars at night. It looks so big and bright because it is the closest star to us!',
          'The Sun is an ordinary star, a giant glowing ball of super-hot gas. The other stars look like tiny dots only because they are much, much farther away.'
        ),
        whoaFact: at(
          'About a million Earths could fit inside the Sun!',
          'The Sun is so big that roughly 1.3 million Earths could fit inside it.'
        ),
      },
      {
        title: at('Sunlight Takes a Trip', 'An 8-Minute Light Journey'),
        narration: at(
          'Sunlight zooms through space to reach us. It is the fastest thing there is, but the trip still takes about 8 minutes!',
          'Light is the fastest thing in the universe, yet the Sun is about 150 million kilometers away, so its light needs about 8 minutes to reach Earth. You always see the Sun as it was 8 minutes ago!'
        ),
        scienceWord: {
          term: 'Star',
          pronunciation: 'STAR',
          meaning: at('A giant ball of hot, glowing gas in space.', 'A huge ball of hot gas that makes its own light and heat.'),
        },
      },
      {
        title: at('Spinning Into Day and Night', 'Earth Spins: Day and Night'),
        narration: at(
          'Earth is always spinning like a slow top. When your side faces the Sun, it is day. When your side turns away, it is night!',
          'Earth spins all the way around once about every 24 hours. The half facing the Sun has daytime, and the half facing away has night. The Sun only looks like it moves across the sky because we are spinning.'
        ),
        tryItNow: at(
          'Stand by a lamp and slowly turn around. When you face the lamp it is your "day"!',
          'Stand next to a lamp and spin slowly. Your face goes from "day" to "night" just like a spot on Earth.'
        ),
      },
      {
        title: at('One Trip Around the Sun', 'A Year Is One Orbit'),
        narration: at(
          'Earth also travels in a giant circle around the Sun. One whole trip takes one year. Every birthday, you have gone around the Sun again!',
          'While it spins, Earth also orbits the Sun. One full orbit takes about 365 days, which is one year. So your age is how many trips you have taken around the Sun!'
        ),
        whoaFact: at(
          'Never look right at the Sun. It is so bright it can hurt your eyes!',
          'Never look straight at the Sun, even with sunglasses. Its light is strong enough to damage your eyes.'
        ),
      },
    ],
    labPrompt: at('Tap each picture to learn about the Sun and Earth!', 'Discover each Sun fact, then line up how sunlight reaches you.'),
    lab: {
      title: 'Sun & Earth Discovery Board',
      items: [
        { id: 'sun', emoji: '☀️', name: 'The Sun', fact: at('The Sun is the closest star. It gives us light and warmth.', 'A star made of super-hot gas, about 150 million km away.') },
        { id: 'light', emoji: '💡', name: 'Sunlight', fact: at('Sunlight takes about 8 minutes to get here.', 'Light from the Sun reaches Earth in about 8 minutes.') },
        { id: 'earth', emoji: '🌍', name: 'Earth', fact: at('Earth spins around once every day.', 'Earth spins once about every 24 hours, giving us day and night.') },
        { id: 'day', emoji: '🏙️', name: 'Daytime', fact: at('It is day when your side faces the Sun.', 'Daytime is the half of Earth that faces the Sun.') },
        { id: 'night', emoji: '🌃', name: 'Nighttime', fact: at('It is night when your side faces away.', 'Night is the half of Earth turned away from the Sun.') },
        { id: 'year', emoji: '🎂', name: 'A Year', fact: at('One trip around the Sun is one year!', 'One orbit of the Sun takes about 365 days.') },
      ],
      sort: {
        prompt: at('Show the trip sunlight takes to you!', 'Put sunlight’s journey in order, from where it starts to where it ends.'),
        order: ['sun', 'light', 'earth', 'day'],
        firstLabel: 'Starts',
        lastLabel: 'Ends',
      },
    },
    facts: [
      {
        key: 'star',
        emoji: '⭐',
        title: 'The Sun Is a Star',
        summary: at('The Sun is the closest star to Earth.', 'The Sun is a star: a giant ball of hot gas, and the closest star to Earth.'),
        prompt: at('What is the Sun?', 'What makes the Sun special among all the stars?'),
        little: ['A star', 'A planet', 'A big lamp'],
        big: ['It is the closest star to Earth', 'It is the biggest planet', 'It is a giant ball of fire made of wood', 'It goes around the Earth'],
        hint: at('Twinkly night lights are the same kind of thing!', 'The dots you see at night are the same kind of object, just much farther away.'),
        explanation: at('Yes! The Sun is a star, the closest one to us.', 'Right! The Sun is a star made of hot gas, and it is the closest star to Earth.'),
      },
      {
        key: 'eight',
        emoji: '⏱️',
        title: '8-Minute Sunlight',
        summary: at('Sunlight takes about 8 minutes to reach us.', 'Light from the Sun takes about 8 minutes to cross 150 million km to Earth.'),
        prompt: at('How long does sunlight take to get to Earth?', 'About how long does sunlight take to travel to Earth?'),
        little: ['About 8 minutes', 'One whole day', 'One second'],
        big: ['About 8 minutes', 'About 8 seconds', 'About 8 hours', 'About 8 days'],
        hint: at('It is about as long as brushing your teeth four times.', 'Light is fast, but the Sun is about 150 million km away.'),
        explanation: at('Yes! About 8 minutes, super fast for such a long trip!', 'Correct! About 8 minutes, so you see the Sun as it was 8 minutes ago.'),
      },
      {
        key: 'daynight',
        emoji: '🌗',
        title: 'Why Day and Night Happen',
        summary: at('Earth spins, so we have day and night.', 'Earth spins once about every 24 hours: the side facing the Sun has day.'),
        prompt: at('Why do we have day and night?', 'What causes day and night?'),
        little: ['Earth spins around', 'The Sun turns off', 'Clouds cover the Sun'],
        big: ['Earth spinning on its axis', 'The Sun going around Earth each day', 'The Moon blocking the Sun every night', 'The Sun getting dimmer at night'],
        hint: at('Remember spinning by the lamp!', 'Think about which way your side of Earth is facing.'),
        explanation: at('Yes! When our side spins away from the Sun, it is night.', 'Right! Earth spins, so each place turns toward the Sun (day) and away from it (night).'),
      },
      {
        key: 'year',
        emoji: '🎂',
        title: 'A Year Around the Sun',
        summary: at('One trip around the Sun is one year.', 'Earth orbits the Sun once about every 365 days: one year.'),
        prompt: at('How long does one trip around the Sun take?', 'How long does Earth take to orbit the Sun once?'),
        little: ['One year', 'One day', 'One minute'],
        big: ['About 365 days', 'About 24 hours', 'About 30 days', 'About 7 days'],
        hint: at('You celebrate it on your birthday!', 'It is the same length as one year.'),
        explanation: at('Yes! One year. Happy trip-around-the-Sun day!', 'Correct! About 365 days, which is why a year has 365 days.'),
      },
    ],
  },

  /* 2. THE PLANETS ---------------------------------------------------------- */
  {
    id: 'sp-planets',
    title: 'Eight Planets to Scale',
    subtitle: at('Meet the 8 planets, from tiny Mercury to giant Jupiter!', 'Rocky worlds, giant planets, and how big they really are'),
    emoji: '🪐',
    palette: 'indigo',
    sticker: { title: 'Planet Pilot', description: 'Toured all 8 planets!' },
    slides: [
      {
        title: at('Eight Planets in a Row', 'Our Planet Family'),
        narration: at(
          'Eight planets go around our Sun. From closest to farthest they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune!',
          'Eight planets orbit the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. A trick to remember them: My Very Educated Mother Just Served Us Noodles.'
        ),
        scienceWord: {
          term: 'Orbit',
          pronunciation: 'OR-bit',
          meaning: at('The path something takes going around and around another thing.', 'The curved path an object travels around a star or planet, held by gravity.'),
        },
      },
      {
        title: at('Rocky Planets', 'The Four Rocky Worlds'),
        narration: at(
          'The four planets closest to the Sun are made of rock: Mercury, Venus, Earth, and Mars. Mars looks red because its dirt is rusty!',
          'Mercury, Venus, Earth, and Mars are small rocky planets. Mars looks red because its dust contains iron that has rusted. Venus is the hottest planet, even though Mercury is closer to the Sun, because its thick clouds trap heat like a blanket.'
        ),
        whoaFact: at('Venus is hot enough to melt some metals!', 'Venus is about 465°C (870°F) at the surface, hot enough to melt lead.'),
      },
      {
        title: at('Giant Planets', 'Gas Giants and Ice Giants'),
        narration: at(
          'The four far-away planets are giants with no ground to stand on! Jupiter is the biggest. Saturn has beautiful rings made of ice and rock.',
          'Jupiter and Saturn are gas giants, made mostly of hydrogen and helium. Uranus and Neptune are ice giants. None of them has solid ground on top. Saturn’s rings are billions of chunks of ice and rock, some as small as dust and some as big as houses.'
        ),
      },
      {
        title: at('How Big Is Jupiter?', 'Planets to Scale'),
        narration: at(
          'If Earth were a little grape, Jupiter would be about as big as a basketball. That is a giant planet!',
          'Jupiter is about 11 times wider than Earth, and more than 1,300 Earths could fit inside it. Next to Jupiter, Earth is like a grape beside a basketball.'
        ),
        tryItNow: at(
          'Hold up a grape or a pea next to a big ball. That is Earth next to Jupiter!',
          'Find something tiny and a big ball. Put them side by side to see Earth next to Jupiter.'
        ),
      },
    ],
    labPrompt: at('Tap every planet, then line them up from the Sun!', 'Discover all 8 planets, then put them in order from the Sun outward.'),
    lab: {
      title: 'Planet Parade',
      items: [
        { id: 'mercury', emoji: '🪨', name: 'Mercury', fact: at('Mercury is the smallest planet and closest to the Sun.', 'Smallest planet and closest to the Sun. A year there lasts only 88 Earth days.') },
        { id: 'venus', emoji: '🔥', name: 'Venus', fact: at('Venus is the hottest planet!', 'Hottest planet: thick clouds trap heat at about 465°C.') },
        { id: 'earth', emoji: '🌍', name: 'Earth', fact: at('Earth is our home, the only planet we know with life!', 'The only planet known to have life and liquid water on its surface.') },
        { id: 'mars', emoji: '🔴', name: 'Mars', fact: at('Mars is red because of rusty dust.', 'The red planet: its dust is full of rusty iron.') },
        { id: 'jupiter', emoji: '🟠', name: 'Jupiter', fact: at('Jupiter is the biggest planet of all!', 'Biggest planet: about 11 times wider than Earth, with a giant storm called the Great Red Spot.') },
        { id: 'saturn', emoji: '🪐', name: 'Saturn', fact: at('Saturn has huge rings of ice and rock.', 'Its rings are made of countless chunks of ice and rock.') },
        { id: 'uranus', emoji: '🩵', name: 'Uranus', fact: at('Uranus spins on its side!', 'An ice giant that is tipped over, so it rolls around the Sun on its side.') },
        { id: 'neptune', emoji: '🔵', name: 'Neptune', fact: at('Neptune is very far, cold, and windy.', 'Farthest planet, with the fastest winds measured in the solar system.') },
      ],
      sort: {
        prompt: at('Line up the planets, starting next to the Sun!', 'Order the planets from closest to the Sun to farthest.'),
        order: ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'],
        firstLabel: '☀️ Sun',
        lastLabel: 'Far away',
      },
    },
    facts: [
      {
        key: 'jupiter',
        emoji: '🟠',
        title: 'Jupiter Is the Biggest',
        summary: at('Jupiter is the biggest planet.', 'Jupiter is the largest planet, about 11 times wider than Earth.'),
        prompt: at('Which planet is the biggest?', 'Which is the largest planet in our solar system?'),
        little: ['Jupiter', 'Earth', 'Mars'],
        big: ['Jupiter', 'Saturn', 'Neptune', 'Earth'],
        hint: at('Remember the basketball next to the grape!', 'More than 1,300 Earths could fit inside it.'),
        explanation: at('Yes! Jupiter is the giant of the planets.', 'Right! Jupiter is about 11 times wider than Earth.'),
      },
      {
        key: 'venus',
        emoji: '🔥',
        title: 'Venus Is the Hottest',
        summary: at('Venus is the hottest planet.', 'Venus is the hottest planet because its thick clouds trap heat, even though Mercury is closer to the Sun.'),
        prompt: at('Which planet is the hottest?', 'Which planet is hottest, and why?'),
        little: ['Venus', 'Neptune', 'Earth'],
        big: ['Venus, because thick clouds trap heat', 'Mercury, because it is closest to the Sun', 'Mars, because it is red', 'Jupiter, because it is biggest'],
        hint: at('It has a thick cloud blanket.', 'Being closest to the Sun is not the whole story.'),
        explanation: at('Yes! Venus is the hottest, wrapped in a hot cloud blanket.', 'Correct! Venus’s thick clouds trap heat, so it is hotter than Mercury.'),
      },
      {
        key: 'mars',
        emoji: '🔴',
        title: 'Why Mars Is Red',
        summary: at('Mars is red because of rusty dust.', 'Mars looks red because its dust contains rusted iron.'),
        prompt: at('Why does Mars look red?', 'What makes Mars look red?'),
        little: ['Its dust is rusty', 'It is on fire', 'It is covered in strawberries'],
        big: ['Rusty iron in its dust', 'It is hotter than the Sun', 'Red lava covers the whole planet', 'Red clouds of water'],
        hint: at('Think of an old rusty bike.', 'The same thing happens to old metal left in the rain.'),
        explanation: at('Yes! Rusty dust makes Mars red.', 'Right! Iron in Mars’s dust has rusted, giving it a red color.'),
      },
      {
        key: 'rings',
        emoji: '🪐',
        title: 'Saturn’s Rings',
        summary: at('Saturn’s rings are made of ice and rock.', 'Saturn’s rings are countless pieces of ice and rock orbiting the planet.'),
        prompt: at('What are Saturn’s rings made of?', 'What are Saturn’s rings made of?'),
        little: ['Ice and rock', 'Rainbow candy', 'Clouds of smoke'],
        big: ['Chunks of ice and rock', 'One solid metal hoop', 'Glowing gas from the Sun', 'Liquid water'],
        hint: at('Some pieces are like snowballs!', 'They are many separate pieces, from dust to house-sized.'),
        explanation: at('Yes! Billions of bits of ice and rock.', 'Correct! The rings are billions of ice and rock pieces orbiting Saturn.'),
      },
    ],
  },

  /* 3. MOON PHASES & ECLIPSES ---------------------------------------------- */
  {
    id: 'sp-moon',
    title: 'Moon Phases & Eclipses',
    subtitle: at('Why the Moon changes shape, and how it can hide the Sun!', 'Moonlight, the monthly phase cycle, eclipses, and moonwalkers'),
    emoji: '🌙',
    palette: 'slate',
    sticker: { title: 'Moon Watcher', description: 'Learned the phases of the Moon!' },
    slides: [
      {
        title: at('The Moon Borrows Light', 'Moonlight Is Sunlight'),
        narration: at(
          'The Moon does not make its own light. It shines because sunlight bounces off it, like a ball in a flashlight beam!',
          'The Moon makes no light of its own. It is a big rocky ball, and what we call moonlight is sunlight bouncing off its gray surface.'
        ),
      },
      {
        title: at('The Moon Changes Shape', 'Phases: Seeing the Sunny Side'),
        narration: at(
          'One half of the Moon is always lit by the Sun. As the Moon goes around Earth, we see more or less of the lit half. That is why it looks like it changes shape!',
          'Half of the Moon is always sunlit. As the Moon orbits Earth, we see different amounts of that bright half, from none (new moon) to all of it (full moon). The full cycle takes about 29 and a half days. It is not Earth’s shadow that makes phases!'
        ),
        scienceWord: {
          term: 'Phase',
          pronunciation: 'FAYZ',
          meaning: at('The shape of the lit part of the Moon we can see.', 'How much of the Moon’s sunlit half we can see from Earth.'),
        },
        tryItNow: at(
          'With a grown-up, hold a ball near a lamp and walk around it. Watch the bright part grow and shrink!',
          'In a dark room, hold a ball at arm’s length near a lamp and turn slowly. You will see crescent, half, and full shapes.'
        ),
      },
      {
        title: at('When the Moon Hides the Sun', 'Solar and Lunar Eclipses'),
        narration: at(
          'Sometimes the Moon moves right in front of the Sun and blocks it. That is a solar eclipse! The sky can get dark in the daytime.',
          'In a solar eclipse, the Moon passes between the Sun and Earth and blocks sunlight. In a lunar eclipse, Earth’s shadow falls on the Moon, and it can glow a coppery red.'
        ),
        whoaFact: at(
          'You need special eclipse glasses to look at a solar eclipse safely!',
          'The Sun is 400 times wider than the Moon but also about 400 times farther away, so they look almost the same size in our sky.'
        ),
      },
      {
        title: at('People Walked on the Moon!', 'Moonwalkers and Lasting Footprints'),
        narration: at(
          'Twelve astronauts have walked on the Moon! Their footprints are still there, because the Moon has no wind or rain to wipe them away.',
          'Between 1969 and 1972, twelve astronauts walked on the Moon during NASA’s Apollo missions. With no air, wind, or rain there, their footprints can last for a very long time.'
        ),
      },
    ],
    labPrompt: at('Tap each Moon shape, then put them in order!', 'Discover each phase, then order them from new moon to full moon.'),
    lab: {
      title: 'Moon Phase Calendar',
      items: [
        { id: 'new', emoji: '🌑', name: 'New Moon', fact: at('The lit side faces away, so we see no Moon.', 'The sunlit half faces away from us, so the Moon looks dark.') },
        { id: 'crescent', emoji: '🌒', name: 'Crescent', fact: at('A thin slice of light, like a smile!', 'A thin sliver of the sunlit half becomes visible.') },
        { id: 'quarter', emoji: '🌓', name: 'Half Moon', fact: at('Now we see half of the round face lit up.', 'Called first quarter: we see half the Moon’s face lit.') },
        { id: 'gibbous', emoji: '🌔', name: 'Gibbous', fact: at('Almost full, with a little dark bite!', 'Gibbous means more than half is lit.') },
        { id: 'full', emoji: '🌕', name: 'Full Moon', fact: at('The whole face is lit up and bright!', 'We see the whole sunlit half. Then the cycle shrinks back.') },
      ],
      sort: {
        prompt: at('Put the Moon shapes in order, from dark to bright!', 'Order the phases from new moon to full moon.'),
        order: ['new', 'crescent', 'quarter', 'gibbous', 'full'],
        firstLabel: 'Dark',
        lastLabel: 'Full',
      },
    },
    facts: [
      {
        key: 'light',
        emoji: '🌕',
        title: 'Moonlight Is Sunlight',
        summary: at('The Moon shines with light from the Sun.', 'The Moon makes no light: moonlight is reflected sunlight.'),
        prompt: at('Where does moonlight come from?', 'Where does moonlight come from?'),
        little: ['The Sun', 'The Moon makes it', 'Street lights'],
        big: ['Sunlight bouncing off the Moon', 'Fire inside the Moon', 'Glowing Moon rocks', 'Light from Earth’s cities'],
        hint: at('Like a ball in a flashlight beam.', 'The Moon is a rocky ball that makes no light itself.'),
        explanation: at('Yes! The Moon reflects the Sun’s light.', 'Right! Moonlight is sunlight reflecting off the Moon.'),
      },
      {
        key: 'phases',
        emoji: '🌓',
        title: 'Why the Moon Has Phases',
        summary: at('We see more or less of the Moon’s lit side as it goes around us.', 'Phases come from how much of the Moon’s sunlit half we see as it orbits Earth (about 29.5 days per cycle).'),
        prompt: at('Why does the Moon seem to change shape?', 'What causes the phases of the Moon?'),
        little: ['We see different amounts of its lit side', 'Someone takes bites out of it', 'It shrinks and grows'],
        big: ['Seeing different amounts of its sunlit half as it orbits', 'Earth’s shadow covering part of it', 'Clouds blocking pieces of it', 'The Moon changing size'],
        hint: at('Remember the ball and the lamp.', 'It is not Earth’s shadow. Think about where the Moon is in its orbit.'),
        explanation: at('Yes! We see more or less of the bright side.', 'Correct! As the Moon orbits, we see different amounts of its sunlit half.'),
      },
      {
        key: 'eclipse',
        emoji: '🌘',
        title: 'Solar Eclipse',
        summary: at('A solar eclipse is when the Moon blocks the Sun.', 'In a solar eclipse the Moon passes between Earth and the Sun.'),
        prompt: at('What happens in a solar eclipse?', 'What happens during a solar eclipse?'),
        little: ['The Moon blocks the Sun', 'The Sun falls asleep', 'Earth turns off its lights'],
        big: ['The Moon passes between Earth and the Sun', 'Earth’s shadow falls on the Sun', 'The Sun goes behind Jupiter', 'The Sun runs out of fuel for a while'],
        hint: at('The Moon gets in the way.', 'Think about what lines up in a row.'),
        explanation: at('Yes! The Moon moves in front of the Sun.', 'Right! The Moon lines up between us and the Sun and blocks its light.'),
      },
      {
        key: 'walkers',
        emoji: '👣',
        title: 'Twelve Moonwalkers',
        summary: at('Twelve astronauts have walked on the Moon.', 'Twelve Apollo astronauts walked on the Moon between 1969 and 1972.'),
        prompt: at('How many people have walked on the Moon?', 'How many people have walked on the Moon?'),
        little: ['Twelve', 'Nobody', 'A million'],
        big: ['12', '2', '100', 'None, only robots'],
        hint: at('It is the number of eggs in a carton.', 'It was during the Apollo missions, 1969 to 1972.'),
        explanation: at('Yes! Twelve astronauts left footprints there.', 'Correct! Twelve astronauts walked on the Moon during Apollo.'),
      },
    ],
  },

  /* 4. GRAVITY, FLOATING & BLACK HOLES ------------------------------------- */
  {
    id: 'sp-gravity',
    title: 'Gravity & Floating Astronauts',
    subtitle: at('Why astronauts float, and what a black hole is!', 'Free fall, Moon jumps, black holes, and keeping bones strong in space'),
    emoji: '👩‍🚀',
    palette: 'violet',
    sticker: { title: 'Zero-G Hero', description: 'Discovered why astronauts float!' },
    slides: [
      {
        title: at('Gravity Pulls Things Down', 'The Invisible Pull'),
        narration: at(
          'Gravity is an invisible pull. It keeps your feet on the ground and makes a dropped ball fall down!',
          'Gravity is a pull between all things that have mass. Earth is so massive that its gravity holds us, the air, and the oceans to it, and keeps the Moon in orbit.'
        ),
        scienceWord: {
          term: 'Gravity',
          pronunciation: 'GRAV-ih-tee',
          meaning: at('The pull that makes things fall down.', 'The force that pulls objects with mass toward each other.'),
        },
        tryItNow: at('Drop a sock and a shoe at the same time. Gravity pulls both down!', 'Drop a sock and a shoe together from the same height. They land at almost the same time!'),
      },
      {
        title: at('Why Astronauts Float', 'Falling Around the Earth'),
        narration: at(
          'Astronauts float in the space station, but gravity is still there! The station and the astronauts are falling around Earth together, so they float.',
          'Gravity at the space station is still about 90% as strong as on the ground. Astronauts float because the station is always falling around Earth, moving sideways so fast that it keeps missing the ground. Everything inside falls together, so it all floats.'
        ),
        whoaFact: at('The space station goes all the way around Earth in about an hour and a half!', 'The space station circles Earth about every 90 minutes, so astronauts see about 16 sunrises a day.'),
      },
      {
        title: at('Bouncy Moon Jumps', 'Weaker Gravity on the Moon'),
        narration: at(
          'The Moon’s gravity is much weaker than Earth’s. You could jump about six times higher there!',
          'The Moon has much less mass than Earth, so its gravity is only about one sixth as strong. A jump that lifts you 30 centimeters here could lift you almost two meters on the Moon.'
        ),
      },
      {
        title: at('Black Holes', 'Where Not Even Light Escapes'),
        narration: at(
          'A black hole has so much stuff squeezed so tight that its pull lets nothing out, not even light! That is why it looks black.',
          'A black hole forms when a huge amount of mass is squeezed into a tiny space, often when a giant star collapses. Its gravity is so strong that nothing, not even light, can escape once it gets too close.'
        ),
        whoaFact: at('There is a giant black hole in the middle of our galaxy!', 'A supermassive black hole called Sagittarius A* sits at the center of our Milky Way galaxy.'),
      },
    ],
    labPrompt: at('Tap each space thing to see how gravity works!', 'Explore each gravity example, then order them from weakest pull to strongest.'),
    lab: {
      title: 'Gravity Lab',
      items: [
        { id: 'moon', emoji: '🌕', name: 'The Moon', fact: at('Weak gravity: you could jump 6 times higher!', 'About one sixth of Earth’s gravity.') },
        { id: 'earth', emoji: '🌍', name: 'Earth', fact: at('Earth’s gravity keeps your feet on the ground.', 'Holds us, the air, and the oceans to the planet.') },
        { id: 'station', emoji: '🛰️', name: 'Space Station', fact: at('Astronauts float because they are falling around Earth!', 'In free fall around Earth every 90 minutes, so everything floats.') },
        { id: 'jupiter', emoji: '🟠', name: 'Jupiter', fact: at('Jupiter’s pull is much stronger than Earth’s!', 'Cloud-top gravity is about 2.5 times Earth’s.') },
        { id: 'blackhole', emoji: '🕳️', name: 'Black Hole', fact: at('So strong that not even light gets out!', 'Gravity so strong that light cannot escape.') },
      ],
      sort: {
        prompt: at('Order these from the weakest pull to the strongest!', 'Order these worlds from weakest gravity to strongest.'),
        order: ['moon', 'earth', 'jupiter', 'blackhole'],
        firstLabel: 'Weak',
        lastLabel: 'Strong',
      },
    },
    facts: [
      {
        key: 'float',
        emoji: '🛰️',
        title: 'Why Astronauts Float',
        summary: at('Astronauts float because they are falling around Earth.', 'Astronauts float because the station is in free fall around Earth; gravity is still about 90% as strong.'),
        prompt: at('Why do astronauts float in the space station?', 'Why do astronauts float on the space station?'),
        little: ['They are falling around Earth', 'There is no gravity at all', 'They hold balloons'],
        big: ['They are in free fall around Earth', 'There is zero gravity in space', 'The station has magnets on the ceiling', 'Space air is lighter'],
        hint: at('Gravity is still there!', 'Gravity there is still about 90% as strong as on the ground.'),
        explanation: at('Yes! They float because they fall around Earth together.', 'Right! The station and crew fall around Earth together, so they float.'),
      },
      {
        key: 'moongrav',
        emoji: '🌕',
        title: 'Moon Gravity',
        summary: at('The Moon’s gravity is weaker, so you could jump higher.', 'The Moon’s gravity is about one sixth of Earth’s.'),
        prompt: at('Where could you jump higher?', 'How strong is gravity on the Moon compared with Earth?'),
        little: ['On the Moon', 'On Earth', 'On Jupiter'],
        big: ['About one sixth as strong', 'About twice as strong', 'Exactly the same', 'There is no gravity on the Moon'],
        hint: at('The Moon is much smaller than Earth.', 'Less mass means less pull.'),
        explanation: at('Yes! Weaker Moon gravity means big bouncy jumps.', 'Correct! About one sixth, so jumps go about six times higher.'),
      },
      {
        key: 'blackhole',
        emoji: '🕳️',
        title: 'Black Holes',
        summary: at('Nothing can get out of a black hole, not even light.', 'A black hole’s gravity is so strong that not even light can escape.'),
        prompt: at('What can get out of a black hole?', 'What makes a black hole special?'),
        little: ['Nothing, not even light', 'Only rockets', 'Everything gets out'],
        big: ['Not even light can escape its gravity', 'It is an empty hole in space with nothing inside', 'It is a dark planet', 'It pushes everything away'],
        hint: at('That is why it looks black.', 'Lots of mass squeezed into a tiny space.'),
        explanation: at('Yes! Not even light escapes, so it looks black.', 'Right! Its gravity is so strong that even light cannot get out.'),
      },
      {
        key: 'exercise',
        emoji: '🏋️',
        title: 'Strong Bones in Space',
        summary: at('Astronauts exercise every day to keep bones and muscles strong.', 'Without gravity’s load, bones and muscles weaken, so astronauts exercise about 2 hours a day.'),
        prompt: at('What do astronauts do to keep their bones strong in space?', 'Why do astronauts exercise about 2 hours every day in space?'),
        little: ['Exercise every day', 'Sleep all day', 'Eat only candy'],
        big: ['Floating lets bones and muscles weaken', 'To stay warm in cold space', 'To make the station spin', 'Because there is nothing else to do'],
        hint: at('Bones like to work hard!', 'Bones and muscles stay strong when they carry weight.'),
        explanation: at('Yes! Exercise keeps space bones strong.', 'Correct! Without gravity’s load, bones and muscles weaken, so astronauts exercise.'),
      },
    ],
  },
];

export const SPACE_SEGMENT: Segment = {
  id: SEG,
  order: 2,
  title: 'Space & Our Solar System',
  tagline: 'Blast off past the Sun, 8 planets, the Moon, and gravity!',
  emoji: '🪐',
  accentHex: '#6366F1',
  gradientClass: 'from-indigo-500 via-violet-500 to-purple-500',
  status: 'live',
  lessons: SPACE_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
