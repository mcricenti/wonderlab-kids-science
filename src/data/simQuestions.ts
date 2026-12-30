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

  'fm-push': ask(
    'You gave the box a giant push. Where did it slide the farthest?', ['On the ice', 'On the carpet', 'On the wood'], 'It was the slippery one.',
    'You gave the same push on ice and on carpet. Why did the box stop sooner on carpet?', ['Carpet makes more friction', 'Carpet makes the box heavier', 'Ice pushes the box along', 'The push was smaller'], 'What was rubbing on the box?',
    ['Yes! Ice hardly rubs at all.', 'Right! More friction stops the box sooner.']
  ),
  'fm-ramps': ask(
    'The big ball and the marble raced down the ramp. Who won?', ['It was a tie', 'The big ball', 'The marble'], 'Did you see them cross together?',
    'On Earth the hammer landed first. On the Moon it was a tie. What made the difference?', ['Air', 'The hammer’s weight', 'The color of the ground', 'The time of day'], 'Earth has it, and the Moon doesn’t.',
    ['Yes! A tie! Big and small solid balls roll together.', 'Right! Air slowed the feather on Earth. The Moon has no air.']
  ),
  'fm-levers': ask(
    'You lifted the giant rock. Where did you slide the fulcrum?', ['Close to the rock', 'Close to your hands', 'Up in the sky'], 'You needed a long side to push on.',
    'The rock wouldn’t move with the fulcrum in the middle. How did you fix it?', ['Moved the fulcrum closer to the rock', 'Moved the fulcrum closer to your hands', 'Took the fulcrum away', 'Pushed on the rock'], 'It made your side of the lever longer.',
    ['Yes! Then your side is long, and your push gets stronger.', 'Right! A longer arm on your side multiplies your push.']
  ),
  'fm-wheels': ask(
    'When was the piano easier to lift: with 1 rope or with 4 ropes?', ['With 4 ropes', 'With 1 rope', 'The same'], 'More ropes share the work.',
    'Four ropes let you lift the piano with a quarter of the pull. What did you have to do more of?', ['Pull more rope', 'Pull harder', 'Lift it higher', 'Push the piano'], 'Remember the pile of rope on the ground.',
    ['Yes! Four ropes share the piano.', 'Right! Less force, but four times as much rope.']
  ),
  'me-poles': ask(
    'You flipped one magnet. Did they snap together or push apart?', ['Push apart', 'Snap together', 'Nothing'], 'The two ends were the same.',
    'You cut a magnet in half. How many poles did each piece have?', ['2', '1', '0', '4'], 'Look for the N and the S.',
    ['Yes! Two ends that match push each other away.', 'Right! Every piece still has a north and a south pole.']
  ),
  'me-earth': ask(
    'You made the Sun’s wind stormy. What did you see near the poles?', ['Glowing green lights', 'Snowmen', 'Rainbows'], 'They are called auroras.',
    'You took a compass back 800,000 years. Which way did it point?', ['South', 'North', 'Up', 'It just spun'], 'Earth’s poles were swapped.',
    ['Yes! Auroras glow near the poles.', 'Right! Before the last flip, a compass would have pointed south.']
  ),
  'me-static': ask(
    'How did you make the balloon stick to the wall?', ['Rubbed it on hair', 'Used tape', 'Got it wet'], 'Rub, rub, rub!',
    'What jumped to the doorknob when you got zapped?', ['Electrons', 'Water', 'Air bubbles', 'Magnets'], 'You collected them by shuffling on the rug.',
    ['Yes! Rubbing gave the balloon extra electrons.', 'Right! Extra electrons jumped all at once in a tiny spark.']
  ),
  'me-circuits': ask(
    'You put a paper clip in the gap. What did the bulb do?', ['It lit up', 'It stayed dark', 'It popped'], 'Metal lets electricity through.',
    'The switch was on, but a wood stick was in the gap. Why was the bulb dark?', ['Wood blocks electricity', 'The bulb was broken', 'The battery was empty', 'Wood is too heavy'], 'There’s a word for materials like wood and rubber.',
    ['Yes! The loop was complete.', 'Right! Wood is an insulator, so the loop was broken.']
  ),
  'ls-shadows': ask(
    'You moved the puppet close to the flashlight. What did the shadow do?', ['It got bigger', 'It got smaller', 'It turned pink'], 'ROAR!',
    'Outside, when was the shadow the shortest?', ['At noon', 'Early in the morning', 'Late in the day', 'At night'], 'It’s when the Sun was highest.',
    ['Yes! Close to the light means a giant shadow.', 'Right! A high Sun makes a short shadow.']
  ),
  'ls-rainbow': ask(
    'You mixed red, green, and blue light. What color did you get?', ['White', 'Brown', 'Black'], 'It was very bright.',
    'You put a red apple under green light. Why did it look nearly black?', ['There was no red light for it to reflect', 'The apple was rotten', 'Green light turned it off', 'The light was too bright'], 'An apple looks red because of the light it bounces.',
    ['Yes! All three lights together make white.', 'Right! A red apple can only reflect red if there’s red in the light.']
  ),
  'ls-mirrors': ask(
    'You poured water in the glass. How did the straw look?', ['Broken', 'Invisible', 'Longer than the table'], 'It was a trick of the light.',
    'To see clearly, where did the light have to meet inside the eye?', ['On the back wall, the retina', 'In front of the retina', 'Behind the eye', 'On the lens'], 'Too soon or too late was blurry.',
    ['Yes! Light bends when it leaves water.', 'Right! When the light meets on the retina, the picture is sharp.']
  ),
  'ls-sound': ask(
    'You took all the air out of the jar. Could you hear the bell?', ['No', 'Yes, very loud', 'Yes, a little song'], 'Shhh...',
    'How did you make the highest note on the string?', ['Made it short and tight', 'Made it long and loose', 'Made it long and tight', 'Plucked it slowly'], 'You wanted the fastest vibrations.',
    ['Yes! No air means no sound.', 'Right! Short, tight strings vibrate fastest.']
  ),
  'mk-states': ask(
    'You put the gas in the big tank. What did it do?', ['Filled the whole tank', 'Sat on the bottom', 'Kept its shape'], 'The bits zipped everywhere.',
    'You warmed up the solid. What happened to its particles?', ['They jiggled faster', 'They got bigger', 'They stopped moving', 'They disappeared'], 'Heat gives them more energy.',
    ['Yes! A gas spreads out to fill all the space.', 'Right! Warmer means faster particles.']
  ),
  'mk-melt': ask(
    'You added heat to the ice. What did it turn into?', ['Water', 'Sand', 'A rock'], 'It melted!',
    'The thermometer stopped at 0°C for a while, even with heat. What was the heat doing?', ['Melting the ice', 'Leaking out of the bottom', 'Making more ice', 'Nothing'], 'Watch what was floating in the pot.',
    ['Yes! Warm ice melts into water.', 'Right! Until the ice is gone, the heat goes into melting.']
  ),
  'mk-mix': ask(
    'The salty water dried up. What was left in the glass?', ['Salt', 'Nothing', 'Sugar'], 'It was hiding in the water.',
    'You stirred sand into water. How could you tell it didn’t dissolve?', ['It settled back on the bottom', 'The water boiled', 'It turned into a gas', 'It floated away'], 'Compare it with the sugar.',
    ['Yes! The water left, but the salt stayed behind.', 'Right! Dissolved things stay spread out. Sand sinks again.']
  ),
  'mk-fizz': ask(
    'What two things made the volcano fizz?', ['Baking soda and vinegar', 'Sand and water', 'Milk and cookies'], 'You poured them in.',
    'You used lots of vinegar and only a little baking soda. Why did the fizzing stop?', ['The baking soda ran out', 'The vinegar ran out', 'The volcano got cold', 'It got too heavy'], 'Which one did you have less of?',
    ['Yes! They make a gas, and the gas makes bubbles.', 'Right! When one ingredient runs out, the reaction stops.']
  ),
  'wx-cycle': ask(
    'What made the water float up out of the sea?', ['The Sun', 'A fish', 'The Moon'], 'You turned it up strong.',
    'You turned the Sun all the way off. What happened to the drop’s trip?', ['It stayed stuck in the sea', 'It went faster', 'It turned into snow', 'It went straight to the river'], 'Evaporation needs energy.',
    ['Yes! The Sun’s warmth turns water into a gas.', 'Right! With no heat from the Sun, almost no water evaporates.']
  ),
  'wx-clouds': ask(
    'How many arms did the snowflake have?', ['6', '2', '10'], 'It’s one more than the fingers on one hand.',
    'You lifted warm air up high. Why did a cloud form?', ['The air cooled, and its water vapor turned into drops', 'The air got hotter', 'The dust melted', 'The Sun made it'], 'Watch the thermometer as it went up.',
    ['Yes! Snowflakes have six sides or arms.', 'Right! Cool air makes water vapor condense into droplets.']
  ),
  'wx-storms': ask(
    'What came first: the flash or the boom?', ['The flash', 'The boom', 'The rainbow'], 'Light is super fast.',
    'The boom came 15 seconds after the flash. About how many miles away was the storm?', ['3', '15', '1', '30'], 'Divide by 5.',
    ['Yes! Light gets to you before the sound does.', 'Right! 15 ÷ 5 = 3 miles.']
  ),
  'wx-seasons': ask(
    'It was winter here in the north. What season was it in Australia?', ['Summer', 'Winter', 'Fall'], 'It’s the opposite!',
    'On a sunny day at the beach, which way did the wind blow near the ground?', ['From the sea to the land', 'From the land to the sea', 'Straight down', 'It didn’t blow'], 'Warm air rose over the hot sand.',
    ['Yes! Australia has the opposite season.', 'Right! Cool sea air slides in to replace the warm air that rises.']
  ),
  'pl-seed': ask(
    'The bean had no water for two weeks. Did it grow?', ['No', 'Yes, very tall', 'It turned into a flower'], 'It was still asleep.',
    'You planted the bean upside down. What did the root do?', ['It turned and grew down', 'It grew up into the air', 'It didn’t grow', 'It grew in a circle forever'], 'Plants can sense gravity.',
    ['Yes! A seed needs water to wake up.', 'Right! Roots grow down, whichever way the seed lands.']
  ),
  'pl-roots': ask(
    'The celery stood in red water. What happened to its leaves?', ['They turned red', 'They fell off', 'They turned blue'], 'The water climbed all the way up.',
    'You closed the pores in the leaves. Why did the water almost stop climbing?', ['No water was leaving the leaves to pull more up', 'The roots fell off', 'The water froze', 'The stem got shorter'], 'What pulls the water up?',
    ['Yes! Tiny tubes carried the red water up.', 'Right! Water leaving the leaves is what pulls more water up.']
  ),
  'pl-sun': ask(
    'You turned off the light. Could the leaf still make sugar?', ['No', 'Yes, lots', 'Only on Sundays'], 'It needs sunshine to cook.',
    'You gave the leaf full sun but no water. How much sugar did it make?', ['None', 'Twice as much', 'The most', 'Half as much'], 'Every ingredient matters.',
    ['Yes! No light, no food.', 'Right! Without water, photosynthesis stops, even in full sun.']
  ),
  'pl-pollen': ask(
    'The bee brought apple dust to the apple flower. What grew?', ['An apple', 'A rose', 'A bee'], 'Crunch!',
    'The bee carried rose pollen to the apple blossom. Why didn’t it help?', ['A flower needs pollen from its own kind', 'The bee was too tired', 'Rose pollen is too heavy', 'Apple blossoms don’t use pollen'], 'What finally worked?',
    ['Yes! The flower turned into an apple.', 'Right! Apple blossoms need apple pollen.']
  ),
  'ah-camo': ask(
    'You made the moth match the tree. Did the bird find it?', ['No', 'Yes', 'It found a cookie'], 'It was hidden!',
    'A white arctic fox stood on bare summer ground. What was the problem?', ['It was easy to spot', 'It was too cold', 'It was too slow', 'It turned invisible'], 'What color was the ground?',
    ['Yes! Matching keeps the moth safe.', 'Right! White only hides a fox when there’s snow.']
  ),
  'ah-foodweb': ask(
    'You took all the otters away. What ate up the kelp?', ['Sea urchins', 'Fish', 'Birds'], 'They are purple and spiky.',
    'The grass started with 10,000 units of energy. About how many reached the owl?', ['10', '5,000', '10,000', '1,000'], 'Take away 90% at each of three steps.',
    ['Yes! With no otters, the urchins eat the kelp.', 'Right! About a tenth is passed on each time: 1,000, then 100, then 10.']
  ),
  'ah-winter': ask(
    'It was January. Was the groundhog’s heart fast or slow?', ['Super slow', 'Super fast', 'It was singing'], 'It was sleeping deeply.',
    'In January, how was the bear different from the groundhog?', ['The bear’s body stayed warm', 'The bear’s heart stopped', 'The bear was wide awake', 'The bear was frozen'], 'Compare their thermometers.',
    ['Yes! Only about 5 beats a minute.', 'Right! The groundhog cools almost to freezing, but a bear stays fairly warm.']
  ),
  'ah-warm': ask(
    'In the cold night, who stayed warm: the lizard or the mouse?', ['The mouse', 'The lizard', 'Both'], 'It makes its own heat.',
    'The lizard was getting too hot in the afternoon Sun. What helped it cool down?', ['Going into the burrow', 'Sweating', 'Growing fur', 'Eating more'], 'It has to move to change its temperature.',
    ['Yes! A mouse makes its own heat.', 'Right! A lizard controls its heat by moving.']
  ),
  'ah-morph': ask(
    'What did the caterpillar turn into before it was a butterfly?', ['A chrysalis', 'A grasshopper', 'An egg'], 'It was green and hung from a branch.',
    'Which stage did the grasshopper skip that the butterfly had?', ['The pupa', 'The egg', 'The adult', 'It skipped nothing'], 'It’s the chrysalis stage.',
    ['Yes! Big changes happened inside.', 'Right! Grasshoppers go from egg to nymph to adult.']
  ),
};

export function getSimQuestion(lessonId: string): QuizQuestion | undefined {
  const spec = SIM_QUESTIONS[lessonId];
  return spec && toQuestion(spec, `${lessonId}-sim-q`, `${lessonId}-sim`);
}
