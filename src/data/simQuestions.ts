import type { QuizQuestion } from '../types/science';
import { toQuestion } from './variants';
import { ask, type QuestionSpec } from './variants/types';

/**
 * The one question from memory that ends each simulation, by lesson id. It asks what the
 * kid just saw happen. It is practice: it never changes the Memory Garden.
 */
export const SIM_QUESTIONS: Record<string, QuestionSpec> = {
  'hb-skeleton': ask(
    'What happened when the bones went away?', ['The body flopped', 'The body flew', 'Nothing'], 'Think of a jellyfish.',
    'Your elbow and your shoulder are different kinds of joints. Which one can swing all the way around?', ['The shoulder', 'The elbow', 'Both', 'Neither'], 'One is a hinge, and the other is a ball in a socket.',
    ['Yes! Without bones to hold it up, the body flops.', 'Right! The shoulder is a ball-and-socket joint, so it swings around. The elbow is a hinge.']
  ),
  'sp-sun': ask(
    'You turned the kid away from the Sun. Was it day or night?', ['Night', 'Day', 'Lunchtime'], 'It got dark!',
    'In the simulation, where was the kid facing when it was noon?', ['Toward the Sun', 'Away from the Sun', 'Toward the Moon', 'Sideways to the Sun'], 'The Sun is high in the sky at noon.',
    ['Yes! When our side turns away from the Sun, it is night.', 'Right! It is noon when your side of Earth faces the Sun.']
  ),
  'sp-planets': ask(
    'Which planet won the race around the Sun?', ['Mercury', 'Jupiter', 'Saturn'], 'It is the one closest to the Sun.',
    'About how many Earth years did Jupiter need for one lap?', ['About 12', 'About 1', 'About 100', 'Less than 1'], 'It is the number of months in a year.',
    ['Yes! Mercury is closest to the Sun, and it goes around the fastest.', 'Right! Jupiter takes about 12 Earth years to orbit the Sun once.']
  ),
  'sp-moon': ask(
    'What hid the Sun when you lined them up?', ['The Moon', 'A cloud', 'A star'], 'You slid it around Earth.',
    'Why don’t we get a solar eclipse every month?', ['The Moon’s orbit is tilted', 'The Moon disappears', 'The Sun moves away', 'Earth stops spinning'], 'The Moon usually passes a little above or below the line.',
    ['Yes! The Moon can hide the Sun. That is a solar eclipse.', 'Right! The tilt means the three rarely line up exactly.']
  ),
  'sp-gravity': ask(
    'Where did you jump higher: on Earth or on the Moon?', ['On the Moon', 'On Earth', 'The same'], 'The Moon pulls on you less.',
    'What happened when you launched the ship sideways at just the right speed?', ['It went into orbit', 'It stopped in the air', 'It fell straight down', 'It turned around'], 'It kept falling, but it kept missing Earth.',
    ['Yes! The Moon’s gravity is weaker, so you jump higher.', 'Right! At the right speed, the ship falls all the way around Earth. That is an orbit.']
  ),
  'oc-zones': ask(
    'What happened to the light as you went down?', ['It went away', 'It got brighter', 'It turned pink'], 'You had to turn on the sub’s light!',
    'You passed 1,000 meters in the sub. What was the sunlight like?', ['There was none', 'Bright', 'Warm and yellow', 'The same as at the top'], 'You needed the headlight.',
    ['Yes! The deeper you go, the darker it gets.', 'Right! No sunlight reaches below about 1,000 meters.']
  ),
  'oc-trench': ask(
    'What did the deep water do to the balloon?', ['Squeezed it small', 'Blew it up big', 'Turned it blue'], 'Lots of water was pushing on it.',
    'Why did the balloon shrink as you went down?', ['Water pressure squeezed it', 'It got cold and popped', 'Air leaked out', 'Fish bit it'], 'The balloon kept the same air the whole way.',
    ['Yes! Deep water squeezes very hard.', 'Right! The deeper you go, the more the water above presses in.']
  ),
  'oc-glow': ask(
    'How did the shrimp get away?', ['It made a glowing cloud', 'It ran up a tree', 'It drove a car'], 'Poof! A bright surprise.',
    'How did the hatchetfish make its shadow disappear?', ['It matched its belly glow to the light above', 'It turned off all its lights', 'It swam faster', 'It hid behind a rock'], 'Too bright or too dim did not work.',
    ['Yes! A glowing cloud helped the shrimp get away.', 'Right! When the belly glow matches the light above, a hunter below can’t see the shadow.']
  ),
  'oc-giants': ask(
    'What did the octopus change to hide?', ['Its color', 'Its name', 'Its shoes'], 'You made it match the sand.',
    'What did you open up in the octopus’s skin to change its color?', ['Tiny color sacs', 'Tiny doors for water', 'Its hearts', 'Its eyes'], 'They stretch open and show their color.',
    ['Yes! An octopus changes color to hide.', 'Right! Thousands of tiny color sacs stretch open and shut.']
  ),
  'di-fossils': ask(
    'You left the bones with no mud. Did they become a fossil?', ['No', 'Yes', 'They became a tree'], 'Mud keeps bones safe.',
    'What had to happen quickly for the bones to become a fossil?', ['They had to be buried', 'They had to be washed', 'They had to be warmed', 'They had to be broken'], 'Compare the two choices you tried.',
    ['Yes! Without mud to cover them, the bones were lost.', 'Right! Quick burial protects bones long enough for minerals to turn them to stone.']
  ),
  'di-looks': ask(
    'When the dinosaur ran, were its footprints close together or far apart?', ['Far apart', 'Close together', 'There were none'], 'Think about your own big running steps.',
    'You find dinosaur footprints that are very far apart. What was it probably doing?', ['Running', 'Sleeping', 'Standing still', 'Walking slowly'], 'Remember how the prints changed when you sped it up.',
    ['Yes! Running makes big steps.', 'Right! Long strides are a clue to speed.']
  ),
  'di-birds': ask(
    'You built Archaeopteryx. It had wings and what in its mouth?', ['Teeth', 'A straw', 'Bubble gum'], 'Chickens don’t have them.',
    'Which body parts did Archaeopteryx have that a chicken does not?', ['Teeth and a long bony tail', 'Wings and feathers', 'Two legs', 'A wishbone'], 'Remember what you swapped to build the chicken.',
    ['Yes! Archaeopteryx had wings and teeth.', 'Right! It had wings like a bird, but teeth and a bony tail like other dinosaurs.']
  ),
  'di-asteroid': ask(
    'Did the tiny pebble hit the ground?', ['No, it burned up in the sky', 'Yes, with a big boom', 'It landed in a pond'], 'It made a streak of light.',
    'A pebble-sized space rock did almost nothing. What made the big one so deadly?', ['Its huge size', 'Its color', 'Its age', 'Its smell'], 'It was about 10 kilometers wide.',
    ['Yes! Tiny space rocks burn up high in the sky.', 'Right! A rock that big threw up enough dust and soot to dim the Sun.']
  ),
  'er-layers': ask(
    'You went to the very middle of Earth. Was it hot or cold?', ['Super hot', 'Freezing', 'Just right'], 'The deeper you dug, the hotter it got.',
    'You drilled through four layers. Which one was liquid metal?', ['The outer core', 'The mantle', 'The crust', 'The inner core'], 'It came just before the solid center.',
    ['Yes! The middle of Earth is super hot.', 'Right! The outer core is liquid iron and nickel.']
  ),
  'er-volcano': ask(
    'Which kind of magma made the biggest BOOM?', ['Sticky magma', 'Runny magma', 'Chocolate'], 'The gas bubbles got stuck in it.',
    'What two things did you need for an explosive eruption?', ['Sticky magma and lots of gas', 'Runny magma and little gas', 'Cold water and sand', 'Runny magma and rain'], 'The gas has to get trapped.',
    ['Yes! Gas gets stuck in sticky magma, and then boom!', 'Right! Sticky magma traps gas until it bursts out.']
  ),
  'er-rocks': ask(
    'You cooled the hot magma. What did you get?', ['Hard rock', 'Soup', 'Water'], 'It got cold and hard.',
    'What did you have to make first to get a sedimentary rock?', ['Sediment, like sand', 'Magma', 'Marble', 'Crystals'], 'You had to break a rock down.',
    ['Yes! Cooled magma turns into hard rock.', 'Right! Rock breaks into sediment, and then layers of it press together.']
  ),
  'er-quakes': ask(
    'The two plates were stuck. What happened when they slipped?', ['The ground shook', 'It snowed', 'The Sun came out'], 'It is called an earthquake.',
    'You pushed and pushed, and nothing moved. Then suddenly it did. What was building up?', ['Stress', 'Heat from the Sun', 'Water', 'Sand'], 'It is like bending a stick until it snaps.',
    ['Yes! When stuck plates slip, the ground shakes.', 'Right! Stress builds while the plates are stuck, and it is let go in an earthquake.']
  ),
  'tl-microbes': ask(
    'Where did the germs grow slower?', ['In the fridge', 'On the warm counter', 'They never grew'], 'Brrr!',
    'Why did the bacteria on the warm counter reach such a big number?', ['They kept doubling', 'New ones flew in', 'They got bigger', 'They never stopped eating soap'], '1, 2, 4, 8, 16...',
    ['Yes! Cold slows germs down.', 'Right! When it is warm, bacteria can split in two again and again. Cold slows that down.']
  ),
  'tl-tardigrades': ask(
    'How did the water bear get ready for space?', ['It dried into a tiny ball', 'It put on a helmet', 'It ate a big lunch'], 'It curled up.',
    'You brought the tardigrade home from space. What did it need to wake up?', ['Water', 'Food', 'Light', 'Heat'], 'It is what the tun had lost.',
    ['Yes! A dried-up ball is a tardigrade’s toughest shape.', 'Right! Water can bring a dried tun back to life.']
  ),
  'tl-skin': ask(
    'You followed the gold skin cell. Where did it go at the end?', ['It flaked off the top', 'Into the tummy', 'It stayed at the bottom'], 'Old skin comes off in tiny bits.',
    'What got into the skin when there was a cut?', ['Germs', 'New skin cells', 'Hair', 'Nothing'], 'That is why you washed it and covered it.',
    ['Yes! New skin moves up, and old skin flakes off.', 'Right! A cut opens the door to germs, so clean it and cover it.']
  ),
  'as-echo': ask(
    'You moved the thing far away. Did the echo come back faster or slower?', ['Slower', 'Faster', 'It never came'], 'It had a longer trip.',
    'Did the echo come back faster in air or in water?', ['In water', 'In air', 'They were the same', 'Neither came back'], 'Think of the bat and the dolphin.',
    ['Yes! A far-away thing takes longer to echo.', 'Right! Sound travels more than four times faster in seawater than in air.']
  ),
  'as-senses': ask(
    'What did you find with the snake goggles?', ['A warm mouse', 'A cold rock', 'A flower'], 'The goggles could see heat.',
    'What can a pit viper sense that helps it find a mouse in the dark?', ['Heat', 'Ultraviolet light', 'Electricity', 'Magnetism'], 'The mouse’s body is warm.',
    ['Yes! Some snakes can feel the warmth of a mouse.', 'Right! Pit vipers sense body heat.']
  ),
  'as-migrate': ask(
    'Where did you take the butterfly for the winter?', ['Mexico', 'The North Pole', 'The Moon'], 'It is warmer there.',
    'Why does the Arctic tern see so much daylight?', ['It spends summer near both poles', 'It flies above the clouds', 'It never sleeps', 'It follows street lights'], 'Summer days near the poles are very, very long.',
    ['Yes! Monarch butterflies spend the winter in Mexico.', 'Right! It gets the Arctic summer and then the Antarctic summer, with very long days in both.']
  ),
  'ex-hotcold': ask(
    'How did the purple penguin get warm?', ['It got a turn in the middle', 'It put on a coat', 'It sat by a fire'], 'The penguins shuffled.',
    'What did you find living in the near-boiling spring?', ['Heat-loving microbes', 'Penguins', 'People', 'Polar bears'], 'They are called thermophiles.',
    ['Yes! Penguins take turns in the warm middle.', 'Right! Thermophiles thrive in water that would be far too hot for us.']
  ),
  'ex-tallest': ask(
    'You went up, up, up. Was there more air or less air?', ['Less air', 'More air', 'The same'], 'High air is thin.',
    'What did you find when you drained the ocean?', ['Most of Mauna Kea was underwater', 'Everest was underwater', 'Mauna Kea was tiny', 'There was no seafloor'], 'A mountain in Hawaii was hiding.',
    ['Yes! The air gets thin up high.', 'Right! From its base to its peak, Mauna Kea is taller than Everest.']
  ),
  'ex-weather': ask(
    'Which place filled up the rain tube?', ['Mawsynram', 'The Atacama Desert', 'Antarctica'], 'It is in India, and it rains and rains.',
    'Antarctica is covered in ice. So why did it count as a desert?', ['It gets very little new rain or snow', 'It is very hot', 'It has lots of sand', 'Nothing lives there'], 'Look at how little was in the gauge.',
    ['Yes! Mawsynram is one of the rainiest places on Earth.', 'Right! A desert is any place that gets very little rain or snow.']
  ),
  'bs-illusions': ask(
    'You looked inside the eye. Which way up was the candle?', ['Upside down', 'The right way up', 'Sideways'], 'Your brain flips it for you.',
    'The dot disappeared when it landed on one spot in your eye. What is that spot called?', ['The blind spot', 'The pupil', 'The bright spot', 'The lens'], 'There are no light sensors there.',
    ['Yes! The picture in your eye is upside down.', 'Right! Your blind spot has no light sensors, because the optic nerve leaves the eye there.']
  ),
  'bs-taste': ask(
    'You pinched the nose. Could you still taste strawberry?', ['No, just sweet', 'Yes, very strong', 'It tasted like soup'], 'Your nose helps you taste.',
    'With your nose pinched, two different candies tasted the same. Why?', ['Your tongue could only tell sweet and a little sour', 'They were the same candy', 'Your tongue fell asleep', 'Candy has no taste'], 'What was missing was the smell.',
    ['Yes! Your tongue tastes sweet, and your nose tells you it is strawberry.', 'Right! Much of flavor comes from smell, not the tongue.']
  ),
  'bs-dreams': ask(
    'How could you tell the kid was dreaming?', ['The eyes were moving', 'The lamp was on', 'The feet were running'], 'You watched under the eyelids.',
    'Which part of the night had big, slow brain waves?', ['Deep sleep', 'REM sleep', 'Being awake', 'Brushing your teeth'], 'It is also when growth hormone is released.',
    ['Yes! Eyes zip around when you dream.', 'Right! Deep sleep has big, slow waves, and dreams mostly come in REM sleep.']
  ),
};

export function getSimQuestion(lessonId: string): QuizQuestion | undefined {
  const spec = SIM_QUESTIONS[lessonId];
  return spec && toQuestion(spec, `${lessonId}-sim-q`, `${lessonId}-sim`);
}
