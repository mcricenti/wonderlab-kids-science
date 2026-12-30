import type { Segment } from '../../types/science';
import { at, buildLesson, type LessonSpec } from './build';

const SEG = 'forces-motion-machines';

export const FORCES_LESSONS: LessonSpec[] = [
  /* 1. PUSHES, PULLS & FRICTION ---------------------------------------------- */
  {
    id: 'fm-push',
    title: 'Pushes, Pulls & Friction',
    subtitle: at('Slide, stop, and grip!', 'Forces, slippery ice, and the rubbing that slows everything down'),
    emoji: '🛷',
    palette: 'orange',
    sticker: { title: 'Force Finder', description: 'Pushed, pulled, and beat friction!' },
    slides: [
      {
        title: at('Push and Pull', 'What Is a Force?'),
        narration: at(
          'A force is a push or a pull. You push a swing. You pull a wagon. Forces make things start, stop, and turn!',
          'A force is a push or a pull. Forces can start something moving, speed it up, slow it down, or change its direction. Kicking a ball, opening a door, and squeezing clay all take a force.'
        ),
        scienceWord: {
          term: 'Force',
          pronunciation: 'FORSS',
          meaning: at('A push or a pull.', 'A push or a pull that can change how something moves.'),
        },
        tryItNow: at(
          'Push your hands together hard. Now hook your fingers and pull. You just made two forces!',
          'Press your palms together, then hook your fingers and pull. Feel how a push and a pull go in opposite directions.'
        ),
      },
      {
        title: at('Friction Slows Things Down', 'Friction: The Rubbing Force'),
        narration: at(
          'Roll a ball on the grass and it stops. Why? The grass rubs on the ball. That rubbing is called friction, and it slows things down!',
          'When two surfaces rub, friction pushes against the motion and slows it down. Without friction or anything else in its way, a sliding object would just keep going at the same speed!'
        ),
        scienceWord: {
          term: 'Friction',
          pronunciation: 'FRIK-shun',
          meaning: at('Rubbing that slows things down.', 'A force between two touching surfaces that works against sliding.'),
        },
        tryItNow: at(
          'Rub your hands together fast. Do they feel warm? That is friction!',
          'Rub your palms together quickly for ten seconds. Friction turns some of your motion into heat.'
        ),
      },
      {
        title: at('Slippery Ice', 'Why Ice Is So Slippery'),
        narration: at(
          'Ice has very little friction, so sleds and skates zoom! The top of the ice is covered by a super thin, wet, slippery layer.',
          'Ice has very low friction. Even well below freezing, the very top of the ice is a super thin, liquid-like layer. It works like oil, so skates and hockey pucks glide a long way.'
        ),
        whoaFact: at('Oil makes bike chains slippery on purpose!', 'People put oil on bike chains and engines to cut friction, so the parts slide easily and don’t wear out as fast.'),
      },
      {
        title: at('Friction Helps Us Too', 'Good Grip'),
        narration: at(
          'We need friction too! Bumpy shoe bottoms grip the ground so you don’t slip. Bike brakes squeeze the wheel to make you stop.',
          'Friction is useful too. Rubber shoe soles grip the ground so you can walk, and bike brakes press on the wheel to stop you. On a floor with no friction, your feet would just slide!'
        ),
      },
    ],
    labPrompt: at('Tap each one to find the force!', 'Discover each force, then order the floors from most slippery to most grippy.'),
    lab: {
      title: 'Force Hunt',
      items: [
        { id: 'swing', emoji: '🤾', name: 'Throwing a Ball', fact: at('Your arm gives the ball a big push!', 'Your arm pushes the ball, and that force speeds it up.') },
        { id: 'carpet', emoji: '🧶', name: 'Thick Carpet', fact: at('Carpet rubs a lot. Toy cars stop fast!', 'A rough, fuzzy surface makes lots of friction, so things stop quickly.') },
        { id: 'ice', emoji: '🧊', name: 'Ice', fact: at('Ice is super slippery!', 'A thin, liquid-like layer on top keeps friction very low.') },
        { id: 'shoe', emoji: '👟', name: 'Sneaker Sole', fact: at('Rubber bumps grip the ground.', 'Rubber grips the floor, so your foot pushes you forward instead of slipping.') },
        { id: 'wood', emoji: '🪵', name: 'Wood Floor', fact: at('Socks can slide here a little.', 'Smooth wood has more friction than ice but less than carpet.') },
      ],
      sort: {
        prompt: at('Go from the most slippery to the most grippy!', 'Order the surfaces from least friction to most friction for a sliding box.'),
        order: ['ice', 'wood', 'carpet'],
        firstLabel: 'Slippery',
        lastLabel: 'Grippy',
      },
    },
    facts: [
      {
        key: 'force',
        emoji: '👐',
        title: 'What a Force Is',
        summary: at('A force is a push or a pull.', 'A force is a push or a pull that can change how something moves.'),
        prompt: at('What is a force?', 'What do scientists call a push or a pull?'),
        little: ['A push or a pull', 'A kind of food', 'A color'],
        big: ['A force', 'A fossil', 'A shadow', 'A machine'],
        hint: at('You do it to a swing or a wagon.', 'It starts with F.'),
        explanation: at('Yes! A force is a push or a pull.', 'Right! Every push or pull is a force.'),
      },
      {
        key: 'friction',
        emoji: '🧶',
        title: 'Friction',
        summary: at('Friction is rubbing that slows things down.', 'Friction is a force between touching surfaces that works against sliding.'),
        prompt: at('What makes a rolling ball slow down on the grass?', 'Which force slows a box sliding across the floor?'),
        little: ['Friction', 'Magic', 'The Moon'],
        big: ['Friction', 'Magnetism', 'Lightning', 'Gravity from the Moon'],
        hint: at('It is a rubbing force.', 'It happens when two surfaces rub.'),
        explanation: at('Yes! Friction rubs and slows it down.', 'Correct! Friction works against the sliding.'),
      },
      {
        key: 'ice',
        emoji: '🧊',
        title: 'Slippery Ice',
        summary: at('Ice is slippery because it has a thin wet layer on top.', 'Ice has very low friction because its surface has a super thin, liquid-like layer.'),
        prompt: at('Would a sled slide farther on ice or on grass?', 'Why is ice so slippery?'),
        little: ['On ice', 'On grass', 'The same'],
        big: ['It has a super thin, liquid-like layer on top', 'It is made of glass', 'It is magnetic', 'It is always melting into puddles'],
        hint: at('Where do people skate?', 'Think about the very top of the ice.'),
        explanation: at('Yes! Ice has very little friction.', 'Right! That thin layer works like oil and cuts friction.'),
      },
      {
        key: 'grip',
        emoji: '👟',
        title: 'Helpful Friction',
        summary: at('Friction helps your shoes grip and your bike stop.', 'Friction lets shoes grip the ground and lets brakes stop a bike.'),
        prompt: at('Why do sneakers have bumpy rubber bottoms?', 'How does friction help you walk?'),
        little: ['To grip the ground', 'To smell nice', 'To make noise'],
        big: ['It lets your shoes grip the ground', 'It makes you lighter', 'It pulls you up', 'It cools your feet'],
        hint: at('So you don’t slip!', 'What would happen on a floor with no friction?'),
        explanation: at('Yes! Bumpy rubber helps you grip.', 'Correct! Without friction, your feet would just slip.'),
      },
    ],
  },

  /* 2. GRAVITY & RAMPS ------------------------------------------------------- */
  {
    id: 'fm-ramps',
    title: 'Gravity & Rolling Ramps',
    subtitle: at('Race balls down a hill!', 'Falling, rolling, and how a ramp makes lifting easier'),
    emoji: '🎳',
    palette: 'amber',
    sticker: { title: 'Ramp Racer', description: 'Raced down ramps with gravity!' },
    slides: [
      {
        title: at('Gravity Pulls Down', 'Gravity Never Takes a Break'),
        narration: at(
          'Drop a ball and it falls down. Every time! Gravity is pulling it toward the ground.',
          'Gravity is a force that pulls things toward the center of Earth. It pulls on you all the time, even when you sit still. That is why what goes up comes back down.'
        ),
        tryItNow: at(
          'Drop a sock and a soft toy at the same time. Which one lands first?',
          'Drop a crumpled piece of paper and an eraser from the same height. Listen: do they land together?'
        ),
      },
      {
        title: at('Heavy and Light Fall Together', 'The Hammer and the Feather'),
        narration: at(
          'An astronaut on the Moon dropped a hammer and a feather. They landed at the same time! There is no air there to slow the feather down.',
          'In 1971, Apollo 15 astronaut David Scott dropped a hammer and a feather on the Moon. They landed together! Gravity speeds up heavy and light things the same way. On Earth, air slows the feather.'
        ),
      },
      {
        title: at('Steeper Means Faster', 'Steep Hills, Fast Rides'),
        narration: at(
          'A ball rolls slowly down a small hill and zooms down a steep hill. Steeper means faster!',
          'On a ramp, gravity still pulls straight down, but the ramp turns part of that pull into a roll. The steeper the ramp, the more of the pull speeds you up, and the higher you start, the faster you finish.'
        ),
        whoaFact: at(
          'A big solid ball and a tiny solid ball tie in a ramp race!',
          'A solid bowling ball and a solid marble should tie in a ramp race. For solid balls, size and weight don’t change the speed.'
        ),
      },
      {
        title: at('Ramps Make Lifting Easier', 'The Ramp Is a Simple Machine'),
        narration: at(
          'Lifting a heavy box is hard. Pushing it up a ramp is easier! You go a longer way, but you push less.',
          'A ramp is a simple machine called an inclined plane. A ramp twice as long as it is high lets you push with about half the force, but you push for twice the distance. (Friction adds a little extra work.)'
        ),
        scienceWord: {
          term: 'Inclined plane',
          pronunciation: 'in-KLYND playn',
          meaning: at('A ramp!', 'A flat surface with one end higher than the other, like a ramp.'),
        },
      },
    ],
    labPrompt: at('Tap each one to see gravity at work!', 'Discover how gravity and ramps show up all around you.'),
    lab: {
      title: 'Down and Up',
      items: [
        { id: 'apple', emoji: '🍎', name: 'Falling Apple', fact: at('Gravity pulls it to the ground.', 'Gravity pulls it toward the center of Earth.') },
        { id: 'feather', emoji: '🪶', name: 'Feather on the Moon', fact: at('It falls as fast as a hammer!', 'With no air to slow it, it lands with the hammer.') },
        { id: 'slide', emoji: '🛝', name: 'Steep Slide', fact: at('Steeper slides are faster!', 'The steeper the slide, the more gravity speeds you up.') },
        { id: 'ramp', emoji: '🚚', name: 'Truck Ramp', fact: at('Pushing up a ramp is easier than lifting.', 'A longer ramp means less force over more distance.') },
        { id: 'chair', emoji: '♿', name: 'Wheelchair Ramp', fact: at('A gentle ramp makes going up easier.', 'A long, gentle ramp keeps the push small.') },
      ],
    },
    facts: [
      {
        key: 'gravity',
        emoji: '🍎',
        title: 'Gravity Pulls Down',
        summary: at('Gravity pulls everything toward the ground.', 'Gravity pulls things toward the center of Earth, all the time.'),
        prompt: at('What pulls a ball down to the ground?', 'Which force makes a dropped ball fall?'),
        little: ['Gravity', 'Wind', 'Sunshine'],
        big: ['Gravity', 'Friction', 'Magnetism', 'Static electricity'],
        hint: at('It starts with G.', 'It pulls toward the center of Earth.'),
        explanation: at('Yes! Gravity pulls it down.', 'Right! Gravity pulls it toward the center of Earth.'),
      },
      {
        key: 'hammer',
        emoji: '🪶',
        title: 'Hammer and Feather',
        summary: at('On the Moon, a hammer and a feather land together.', 'With no air in the way, heavy and light things fall together, as Apollo 15 showed on the Moon.'),
        prompt: at('An astronaut dropped a hammer and a feather on the Moon. Which landed first?', 'Why did the hammer and feather land together on the Moon?'),
        little: ['They landed together', 'The hammer', 'The feather'],
        big: ['There was no air to slow the feather', 'The feather was made of metal', 'The hammer was fake', 'The Moon has no gravity'],
        hint: at('There is no air on the Moon.', 'What slows a feather on Earth?'),
        explanation: at('Yes! They landed at the same time.', 'Correct! Without air, gravity speeds both up the same way.'),
      },
      {
        key: 'steep',
        emoji: '🛝',
        title: 'Steeper Is Faster',
        summary: at('A ball goes faster down a steeper hill.', 'The steeper the ramp, the more gravity speeds up what rolls down it.'),
        prompt: at('Which hill makes a ball roll faster?', 'How can you make a ball speed up more on a ramp?'),
        little: ['The steep hill', 'The flat floor', 'The tiny bump'],
        big: ['Make the ramp steeper', 'Make the ramp flatter', 'Paint the ball red', 'Whisper to the ball'],
        hint: at('Think of a big slide.', 'Change the angle.'),
        explanation: at('Yes! Steeper means faster.', 'Right! A steeper ramp lets gravity speed the ball up more.'),
      },
      {
        key: 'ramp',
        emoji: '🚚',
        title: 'Ramps Save Force',
        summary: at('Pushing something up a ramp is easier than lifting it.', 'A ramp lets you use less force, but you push over a longer distance.'),
        prompt: at('What makes it easier to get a heavy box into a truck?', 'What do you trade when you use a ramp instead of lifting?'),
        little: ['A ramp', 'A pillow', 'A flashlight'],
        big: ['Less force, but more distance', 'Less force and less distance', 'More force, but less distance', 'Nothing, it is free'],
        hint: at('It is a flat board that slants up.', 'You push more gently, but for longer.'),
        explanation: at('Yes! A ramp makes it easier.', 'Correct! You push less hard, but farther.'),
      },
    ],
  },

  /* 3. LEVERS ---------------------------------------------------------------- */
  {
    id: 'fm-levers',
    title: 'Super Levers & Seesaws',
    subtitle: at('Lift a big rock with a stick!', 'Balance points, seesaws, and lifting heavy things'),
    emoji: '⚖️',
    palette: 'lime',
    sticker: { title: 'Lever Legend', description: 'Lifted giant rocks with a lever!' },
    slides: [
      {
        title: at('The Pivot Point', 'Meet the Lever'),
        narration: at(
          'A lever is a long, stiff bar that tips on one spot. A seesaw is a lever! The spot in the middle is called the fulcrum.',
          'A lever is a stiff bar that turns around a point called the fulcrum. Push one side down and the other side goes up. A seesaw is a lever with its fulcrum in the middle.'
        ),
        scienceWord: {
          term: 'Fulcrum',
          pronunciation: 'FULL-krum',
          meaning: at('The spot a seesaw tips on.', 'The point a lever turns around.'),
        },
      },
      {
        title: at('Long Side Wins', 'A Long Arm Means Less Force'),
        narration: at(
          'Put the fulcrum close to a big rock and push on the long end. Up goes the rock! The long side makes your push stronger.',
          'If your side of the lever is longer than the load’s side, your push is multiplied. Twice as long, twice the lift! The trade: your end has to move twice as far.'
        ),
        whoaFact: at(
          'Long ago, a man named Archimedes said he could move the whole Earth with a long enough lever!',
          'The ancient Greek thinker Archimedes is said to have boasted that with a long enough lever and a place to stand, he could move the whole Earth.'
        ),
      },
      {
        title: at('Balance the Seesaw', 'Seesaw Math'),
        narration: at(
          'A big kid and a little kid can balance! The big kid sits close to the middle, and the little kid sits far out.',
          'A seesaw balances when weight times distance matches on both sides. A kid who weighs half as much balances by sitting twice as far from the fulcrum.'
        ),
        tryItNow: at(
          'Balance a ruler on your finger. Find the spot where it doesn’t tip!',
          'Balance a ruler on a round marker. Put one coin near the end, then find where two coins balance it on the other side.'
        ),
      },
      {
        title: at('Levers Everywhere', 'Levers in Your House'),
        narration: at(
          'Scissors are two levers! A bottle opener is a lever. Even your arm is a lever, and your elbow is the spot it turns on!',
          'Scissors are a pair of levers that share one fulcrum. Bottle openers, wheelbarrows, and the claw of a hammer are levers too. Your forearm is a lever: your elbow is the fulcrum and your biceps does the pulling.'
        ),
      },
    ],
    labPrompt: at('Tap each lever!', 'Discover where the fulcrum hides in each lever.'),
    lab: {
      title: 'Lever Spotter',
      items: [
        { id: 'seesaw', emoji: '⚖️', name: 'Balance Scale', fact: at('It tips on the middle!', 'The fulcrum is right in the middle.') },
        { id: 'crowbar', emoji: '🪨', name: 'Stick Under a Rock', fact: at('A long stick can lift a big rock.', 'With the fulcrum near the rock, a small push makes a big lift.') },
        { id: 'kids', emoji: '🧒', name: 'Kids on a Seesaw', fact: at('The lighter kid sits farther out.', 'Weight times distance has to match on both sides.') },
        { id: 'scissors', emoji: '✂️', name: 'Scissors', fact: at('Two levers joined together!', 'Two levers share one fulcrum: the screw.') },
        { id: 'arm', emoji: '💪', name: 'Your Arm', fact: at('Your elbow is the turning spot.', 'Your elbow is the fulcrum, and your biceps pulls.') },
        { id: 'hammer', emoji: '🔨', name: 'Hammer Claw', fact: at('The claw pulls out nails.', 'A long handle multiplies your pull on the nail.') },
      ],
    },
    facts: [
      {
        key: 'fulcrum',
        emoji: '⚖️',
        title: 'Fulcrum',
        summary: at('The spot a seesaw tips on is the fulcrum.', 'A lever is a stiff bar that turns around a point called the fulcrum.'),
        prompt: at('What do we call the spot a seesaw tips on?', 'What is the point that a lever turns around called?'),
        little: ['The fulcrum', 'The seat', 'The handle'],
        big: ['The fulcrum', 'The friction', 'The axle', 'The magnet'],
        hint: at('It starts with “full”.', 'It starts with F, and a seesaw tips on it.'),
        explanation: at('Yes! It tips on the fulcrum.', 'Right! A lever turns around its fulcrum.'),
      },
      {
        key: 'longarm',
        emoji: '🪨',
        title: 'Long Arm, Big Lift',
        summary: at('Push on the long end of a lever to lift a heavy rock.', 'A longer arm on your side multiplies your force, but your end moves farther.'),
        prompt: at('You want to lift a big rock with a stick. Which end do you push?', 'You use a lever to lift a rock. Where should the fulcrum go to make it easiest?'),
        little: ['The long end, far from the rock', 'The end by the rock', 'The middle'],
        big: ['Close to the rock', 'Close to your hands', 'Exactly in the middle', 'On top of the rock'],
        hint: at('Long side wins!', 'You want the longest arm on your side.'),
        explanation: at('Yes! The long end makes your push stronger.', 'Correct! That gives you the long arm, so your push is multiplied.'),
      },
      {
        key: 'balance',
        emoji: '🧒',
        title: 'Balancing a Seesaw',
        summary: at('A lighter kid sits farther out to balance a heavier kid.', 'A seesaw balances when weight times distance is the same on both sides.'),
        prompt: at('A little kid and a big kid want to balance a seesaw. Where should the little kid sit?', 'A kid weighs half as much as a friend. Where should the kid sit to balance the seesaw?'),
        little: ['Far from the middle', 'Right in the middle', 'On the ground'],
        big: ['Twice as far from the fulcrum', 'Half as far from the fulcrum', 'Right on the fulcrum', 'Behind the friend'],
        hint: at('Out at the end!', 'Weight times distance has to match.'),
        explanation: at('Yes! Far out makes a little kid count more.', 'Right! Half the weight times twice the distance balances.'),
      },
      {
        key: 'everyday',
        emoji: '✂️',
        title: 'Everyday Levers',
        summary: at('Scissors are two levers, and your arm is a lever too.', 'Scissors, wheelbarrows, and your forearm are all levers.'),
        prompt: at('Scissors are made of two what?', 'Your forearm is a lever. Which joint is its fulcrum?'),
        little: ['Levers', 'Magnets', 'Balloons'],
        big: ['Your elbow', 'Your knee', 'Your wrist', 'Your shoulder blade'],
        hint: at('They tip on a spot, like a seesaw.', 'It is where your arm bends.'),
        explanation: at('Yes! Two levers that work together.', 'Correct! Your elbow is the fulcrum.'),
      },
    ],
  },

  /* 4. WHEELS & PULLEYS ------------------------------------------------------ */
  {
    id: 'fm-wheels',
    title: 'Wheels, Axles & Pulleys',
    subtitle: at('Roll it and hoist it up!', 'Rolling instead of rubbing, and ropes that lift a piano'),
    emoji: '🏗️',
    palette: 'yellow',
    sticker: { title: 'Pulley Pro', description: 'Lifted a piano with ropes and wheels!' },
    slides: [
      {
        title: at('Rolling Beats Dragging', 'Why Wheels Work'),
        narration: at(
          'Dragging a heavy box is hard because it rubs the ground. Put wheels on it and it rolls! Wheels cut the rubbing.',
          'Dragging a box means fighting friction all the way. Wheels roll instead of sliding, which cuts friction a lot. That is why you pull a suitcase on wheels instead of dragging it.'
        ),
      },
      {
        title: at('The Rod in the Middle', 'Wheel and Axle'),
        narration: at(
          'A wheel turns on a rod called an axle. A doorknob is like a wheel, too! Turning the big knob is easier than turning the skinny rod inside.',
          'A wheel is joined to a rod called an axle, and they turn together. Turning the big wheel makes a strong twist on the small axle. Doorknobs and steering wheels use this trick.'
        ),
        scienceWord: {
          term: 'Axle',
          pronunciation: 'AK-sul',
          meaning: at('The rod in the middle of a wheel.', 'The rod that a wheel turns with or around.'),
        },
        tryItNow: at(
          'Look under a toy car. Can you find the axles?',
          'Turn a doorknob by its wide edge. Imagine turning only the thin rod inside. Which would be harder?'
        ),
      },
      {
        title: at('Pull Down, Lift Up', 'One Pulley Changes Direction'),
        narration: at(
          'A pulley is a wheel with a rope on it. Pull the rope down, and the flag goes up!',
          'A pulley is a wheel with a groove for a rope. One pulley up high doesn’t cut the force you need, but it changes its direction: you pull down, and the load goes up. Pulling down is handy because your own weight helps.'
        ),
        scienceWord: {
          term: 'Pulley',
          pronunciation: 'PULL-ee',
          meaning: at('A wheel with a rope that helps you lift.', 'A grooved wheel with a rope, used to lift or move things.'),
        },
      },
      {
        title: at('More Pulleys, Less Pull', 'Sharing the Load'),
        narration: at(
          'Use more pulleys and more ropes hold the heavy thing. Your pull gets easier, but you pull a lot more rope!',
          'Add more pulleys and more pieces of rope share the weight. With two ropes holding a load, you pull with half the force. With four, a quarter! But you have to pull two or four times as much rope.'
        ),
        whoaFact: at('Big cranes use pulleys to lift heavy things!', 'Cranes loop their cable around several pulleys, so the motor can lift loads much heavier than it could lift directly.'),
      },
    ],
    labPrompt: at('Tap each machine!', 'Discover each machine, then order the pulleys from hardest pull to easiest.'),
    lab: {
      title: 'Machine Shop',
      items: [
        { id: 'wagon', emoji: '🛒', name: 'Cart', fact: at('Wheels roll, so it is easy to push.', 'Rolling wheels cut friction with the ground.') },
        { id: 'knob', emoji: '🚪', name: 'Doorknob', fact: at('A big knob turns a skinny rod.', 'A wheel and axle: a wide knob makes a strong twist.') },
        { id: 'one', emoji: '🚩', name: '1 Rope Flagpole', fact: at('Pull down and the flag goes up!', 'One fixed pulley only changes the direction of your pull.') },
        { id: 'two', emoji: '🪢', name: '2 Ropes', fact: at('Two ropes share the weight.', 'Half the force, twice the rope.') },
        { id: 'four', emoji: '🏗️', name: '4 Rope Crane', fact: at('Four ropes make it even easier!', 'A quarter of the force, four times the rope.') },
      ],
      sort: {
        prompt: at('Go from the hardest pull to the easiest pull!', 'Order these from the hardest pull to the easiest for the same load.'),
        order: ['one', 'two', 'four'],
        firstLabel: 'Hardest pull',
        lastLabel: 'Easiest pull',
      },
    },
    facts: [
      {
        key: 'wheels',
        emoji: '🛒',
        title: 'Wheels Cut Friction',
        summary: at('Rolling on wheels is easier than dragging.', 'Wheels roll instead of sliding, which cuts friction.'),
        prompt: at('Why is it easier to move a box on wheels?', 'How do wheels make it easier to move something heavy?'),
        little: ['Wheels roll instead of rubbing', 'Wheels are pretty', 'Wheels make it lighter'],
        big: ['They cut friction by rolling', 'They make the load weigh less', 'They turn off gravity', 'They push the load by themselves'],
        hint: at('Dragging rubs the ground.', 'Think about rolling and sliding.'),
        explanation: at('Yes! Rolling means less rubbing.', 'Right! Rolling makes much less friction than sliding.'),
      },
      {
        key: 'axle',
        emoji: '🚪',
        title: 'Wheel and Axle',
        summary: at('The rod in the middle of a wheel is the axle.', 'In a wheel and axle, turning the big wheel makes a strong twist on the small axle.'),
        prompt: at('What is the rod in the middle of a wheel called?', 'A doorknob turns a thin rod. Which simple machine is it?'),
        little: ['The axle', 'The ankle', 'The spoon'],
        big: ['A wheel and axle', 'A ramp', 'A pulley', 'A seesaw'],
        hint: at('It starts with A.', 'A big round part turns a small round part.'),
        explanation: at('Yes! That rod is the axle.', 'Correct! The knob is the wheel, and the rod is the axle.'),
      },
      {
        key: 'pulley',
        emoji: '🚩',
        title: 'One Pulley',
        summary: at('With a pulley, you pull down and the load goes up.', 'One fixed pulley changes the direction of your pull, not how much force you need.'),
        prompt: at('You pull down on a flagpole’s rope. What does the flag do?', 'What does one pulley at the top of a flagpole do for you?'),
        little: ['It goes up', 'It goes down', 'It falls off'],
        big: ['It changes the direction of your pull', 'It cuts your pull in half', 'It makes the flag weigh nothing', 'It pulls by itself'],
        hint: at('The rope goes over a wheel at the top.', 'You pull down, but the flag goes up.'),
        explanation: at('Yes! Pull down, and up it goes.', 'Right! One fixed pulley only changes the direction.'),
      },
      {
        key: 'ropes',
        emoji: '🏗️',
        title: 'More Ropes, Less Pull',
        summary: at('More pulleys make lifting easier, but you pull more rope.', 'When more ropes share a load, you pull with less force but pull more rope.'),
        prompt: at('You add more pulleys. Is lifting easier or harder?', 'Four ropes share a load. How hard do you have to pull?'),
        little: ['Easier', 'Harder', 'The same'],
        big: ['About a quarter of the weight', 'The whole weight', 'Four times the weight', 'Half the weight'],
        hint: at('More ropes share the work.', 'Split the weight into four parts.'),
        explanation: at('Yes! More ropes help you lift.', 'Correct! A quarter of the force, but four times the rope.'),
      },
    ],
  },
];

export const FORCES_SEGMENT: Segment = {
  id: SEG,
  order: 10,
  title: 'Forces, Motion & Simple Machines',
  tagline: 'Push, pull, levers, pulleys, ramps, and friction fun!',
  emoji: '⚙️',
  accentHex: '#F97316',
  gradientClass: 'from-orange-500 via-amber-500 to-yellow-500',
  status: 'live',
  lessons: FORCES_LESSONS.map((spec, i) => buildLesson(SEG, i + 1, spec)),
};
