import { ask, type VariantTable } from './types';

export const SPACE_VARIANTS: VariantTable = {
  /* Sun */
  'sp-sun-c-star': [
    ask(
      'Which star is closest to us?', ['The Sun', 'The Moon', 'Mars'], 'You see it in the daytime.',
      'What is the closest star to Earth?', ['The Sun', 'The North Star', 'Venus', 'The Moon'], 'You see it every clear day.'
    ),
    ask(
      'Why does the Sun look so much bigger than other stars?', ['It is much closer', 'It is the only star', 'It is painted yellow'], 'Things that are near look bigger.',
      'The Sun is an ordinary star. So why does it look so much bigger than the others?', ['It is much closer to us', 'It is the biggest star of all', 'The others are planets', 'The others are turned off'], 'Think about how a car looks far away and up close.'
    ),
  ],
  'sp-sun-c-eight': [
    ask(
      'What takes about 8 minutes to zoom all the way to Earth?', ['Light from the Sun', 'A school bus', 'A snail'], 'It is the fastest thing there is.',
      'When you see the Sun, how old is the light reaching your eyes?', ['About 8 minutes old', 'Brand new', 'About 8 days old', 'About 8 years old'], 'Light needs time to make the trip.'
    ),
    ask(
      'What is the fastest thing there is?', ['Light', 'A cheetah', 'A race car'], 'It comes from the Sun and from lamps.',
      'If the Sun suddenly went dark, how long until we noticed?', ['About 8 minutes', 'Right away', 'About 8 hours', 'About a year'], 'The last sunlight would still be on its way.',
      ['Yes! Light is the fastest thing, and it still takes about 8 minutes to get here from the Sun.', 'Right! Sunlight takes about 8 minutes to reach us, so we would see the change 8 minutes later.']
    ),
  ],
  'sp-sun-c-daynight': [
    ask(
      'It is night at your house. Where is the Sun?', ['Shining on the other side of Earth', 'Asleep in bed', 'Turned off'], 'Earth turned your side away.',
      'It is daytime where you live. What is happening on the opposite side of Earth?', ['It is night', 'It is also daytime', 'The Sun is rising twice', 'Nothing, it is empty'], 'Only one half of Earth faces the Sun at a time.'
    ),
    ask(
      'Earth spins like a top. What does that give us?', ['Day and night', 'Rain and snow', 'Rainbows'], 'Remember turning by the lamp.',
      'About how long does Earth take to spin around once?', ['About 24 hours', 'About 1 hour', 'About 30 days', 'About 365 days'], 'It is one whole day and night.'
    ),
  ],
  'sp-sun-c-year': [
    ask(
      'You turn one year older. What has Earth done?', ['Gone all the way around the Sun', 'Spun around just once', 'Stood still'], 'It is one very big circle.',
      'What does Earth do in exactly one year?', ['Orbits the Sun once', 'Spins once', 'Orbits the Moon once', 'Crosses the galaxy'], 'Your birthday marks one more of these.'
    ),
    ask(
      'You are 5 years old. How many trips around the Sun have you taken?', ['5', '1', '100'], 'One trip for each birthday.',
      'If you are 8, how many times have you traveled around the Sun?', ['8 times', '1 time', '24 times', '365 times'], 'One orbit takes one year.'
    ),
  ],
  /* Planets */
  'sp-planets-c-jupiter': [
    ask(
      'If Earth were a grape, which planet would be a basketball?', ['Jupiter', 'Mars', 'Mercury'], 'It is the giant one.',
      'Which planet is about 11 times wider than Earth?', ['Jupiter', 'Mars', 'Venus', 'Mercury'], 'It is a gas giant with a Great Red Spot.'
    ),
    ask(
      'What is special about Jupiter?', ['It is the biggest planet', 'It is the closest to the Sun', 'It is made of cheese'], 'Think about its size.',
      'You could fit more than 1,300 Earths inside one planet. Which one?', ['Jupiter', 'Uranus', 'Mars', 'Venus'], 'It is the largest of all eight.'
    ),
  ],
  'sp-planets-c-venus': [
    ask(
      'What makes Venus so hot?', ['Its thick clouds keep the heat in', 'It is a star', 'It has lots of campfires'], 'It is like wearing a big blanket.',
      'Mercury is closer to the Sun. So why is Venus hotter?', ['Its thick clouds trap heat', 'It is much bigger than the Sun', 'It spins faster', 'It is made of lava'], 'Think of a blanket that never comes off.'
    ),
    ask(
      'Venus is wrapped in thick clouds. Is it hot or cold there?', ['Very, very hot', 'Icy cold', 'Just right'], 'The clouds work like a blanket.',
      'Which planet is hot enough at its surface to melt lead?', ['Venus', 'Earth', 'Neptune', 'Saturn'], 'It is not the one closest to the Sun.'
    ),
  ],
  'sp-planets-c-mars': [
    ask(
      'Which planet is called the red planet?', ['Mars', 'Neptune', 'Earth'], 'Its dust is rusty.',
      'Which planet’s dust is full of rusted iron?', ['Mars', 'Saturn', 'Venus', 'Uranus'], 'Its color gives it a nickname.'
    ),
    ask(
      'An old bike and Mars are both red-brown. What do they both have?', ['Rust', 'Wheels', 'Paint'], 'It happens to old iron.',
      'What do an old rusty nail and the dust on Mars have in common?', ['Both contain rusted iron', 'Both are very hot', 'Both came from the Sun', 'Both glow in the dark'], 'Think about what a nail is made of.'
    ),
  ],
  'sp-planets-c-rings': [
    ask(
      'Which planet has big, beautiful rings of ice and rock?', ['Saturn', 'Mars', 'Mercury'], 'It starts with S.',
      'Which planet is famous for rings made of ice and rock?', ['Saturn', 'Mars', 'Earth', 'Mercury'], 'It is a gas giant, just after Jupiter.'
    ),
    ask(
      'Are Saturn’s rings one big solid hoop?', ['No, they are lots of little pieces', 'Yes, like a hula hoop', 'Yes, made of gold'], 'Think of snowballs and rocks.',
      'Could you stand on Saturn’s rings like a road? Why or why not?', ['No, they are countless separate pieces', 'Yes, they are one solid disk', 'Yes, they are frozen flat', 'No, they are only light'], 'Some pieces are like dust and some are as big as houses.'
    ),
  ],
  /* Moon */
  'sp-moon-c-light': [
    ask(
      'Does the Moon make its own light?', ['No, it borrows sunlight', 'Yes, like a lamp', 'Yes, with candles'], 'Think of a ball in a flashlight beam.',
      'The Moon is just a gray, rocky ball. So why does it shine at night?', ['It reflects sunlight', 'It is burning', 'It has glowing gas', 'It stores light from stars'], 'It works a bit like a mirror.'
    ),
    ask(
      'Sunlight hits the Moon. Then what does the light do?', ['It bounces to us', 'It gets eaten', 'It turns into rain'], 'Like a ball bouncing off a wall.',
      'What would the Moon look like if the Sun stopped shining?', ['Dark', 'Brighter', 'Red hot', 'The same'], 'Where does moonlight come from?',
      ['Yes! Sunlight bounces off the Moon, and we see it shine.', 'Right! Moonlight is reflected sunlight, so without the Sun the Moon would be dark.']
    ),
  ],
  'sp-moon-c-phases': [
    ask(
      'Tonight the Moon looks like a thin smile. Did the Moon get smaller?', ['No, we see less of its bright side', 'Yes, it shrank', 'Yes, someone bit it'], 'The Moon is always a round ball.',
      'How much of the Moon is lit by the Sun when it looks like a thin crescent?', ['Half, but we see only a sliver', 'Only a thin sliver', 'None of it', 'All of it'], 'The Sun always lights the same amount.'
    ),
    ask(
      'What does the Moon travel around?', ['Earth', 'A star far away', 'Your house'], 'That trip changes how much of the bright side we see.',
      'About how long does the Moon take to go through all its phases?', ['About a month', 'About a day', 'About a week', 'About a year'], 'It is 29 and a half days.'
    ),
  ],
  'sp-moon-c-eclipse': [
    ask(
      'In a solar eclipse, what gets in front of the Sun?', ['The Moon', 'A big bird', 'Mars'], 'You see it at night most of the time.',
      'In a solar eclipse, what is the order of the three objects?', ['Sun, Moon, Earth', 'Sun, Earth, Moon', 'Moon, Sun, Earth', 'Earth, Sun, Moon'], 'Something passes between us and the Sun.'
    ),
    ask(
      'What do you need to look at a solar eclipse safely?', ['Special eclipse glasses', 'A straw hat', 'Nothing at all'], 'The Sun can hurt your eyes.',
      'Why can the sky go dark in the daytime during a solar eclipse?', ['The Moon blocks sunlight', 'The Sun burns out', 'Clouds get thicker', 'Earth stops spinning'], 'Something is in the way.',
      ['Yes! Special eclipse glasses keep your eyes safe when the Moon covers the Sun.', 'Right! The Moon passes between us and the Sun and blocks its light.']
    ),
  ],
  'sp-moon-c-walkers': [
    ask(
      'Twelve people have walked somewhere far, far away. Where?', ['On the Moon', 'On the Sun', 'On Jupiter'], 'They left footprints there.',
      'Where did 12 Apollo astronauts walk between 1969 and 1972?', ['On the Moon', 'On Mars', 'On Venus', 'On the space station'], 'It is the only place beyond Earth where people have walked.'
    ),
    ask(
      'Why are the footprints on the Moon still there?', ['There is no wind or rain', 'They are made of metal', 'Someone paints them'], 'What washes away footprints at the beach?',
      'Footprints on the Moon can last a very long time. Why?', ['There is no wind or rain to erase them', 'The dust is frozen solid', 'Astronauts covered them', 'The Moon has no gravity'], 'Think about what erases footprints here.',
      ['Yes! The Moon has no wind or rain, so the footprints stay.', 'Right! With no air, wind, or rain, footprints from the 12 moonwalkers can last a very long time.']
    ),
  ],
  /* Gravity */
  'sp-gravity-c-float': [
    ask(
      'Is there gravity at the space station?', ['Yes, but everyone is falling together', 'No, none at all', 'Only on Mondays'], 'Falling together makes them float.',
      'How strong is gravity at the space station compared with the ground?', ['About 90% as strong', 'Zero', 'About half', 'Twice as strong'], 'Floating does not mean gravity is gone.'
    ),
    ask(
      'Astronauts and their space station are both falling around Earth. What does that look like?', ['Floating', 'Walking', 'Sitting'], 'They drift around the room!',
      'If gravity still pulls on the space station, why doesn’t it hit the ground?', ['It moves sideways so fast it keeps missing Earth', 'It is tied to the Moon', 'Its engines push up all day', 'Air holds it up'], 'It is falling around Earth, not straight down.'
    ),
  ],
  'sp-gravity-c-moongrav': [
    ask(
      'You jump on the Moon. Do you go higher or lower than on Earth?', ['Higher', 'Lower', 'You can’t jump'], 'The Moon pulls on you less.',
      'You can jump 30 centimeters on Earth. Why could you jump much higher on the Moon?', ['Its gravity is much weaker', 'Its ground is bouncy', 'Its air pushes you up', 'Your legs get stronger'], 'It is about one sixth as strong.'
    ),
    ask(
      'Which one pulls on you harder: Earth or the Moon?', ['Earth', 'The Moon', 'They pull the same'], 'Where do you jump higher?',
      'Why is the Moon’s gravity weaker than Earth’s?', ['The Moon has much less mass', 'The Moon is colder', 'The Moon is farther from the Sun', 'The Moon has no water'], 'Things with more mass pull harder.'
    ),
  ],
  'sp-gravity-c-blackhole': [
    ask(
      'Why does a black hole look black?', ['Light can’t get out', 'It is painted', 'It is nighttime there'], 'Its pull is super strong.',
      'What makes a black hole look black?', ['Light can’t escape it', 'It is covered in soot', 'It is an empty hole', 'It is too cold to glow'], 'Think about what your eyes need in order to see something.'
    ),
    ask(
      'What has a pull so strong that light can’t get away?', ['A black hole', 'A kitchen magnet', 'The Moon'], 'It has a color in its name.',
      'What forms when a huge amount of mass is squeezed into a tiny space?', ['A black hole', 'A rainbow', 'A comet', 'A moon'], 'It can happen when a giant star collapses.'
    ),
  ],
  'sp-gravity-c-exercise': [
    ask(
      'What gets weak if astronauts float and never exercise?', ['Bones and muscles', 'Hair and nails', 'Pencils and paper'], 'They hold you up and help you move.',
      'What happens to astronauts’ bones and muscles when they float for months?', ['They get weaker', 'They get stronger', 'They stay exactly the same', 'They turn soft right away'], 'They no longer have to hold up the body’s weight.'
    ),
    ask(
      'Who has to exercise every day so their bones stay strong?', ['Astronauts in space', 'Rocks', 'Clouds'], 'They float at work.',
      'About how long do astronauts exercise each day on the space station?', ['About 2 hours', 'About 2 minutes', 'About 12 hours', 'They never do'], 'It is about as long as a movie.'
    ),
  ],
};
