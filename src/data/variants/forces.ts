import { ask, type VariantTable } from './types';

export const FORCES_VARIANTS: VariantTable = {
  'fm-push-c-force': [
    ask(
      'You move a wagon toward you. Is that a push or a pull?', ['A pull', 'A push', 'A nap'], 'The wagon comes to you.',
      'Besides starting or stopping, what else can a force do to a moving ball?', ['Change its direction', 'Change its name', 'Make it invisible', 'Turn it into a solid'], 'Think of a soccer ball bouncing off your foot.',
      ['Yes! Bringing it toward you is a pull.', 'Right! A force can speed things up, slow them down, or turn them.']
    ),
    ask(
      'You make a swing go with your hands. What did you give it?', ['A push', 'A snack', 'A bath'], 'Your hands press on it.',
      'You open a drawer. What kind of force did you use?', ['A pull', 'A push', 'Friction', 'Magnetism'], 'The drawer comes toward you.',
      ['Yes! A push is a force.', 'Right! A pull is one kind of force.']
    ),
  ],
  'fm-push-c-friction': [
    ask(
      'Rub your hands together fast. What do they get?', ['Warm', 'Wet', 'Blue'], 'Try it!',
      'You rub your palms together and they get warm. What force is at work?', ['Friction', 'Gravity', 'Magnetism', 'Wind'], 'It is the rubbing force.',
      ['Yes! Friction makes them warm.', 'Right! Friction turns motion into heat.']
    ),
    ask(
      'Where does a toy car stop sooner: on carpet or on a smooth floor?', ['On carpet', 'On a smooth floor', 'Never'], 'Which one rubs more?',
      'If there were no friction and nothing in its way, what would a sliding puck do?', ['Keep going at the same speed', 'Stop right away', 'Slow down after a while', 'Turn around'], 'What usually slows it down is gone.',
      ['Yes! Carpet rubs more, so the car stops.', 'Right! Without friction, nothing slows it down.']
    ),
  ],
  'fm-push-c-ice': [
    ask(
      'Why do ice skates slide so well?', ['Ice is slippery', 'Skates have engines', 'Ice is sticky'], 'Whoosh!',
      'What does the thin, liquid-like layer on ice do to friction?', ['It makes friction very low', 'It makes friction very high', 'It turns friction into light', 'Nothing'], 'It works a bit like oil.',
      ['Yes! Ice is super slippery.', 'Right! Low friction means a long slide.']
    ),
    ask(
      'You slide a box on carpet and on ice. Where does it go farther?', ['On ice', 'On carpet', 'It won’t move'], 'Which has less rubbing?',
      'Why do people put oil on a bike chain?', ['To cut down friction', 'To make it heavier', 'To make it grip', 'To make it magnetic'], 'It does the same job as the slippery layer on ice.',
      ['Yes! It slides far on ice.', 'Right! Oil makes parts slide easily, like the slippery layer on ice.']
    ),
  ],
  'fm-push-c-grip': [
    ask(
      'What makes your bike stop when you squeeze the brakes?', ['Rubbing on the wheel', 'A magnet', 'Wind'], 'It is friction doing a good job!',
      'What do bike brakes use to stop the wheel?', ['Friction', 'Gravity', 'Static electricity', 'A spring in the seat'], 'They squeeze and rub.',
      ['Yes! The brakes rub, and the wheel stops.', 'Right! Brakes press on the wheel, and friction slows it.']
    ),
    ask(
      'The floor is wet. Why might you slip?', ['There is less grip', 'Your shoes are asleep', 'The floor is too hot'], 'Your shoes can’t hold on.',
      'What would happen if you tried to walk on a floor with no friction at all?', ['Your feet would slide and you’d go nowhere', 'You’d walk faster', 'You’d float up', 'You’d stick to the floor'], 'Shoes need something to push against.',
      ['Yes! Water makes it slippery, so your shoes can’t grip.', 'Right! You need friction to push off the ground.']
    ),
  ],
  'fm-ramps-c-gravity': [
    ask(
      'You throw a ball up. What brings it back down?', ['Gravity', 'A string', 'A bird'], 'It pulls everything down.',
      'Which way does gravity pull you, wherever you stand on Earth?', ['Toward the center of Earth', 'Toward the North Pole', 'Toward the Moon', 'Toward the ocean'], 'It is the way we call “down”.'
    ),
    ask(
      'You let go of a spoon. Where does it go?', ['Down', 'Up', 'Sideways'], 'Clink!',
      'Does gravity pull on you when you are sitting still?', ['Yes, all the time', 'No, only when you jump', 'Only outside', 'Only when you fall'], 'It never takes a break.',
      ['Yes! Gravity pulls it down.', 'Right! Gravity never stops pulling.']
    ),
  ],
  'fm-ramps-c-hammer': [
    ask(
      'Here on Earth, why does a feather fall slowly?', ['Air slows it down', 'It is shy', 'It wants to fly home'], 'Something is all around it.',
      'What makes a feather fall slower than a hammer on Earth?', ['Air pushing against it', 'Weaker gravity', 'Its color', 'Its smell'], 'The Moon doesn’t have any.',
      ['Yes! Air holds it back.', 'Right! Take away the air, and they fall together.']
    ),
    ask(
      'You drop a big rock and a small rock from the same height. Which lands first?', ['They land together', 'The big one', 'The small one'], 'Heavy and light fall the same way.',
      'Who dropped a hammer and a feather to test falling, and where?', ['An astronaut on the Moon', 'A pilot over the ocean', 'A chef in a kitchen', 'A diver under the sea'], 'It was on the Apollo 15 mission.',
      ['Yes! Gravity speeds them up the same way.', 'Right! David Scott did it on the Moon in 1971.']
    ),
  ],
  'fm-ramps-c-steep': [
    ask(
      'You want your toy car to zoom. Do you make the ramp steep or flat?', ['Steep', 'Flat', 'Bumpy'], 'Think of a tall slide.',
      'Two balls start at different heights on the same ramp. Which one is going faster at the bottom?', ['The one that started higher', 'The one that started lower', 'They go the same speed', 'The one with more paint'], 'It has more time to speed up.',
      ['Yes! Steep ramps are fast.', 'Right! Starting higher gives gravity longer to speed it up.']
    ),
    ask(
      'A big solid ball and a tiny solid ball race down a ramp. Who wins?', ['They tie', 'The big one', 'The tiny one'], 'It’s a surprise!',
      'A solid bowling ball and a solid marble race down a ramp. What should happen?', ['They tie', 'The bowling ball wins easily', 'The marble wins easily', 'Neither one rolls'], 'For solid balls, size and weight don’t matter.',
      ['Yes! It is a tie.', 'Right! Solid balls speed up the same way, whatever their size.']
    ),
  ],
  'fm-ramps-c-ramp': [
    ask(
      'Which way up is easier: a gentle ramp or lifting straight up?', ['A gentle ramp', 'Lifting straight up', 'Both are the same'], 'You push less.',
      'What is the science name for a ramp?', ['An inclined plane', 'A lever', 'A pulley', 'A fulcrum'], '“Inclined” means slanted.',
      ['Yes! A ramp lets you push more gently.', 'Right! A ramp is a simple machine called an inclined plane.']
    ),
    ask(
      'Why do buildings have ramps for wheelchairs?', ['A ramp makes going up easier', 'Ramps are pretty', 'Stairs are too shiny'], 'Stairs are hard for wheels.',
      'You make a ramp longer but keep it the same height. What happens to the push you need?', ['It gets smaller', 'It gets bigger', 'It stays the same', 'It turns into a pull'], 'The ramp is now less steep.',
      ['Yes! Rolling up a gentle ramp is easier.', 'Right! Longer and gentler means less force, but more distance.']
    ),
  ],
  'fm-levers-c-fulcrum': [
    ask(
      'A seesaw is a kind of simple machine. Which kind?', ['A lever', 'A wheel', 'A ramp'], 'It is a long bar that tips.',
      'Where is the fulcrum on a playground seesaw?', ['In the middle, where it tips', 'Under one seat', 'On the handle', 'In the sand'], 'It is the part that doesn’t go up or down.',
      ['Yes! A seesaw is a lever.', 'Right! The board turns around the fulcrum in the middle.']
    ),
    ask(
      'One side of a seesaw goes down. What does the other side do?', ['It goes up', 'It goes down too', 'It falls off'], 'Up and down, up and down!',
      'What two things make a lever?', ['A stiff bar and a fulcrum', 'A rope and a wheel', 'A ramp and a box', 'A magnet and a nail'], 'Something long, and something for it to tip on.',
      ['Yes! Down on one side, up on the other.', 'Right! A lever is a stiff bar that turns around a fulcrum.']
    ),
  ],
  'fm-levers-c-longarm': [
    ask(
      'Which is better for lifting a big rock: a long stick or a short stick?', ['A long stick', 'A short stick', 'No stick'], 'Long side wins!',
      'Your side of a lever is twice as long as the rock’s side. How much is your push multiplied?', ['2 times', '10 times', 'Not at all', 'Half'], 'Twice as long...',
      ['Yes! A long stick makes your push stronger.', 'Right! Twice as long means twice the lift.']
    ),
    ask(
      'To lift a rock with a stick, you put a little log under it. Should the log be near the rock or near you?', ['Near the rock', 'Near you', 'On your head'], 'You want your side to be long.',
      'What do you give up to get a bigger lift from a long lever?', ['Your end has to move farther', 'Your end gets heavier', 'The rock gets bigger', 'Nothing at all'], 'It is a trade, just like a ramp.',
      ['Yes! Near the rock makes your side long.', 'Right! Less force, but more distance.']
    ),
  ],
  'fm-levers-c-balance': [
    ask(
      'Two kids who weigh the same sit on a seesaw. How far out should they sit to balance?', ['The same distance', 'One close and one far', 'Both on one side'], 'Fair and even!',
      'What two things do you multiply to see if a seesaw will balance?', ['Weight and distance', 'Weight and color', 'Height and age', 'Speed and time'], 'How heavy, and how far out.',
      ['Yes! Same weight, same distance.', 'Right! Weight times distance has to match on both sides.']
    ),
    ask(
      'A big dog sits on one end of a seesaw and it goes down. How can the dog help it balance?', ['Move toward the middle', 'Bark', 'Move farther out'], 'Close to the middle counts less.',
      'A 60-pound kid sits 2 feet from the fulcrum. Where should a 30-pound kid sit?', ['4 feet away', '1 foot away', '2 feet away', '8 feet away'], 'Half the weight, so what about the distance?',
      ['Yes! Closer to the middle counts less.', 'Right! 60 times 2 is the same as 30 times 4.']
    ),
  ],
  'fm-levers-c-everyday': [
    ask(
      'Your arm is a lever. What is the spot it bends on?', ['Your elbow', 'Your nose', 'Your belly'], 'Bend your arm and look!',
      'What simple machine are scissors made of?', ['Two levers', 'Two ramps', 'Two pulleys', 'Two magnets'], 'They share one fulcrum.',
      ['Yes! Your elbow is the turning spot.', 'Right! Scissors are two levers joined at one fulcrum.']
    ),
    ask(
      'Which one is a lever: a bottle opener or a pillow?', ['A bottle opener', 'A pillow', 'Neither'], 'It tips to pop the cap up.',
      'How does a long hammer handle help you pull out a nail?', ['It is a lever that multiplies your pull', 'It is a magnet', 'It makes the nail shorter', 'It heats the nail'], 'The claw side is short, and the handle is long.',
      ['Yes! It tips and lifts the cap.', 'Right! The long arm multiplies your force.']
    ),
  ],
  'fm-wheels-c-wheels': [
    ask(
      'Which is easier: dragging a heavy box or rolling it on wheels?', ['Rolling it', 'Dragging it', 'Both are the same'], 'Think of a wagon.',
      'Which makes more friction: sliding or rolling?', ['Sliding', 'Rolling', 'They are equal', 'Neither makes any'], 'Dragging is harder.',
      ['Yes! Wheels make it easy.', 'Right! That is why we put wheels on heavy things.']
    ),
    ask(
      'Why does a suitcase have wheels?', ['So it rolls easily', 'So it can race', 'So it looks like a car'], 'It is heavy to drag!',
      'A suitcase with wheels still weighs the same. Why is it easier to move?', ['There is less friction', 'There is less gravity', 'It is full of air', 'The floor gets softer'], 'What does rolling cut down?',
      ['Yes! Rolling is easier than dragging.', 'Right! Wheels cut friction, not weight.']
    ),
  ],
  'fm-wheels-c-axle': [
    ask(
      'Look under a toy car. What do the wheels turn on?', ['Axles', 'Noodles', 'Clouds'], 'It is a skinny rod.',
      'Why is it easier to turn a doorknob than the thin rod inside it?', ['The bigger circle makes a stronger twist', 'The knob is warmer', 'The rod is magnetic', 'The knob is lighter'], 'Big wheel, small axle.',
      ['Yes! Wheels turn on axles.', 'Right! Turning the big wheel makes a strong twist on the small axle.']
    ),
    ask(
      'Is a steering wheel more like a wheel and axle or a ramp?', ['A wheel and axle', 'A ramp', 'A seesaw'], 'It is big and round and turns a rod.',
      'Which part of a wheel and axle is the thin rod?', ['The axle', 'The wheel', 'The fulcrum', 'The pulley'], 'It goes through the middle.',
      ['Yes! It turns a rod called an axle.', 'Right! The rod in the middle is the axle.']
    ),
  ],
  'fm-wheels-c-pulley': [
    ask(
      'What is a pulley made of?', ['A wheel and a rope', 'A spoon and a cup', 'Two shoes'], 'The rope goes over something round.',
      'With one pulley at the top, how hard do you pull to lift a 10-pound bag?', ['About 10 pounds', 'About 5 pounds', 'About 1 pound', 'About 100 pounds'], 'One fixed pulley changes only the direction.',
      ['Yes! A wheel with a rope.', 'Right! One fixed pulley changes the direction, not the force.']
    ),
    ask(
      'You want to raise a flag. Which way do you pull the rope?', ['Down', 'Up', 'You don’t pull'], 'The flag goes the other way.',
      'Why is pulling down on a pulley’s rope handy?', ['Your own weight helps', 'Gravity turns off', 'The rope gets shorter', 'The load weighs less'], 'Think about hanging on the rope.',
      ['Yes! Pull down, and the flag goes up.', 'Right! Pulling down lets your weight help you.']
    ),
  ],
  'fm-wheels-c-ropes': [
    ask(
      'You want to lift a piano. Do you want one pulley or lots of pulleys?', ['Lots', 'One', 'None'], 'More ropes share the work.',
      'Two ropes hold up a load, so you pull with half the force. What is the catch?', ['You pull twice as much rope', 'You need two people', 'The load gets heavier', 'There is no catch'], 'It is a trade: force for distance.',
      ['Yes! Lots of pulleys make it easier.', 'Right! Half the force, but twice the rope.']
    ),
    ask(
      'What big machine uses pulleys to lift heavy things?', ['A crane', 'A toaster', 'A bicycle bell'], 'You see it at building sites.',
      'How many ropes should share an 80-pound load so you pull with about 20 pounds?', ['4 ropes', '1 rope', '2 ropes', '8 ropes'], 'Divide 80 by 20.',
      ['Yes! Cranes use lots of pulleys.', 'Right! 80 split four ways is 20.']
    ),
  ],
};
