import type { Segment } from '../../types/science';

export const HUMAN_BODY_SEGMENT: Segment = {
  id: 'human-body',
  order: 1,
  title: 'The Human Body & Its Systems',
  tagline: 'Explore the 7 super teams inside you!',
  emoji: '🫀',
  accentHex: '#EC4899',
  gradientClass: 'from-rose-400 via-pink-500 to-orange-400',
  status: 'live',
  lessons: [
    {
      id: 'hb-skeleton',
      order: 1,
      title: 'The Super Skeleton',
      subtitle: {
        little: '206 strong bones that hold you up!',
        big: 'Your 206-bone frame, armor, and joint hinges',
      },
      emoji: '🦴',
      labId: 'skeleton',
      theme: {
        bg: 'bg-sky-50',
        border: 'border-sky-300',
        accent: 'bg-sky-500',
        badgeBg: 'bg-sky-100',
        text: 'text-sky-900',
        hex: '#0EA5E9',
      },
      estimatedMinutes: { little: 8, big: 9 },
      bonusVideo: {
        youtubeId: 'vRuh9aBwUdM',
        title: 'Your Super Skeleton!',
        channel: 'SciShow Kids',
      },
      labPrompt: {
        little: 'Tap all 5 bone groups on Buddy to hear what they do!',
        big: 'Tap each of the 5 bone regions on the skeleton to unlock its science secret!',
      },
      slides: [
        {
          id: 'hb-skel-s1',
          sceneStep: 0,
          title: {
            little: 'Meet Your Inner Frame!',
            big: 'Why Do We Have a Skeleton?',
          },
          narration: {
            little:
              'If you had no bones, you would be as floppy as a jellyfish! Your skeleton is your strong frame inside that helps you stand tall, jump, and hug!',
            big:
              'Without bones, your body would flop like a puddle of jelly! Your skeletal system gives you shape, lets you stand upright, and works like a sturdy building frame.',
          },
          whoaFact: {
            little: 'Babies are born with around 300 soft bones, and some join together as you grow!',
            big: 'Grown-ups have 206 bones, while babies start with about 300! Many fuse together as you grow.',
          },
        },
        {
          id: 'hb-skel-s2',
          sceneStep: 1,
          title: {
            little: 'Built-In Body Armor!',
            big: 'Bones as Living Armor',
          },
          narration: {
            little:
              'Your skull is like a hard bike helmet for your brain. And your rib cage is like a cozy shield protecting your heart and lungs!',
            big:
              'Some bones act like knight armor. Your skull shields your delicate brain, while your curved rib cage wraps around your heart and lungs like a protective cage.',
          },
        },
        {
          id: 'hb-skel-s3',
          sceneStep: 2,
          title: {
            little: 'Bendy Hinges Called Joints',
            big: 'Joints Let You Bend & Twist',
          },
          narration: {
            little:
              'Bones are hard, so how do you wave or bend your knees? Where two bones meet, there is a bendy spot called a joint—just like a door hinge!',
            big:
              'Solid bones cannot bend on their own! Instead, two bones meet at a joint—like hinges in your knees and elbows or a swivel ball-and-socket in your shoulders and hips.',
          },
        },
        {
          id: 'hb-skel-s4',
          sceneStep: 3,
          title: {
            little: 'Bones Are Alive!',
            big: 'Inside Your Living Bones',
          },
          narration: {
            little:
              'Surprise! Your bones are alive! Inside big bones is soft bone marrow that makes brand-new blood cells every single day!',
            big:
              'Bones look dry in cartoons, but yours are living tissue! Inside large bones lives spongy bone marrow—a tiny factory that builds millions of fresh blood cells every day.',
          },
          whoaFact: {
            little: 'The tiniest bone in your whole body hides inside your ear!',
            big: 'Your smallest bone (the stapes in your ear) is smaller than a grain of rice, and your longest is your femur (thigh bone)!',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-skel-count',
          lessonId: 'hb-skeleton',
          segmentId: 'human-body',
          title: '206 Bones',
          emoji: '🦴',
          factSummary: {
            little: 'Grown-ups have 206 bones inside their skeleton!',
            big: 'An adult human skeleton has 206 living bones.',
          },
        },
        {
          id: 'card-skel-skull',
          lessonId: 'hb-skeleton',
          segmentId: 'human-body',
          title: 'The Skull Helmet',
          emoji: '🪖',
          factSummary: {
            little: 'Your skull protects your brain like a helmet.',
            big: 'The skull acts as hard armor protecting your brain.',
          },
        },
        {
          id: 'card-skel-ribs',
          lessonId: 'hb-skeleton',
          segmentId: 'human-body',
          title: 'The Rib Cage Shield',
          emoji: '🛡️',
          factSummary: {
            little: 'Your rib cage protects your heart and lungs.',
            big: 'Your rib cage forms a protective shield around your heart and lungs.',
          },
        },
        {
          id: 'card-skel-joints',
          lessonId: 'hb-skeleton',
          segmentId: 'human-body',
          title: 'Bendy Joints',
          emoji: '🚪',
          factSummary: {
            little: 'Joints are where two bones meet so you can bend.',
            big: 'Joints connect bones together so your knees, elbows, and fingers can bend.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-skel-1',
          cardId: 'card-skel-skull',
          prompt: {
            little: 'Which bone works like a hard helmet to keep your brain safe?',
            big: 'Which part of the skeleton protects your brain like a built-in helmet?',
          },
          options: {
            little: ['The Skull', 'The Toe Bone', 'The Funny Bone'],
            big: ['The Rib Cage', 'The Skull', 'The Femur', 'The Kneecap'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Tap the top of your head—that hard bone!',
            big: 'Think of the round bony dome at the very top of your skeleton.',
          },
          explanation: {
            little: 'Yay! Your skull is a tough bone helmet keeping your brain safe!',
            big: 'Spot on! Your skull is made of fused bones that wrap safely around your brain.',
          },
        },
        {
          id: 'q-skel-2',
          cardId: 'card-skel-ribs',
          prompt: {
            little: 'What important organs does your rib cage hug and protect?',
            big: 'Which vital organs sit safely inside your rib cage?',
          },
          options: {
            little: ['Your heart and lungs', 'Your shoes and socks', 'Your ears and nose'],
            big: [
              'Your stomach and toes',
              'Your heart and lungs',
              'Your brain and eyes',
              'Your teeth and tongue',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Take a deep breath and feel your chest move!',
            big: 'Feel your chest—what beats and breathes behind your ribs?',
          },
          explanation: {
            little: 'Yes! Your rib cage wraps around your heart and lungs like a shield!',
            big: 'Exactly! Your 12 pairs of ribs create a bouncy cage around your heart and lungs.',
          },
        },
        {
          id: 'q-skel-3',
          cardId: 'card-skel-joints',
          prompt: {
            little: 'What do we call the bendy places where two bones meet, like your knee?',
            big: 'What is the place called where two bones meet so your body can bend?',
          },
          options: {
            little: ['A Joint', 'A Zipper', 'A Cloud'],
            big: ['A Tendon', 'A Joint', 'A Marrow', 'A Nerve'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It sounds like "join" because it joins two bones together!',
            big: 'Two bones JOIN together at a...',
          },
          explanation: {
            little: 'Awesome! Knees, elbows, and ankles are all bendy joints!',
            big: 'Nice work! Joints are where bones meet and glide smoothly so you can move.',
          },
        },
        {
          id: 'q-skel-4',
          cardId: 'card-skel-count',
          prompt: {
            little: 'About how many bones are inside a grown-up human body?',
            big: 'How many bones make up an adult human skeleton?',
          },
          options: {
            little: ['206 bones', 'Only 5 bones', '1 million bones'],
            big: ['52 bones', '106 bones', '206 bones', '900 bones'],
          },
          correctIndex: { little: 0, big: 2 },
          hint: {
            little: 'It starts with a 2 and has a 6 at the end!',
            big: 'Just over two hundred—specifically 20__!',
          },
          explanation: {
            little: 'Woohoo! Grown-ups have 206 bones working together!',
            big: 'Correct! 206 bones—and more than half of them are in your hands and feet!',
          },
        },
      ],
    },
    {
      id: 'hb-muscles',
      order: 2,
      title: 'Mighty Muscles',
      subtitle: {
        little: '600+ stretchy engines that move your bones!',
        big: 'How muscle pairs pull, blink, and power every move',
      },
      emoji: '💪',
      labId: 'muscles',
      theme: {
        bg: 'bg-orange-50',
        border: 'border-orange-300',
        accent: 'bg-orange-500',
        badgeBg: 'bg-orange-100',
        text: 'text-orange-950',
        hex: '#F97316',
      },
      estimatedMinutes: { little: 8, big: 9 },
      bonusVideo: {
        youtubeId: 'j918PoWWaB0',
        title: 'How Our Bodies Move',
        channel: 'SciShow Kids',
      },
      labPrompt: {
        little: 'Tap FLEX and RELAX to watch the arm muscles take turns pulling!',
        big: 'Experiment with FLEX and RELAX to see why muscles always work in pull-only pairs!',
      },
      slides: [
        {
          id: 'hb-musc-s1',
          sceneStep: 0,
          title: {
            little: 'Your Body’s Movers!',
            big: 'Over 600 Mighty Muscles',
          },
          narration: {
            little:
              'Bones cannot move by themselves—they need helpers! You have more than 600 stretchy muscles attached to your bones to help you run, smile, and wiggle!',
            big:
              'Your skeleton is the frame, but muscles are the engines! You have over 600 skeletal muscles strapped to your bones so you can sprint, climb, and even smile.',
          },
        },
        {
          id: 'hb-musc-s2',
          sceneStep: 1,
          title: {
            little: 'Muscles Only Pull!',
            big: 'The Pull-Only Secret',
          },
          narration: {
            little:
              'Here is a cool trick: muscles can PULL, just like pulling a rope, but they can never push! When you flex your arm, your front muscle gets short and bumpy!',
            big:
              'Here is a wild rule of physics in your body: muscles can only PULL (contract)—they never push! When your bicep contracts, it shortens and pulls your forearm up.',
          },
          whoaFact: {
            little: 'Rope-like cords called tendons tie your muscles tightly to your bones!',
            big: 'Strong white cords called tendons anchor your muscles onto your bones. Feel the thick tendon behind your ankle!',
          },
        },
        {
          id: 'hb-musc-s3',
          sceneStep: 2,
          title: {
            little: 'Muscle Teamwork!',
            big: 'Antagonistic Muscle Pairs',
          },
          narration: {
            little:
              'Because muscles only pull, they work in buddy pairs! One muscle pulls your arm UP, and the buddy muscle on the back pulls your arm straight again!',
            big:
              'Since muscles cannot push, they work in teams! When your bicep pulls your arm up, your tricep relaxes. To straighten your arm, your tricep pulls while your bicep relaxes!',
          },
        },
        {
          id: 'hb-musc-s4',
          sceneStep: 3,
          title: {
            little: 'Muscles That Work While You Sleep',
            big: 'Voluntary vs. Involuntary Muscles',
          },
          narration: {
            little:
              'You choose when to jump or wave. But some muscles, like your heart and tummy, work automatically all day and night without you even thinking!',
            big:
              'You control voluntary muscles when you kick a ball. Meanwhile, smooth muscles in your stomach and your cardiac heart muscle work automatically 24/7!',
          },
          whoaFact: {
            little: 'Your hardest-working muscle is your heart—it never takes a nap!',
            big: 'Your eye muscles move more than 100,000 times a day, and your heart muscle never rests for your entire life!',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-musc-count',
          lessonId: 'hb-muscles',
          segmentId: 'human-body',
          title: '600+ Muscles',
          emoji: '💪',
          factSummary: {
            little: 'You have over 600 muscles helping your body move!',
            big: 'Over 600 muscles work together to move every part of your body.',
          },
        },
        {
          id: 'card-musc-pull',
          lessonId: 'hb-muscles',
          segmentId: 'human-body',
          title: 'Pull, Never Push',
          emoji: '🪢',
          factSummary: {
            little: 'Muscles always pull on bones—they never push.',
            big: 'Muscles only contract (pull) on bones; they work in pairs to pull both ways.',
          },
        },
        {
          id: 'card-musc-tendon',
          lessonId: 'hb-muscles',
          segmentId: 'human-body',
          title: 'Tough Tendons',
          emoji: '🔗',
          factSummary: {
            little: 'Tendons connect your muscles to your bones.',
            big: 'Tendons are tough cords that attach muscles to bones.',
          },
        },
        {
          id: 'card-musc-auto',
          lessonId: 'hb-muscles',
          segmentId: 'human-body',
          title: 'Automatic Muscles',
          emoji: '💓',
          factSummary: {
            little: 'Your heart and tummy muscles work on their own!',
            big: 'Involuntary muscles like your heart and stomach work without you thinking.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-musc-1',
          cardId: 'card-musc-pull',
          prompt: {
            little: 'Can a muscle push a bone, or can it ONLY pull a bone?',
            big: 'How do muscles move your bones?',
          },
          options: {
            little: ['Only PULL!', 'Only push!', 'They fly like birds!'],
            big: [
              'They only push bones away',
              'They only pull (contract) on bones',
              'They inflate like balloons',
              'They melt and freeze',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Think of a rope—can you push something with a rope, or only pull?',
            big: 'Like a tug-of-war rope, a muscle fiber can only shorten and...',
          },
          explanation: {
            little: 'You got it! Muscles only pull, so they team up in pairs!',
            big: 'Correct! Muscles only pull, which is why your bicep and tricep work as a pair.',
          },
        },
        {
          id: 'q-musc-2',
          cardId: 'card-musc-tendon',
          prompt: {
            little: 'What strong cord ties a muscle to a bone?',
            big: 'What tough, rope-like tissue connects a muscle to a bone?',
          },
          options: {
            little: ['A Tendon', 'A Shoelace', 'A Feather'],
            big: ['A Cartilage', 'A Tendon', 'A Vein', 'A Rib'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It starts with the letter T!',
            big: 'Starts with "Ten..." like the Achilles ______ behind your heel!',
          },
          explanation: {
            little: 'Awesome! Tendons hold muscles tightly onto bones!',
            big: 'Right! Tendons act like super-strong cables connecting muscles to bones.',
          },
        },
        {
          id: 'q-musc-3',
          cardId: 'card-musc-count',
          prompt: {
            little: 'About how many muscles are inside your body?',
            big: 'Roughly how many muscles do you have in your body?',
          },
          options: {
            little: ['Over 600 muscles!', 'Just 2 muscles', 'Only 10 muscles'],
            big: ['About 20', 'About 80', 'Over 600', 'Exactly 12'],
          },
          correctIndex: { little: 0, big: 2 },
          hint: {
            little: 'It is a big number—more than 600!',
            big: 'Almost three times as many as your 206 bones!',
          },
          explanation: {
            little: 'Yes! Over 600 muscles help you run, blink, and grin!',
            big: 'Nailed it! Over 600 muscles power every tiny blink and giant leap.',
          },
        },
        {
          id: 'q-musc-4',
          cardId: 'card-musc-auto',
          prompt: {
            little: 'Which muscle keeps working all night even while you are fast asleep?',
            big: 'Which of these is an involuntary muscle that works automatically?',
          },
          options: {
            little: ['Your Heart', 'Your Thumb', 'Your Foot'],
            big: [
              'Your bicep',
              'Your calf muscle',
              'Your heart',
              'Your finger muscle',
            ],
          },
          correctIndex: { little: 0, big: 2 },
          hint: {
            little: 'Put your hand on your chest—thump-thump!',
            big: 'It pumps blood every second without you ever telling it to!',
          },
          explanation: {
            little: 'Great job! Your heart muscle pumps all day and all night!',
            big: 'Spot on! Your cardiac heart muscle beats automatically nonstop!',
          },
        },
      ],
    },
    {
      id: 'hb-heart',
      order: 3,
      title: 'The Pumping Heart',
      subtitle: {
        little: 'Thump-thump! Your heart delivers oxygen everywhere!',
        big: 'Your Circulatory Highway: heart, blood vessels & oxygen',
      },
      emoji: '❤️',
      labId: 'heart',
      theme: {
        bg: 'bg-rose-50',
        border: 'border-rose-300',
        accent: 'bg-rose-500',
        badgeBg: 'bg-rose-100',
        text: 'text-rose-950',
        hex: '#F43F5E',
      },
      estimatedMinutes: { little: 8, big: 10 },
      bonusVideo: {
        youtubeId: 'tF9-jLZNM10',
        title: 'How to Feel Your Heart Beat',
        channel: 'SciShow Kids',
      },
      labPrompt: {
        little: 'Switch between Resting and Jumping Jacks, and tap the Heart to pump!',
        big: 'Compare Resting vs. Exercise heart rate and trace red & blue blood cells!',
      },
      slides: [
        {
          id: 'hb-heart-s1',
          sceneStep: 0,
          title: {
            little: 'A Fist-Sized Superhero Pump',
            big: 'Meet Your Circulatory Pump',
          },
          narration: {
            little:
              'Make a fist with your hand—that is how big your heart is! Every single thump-thump squeezes blood through tiny tubes to every corner of your body!',
            big:
              'Clench your fist: your heart is roughly that size! It is a mighty hollow muscle that pumps blood on a continuous loop through your entire body.',
          },
        },
        {
          id: 'hb-heart-s2',
          sceneStep: 1,
          title: {
            little: 'The Blood Delivery Truck',
            big: 'Red Blood Cells Carry Oxygen',
          },
          narration: {
            little:
              'What is blood delivering? Oxygen from your lungs and yummy energy from your food! Red blood cells are like tiny delivery trucks zooming down blood highways!',
            big:
              'Why does blood travel everywhere? Red blood cells pick up fresh oxygen in your lungs and deliver it—along with nutrients—to every muscle, brain cell, and toe!',
          },
          whoaFact: {
            little: 'If you lined up all your blood tubes, they could wrap around Earth twice!',
            big: 'You have about 60,000 miles of blood vessels inside you—enough to circle planet Earth more than twice!',
          },
        },
        {
          id: 'hb-heart-s3',
          sceneStep: 2,
          title: {
            little: 'Two-Way Blood Roads',
            big: 'Arteries Go Away, Veins Return',
          },
          narration: {
            little:
              'Blood travels out of your heart on fast roads called arteries, and comes back home to get more oxygen on return roads called veins!',
            big:
              'Your circulatory system has two main highways: Arteries carry oxygen-rich blood AWAY from the heart, while Veins bring used blood BACK to the heart and lungs.',
          },
        },
        {
          id: 'hb-heart-s4',
          sceneStep: 3,
          title: {
            little: 'Fast Beats When You Play!',
            big: 'Why Exercise Speeds Up Your Heart',
          },
          narration: {
            little:
              'When you run or do jumping jacks, your muscles get hungry for extra oxygen! So your heart pumps faster—thump-thump-thump—to keep up!',
            big:
              'When you sprint or dance, your muscles burn more energy and need extra oxygen fast. Your brain signals your heart to beat faster and push more blood!',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-heart-size',
          lessonId: 'hb-heart',
          segmentId: 'human-body',
          title: 'Size of Your Fist',
          emoji: '✊',
          factSummary: {
            little: 'Your heart is about the size of your own closed fist.',
            big: 'Your heart muscle is roughly the size of your clenched fist.',
          },
        },
        {
          id: 'card-heart-oxygen',
          lessonId: 'hb-heart',
          segmentId: 'human-body',
          title: 'Oxygen Delivery',
          emoji: '🚚',
          factSummary: {
            little: 'Blood carries fresh oxygen and food energy to your body.',
            big: 'Red blood cells transport oxygen from the lungs to every cell in your body.',
          },
        },
        {
          id: 'card-heart-artery',
          lessonId: 'hb-heart',
          segmentId: 'human-body',
          title: 'Arteries vs. Veins',
          emoji: '🛣️',
          factSummary: {
            little: 'Arteries carry blood AWAY from the heart; veins bring it back.',
            big: 'Arteries carry blood Away from the heart, and Veins return blood to the heart.',
          },
        },
        {
          id: 'card-heart-exercise',
          lessonId: 'hb-heart',
          segmentId: 'human-body',
          title: 'Exercise Speeds It Up',
          emoji: '🏃',
          factSummary: {
            little: 'Running makes your heart beat faster to bring extra oxygen.',
            big: 'Exercise makes your heart pump faster so working muscles get extra oxygen.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-heart-1',
          cardId: 'card-heart-size',
          prompt: {
            little: 'About how big is your heart right now?',
            big: 'Which everyday shape is closest to the size of your heart?',
          },
          options: {
            little: ['As big as your fist', 'As big as a school bus', 'As tiny as an ant'],
            big: ['A marble', 'Your clenched fist', 'A soccer ball', 'A watermelon'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Hold up one hand and curl your fingers tight!',
            big: 'Close your fingers into a ball—your heart grows right along with you!',
          },
          explanation: {
            little: 'Yes! Your heart is about the size of your own fist!',
            big: 'Right on! As you grow bigger, your heart grows along with your fist.',
          },
        },
        {
          id: 'q-heart-2',
          cardId: 'card-heart-oxygen',
          prompt: {
            little: 'What important gas do red blood cells deliver from your lungs to your muscles?',
            big: 'What essential gas do red blood cells pick up in the lungs to deliver everywhere?',
          },
          options: {
            little: ['Oxygen', 'Apple juice', 'Glitter'],
            big: ['Helium', 'Oxygen', 'Smoke', 'Sand'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'You breathe it in from the air—starts with O!',
            big: 'We breathe it in every breath: O-x-y...',
          },
          explanation: {
            little: 'Woohoo! Red blood cells carry fresh oxygen to every part of you!',
            big: 'Correct! Red blood cells carry oxygen from your lungs to power every cell.',
          },
        },
        {
          id: 'q-heart-3',
          cardId: 'card-heart-artery',
          prompt: {
            little: 'Which blood tube carries blood AWAY from your heart?',
            big: 'Which blood vessels carry oxygen-rich blood AWAY from the heart?',
          },
          options: {
            little: ['Arteries', 'Spaghetti', 'Eyelashes'],
            big: ['Veins', 'Arteries', 'Bronchi', 'Tendons'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'A is for Away and A is for...',
            big: 'Remember the trick: "A" for Artery = "A" for Away!',
          },
          explanation: {
            little: 'Awesome! A for Artery, A for Away!',
            big: 'Spot on! Arteries go Away from the heart, and veins bring blood back.',
          },
        },
        {
          id: 'q-heart-4',
          cardId: 'card-heart-exercise',
          prompt: {
            little: 'What happens to your heartbeat when you run and jump?',
            big: 'Why does your heart beat faster when you play soccer or do jumping jacks?',
          },
          options: {
            little: ['It beats FASTER!', 'It stops for a snack', 'It turns blue'],
            big: [
              'So your hair grows faster',
              'To deliver extra oxygen to working muscles',
              'Because your bones get cold',
              'To make your ears wiggle',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Try jumping 5 times and feel your chest!',
            big: 'Active muscles burn more energy, so they need more...',
          },
          explanation: {
            little: 'Yes! Your heart pumps faster to cheer on your running muscles!',
            big: 'Exactly! Working muscles demand more oxygen, so your heart speeds up delivery.',
          },
        },
      ],
    },
    {
      id: 'hb-lungs',
      order: 4,
      title: 'Breathe In, Breathe Out',
      subtitle: {
        little: 'Spongy pink lungs that fill up like balloons!',
        big: 'Your Respiratory System: trachea, lungs & diaphragm',
      },
      emoji: '🫁',
      labId: 'lungs',
      theme: {
        bg: 'bg-teal-50',
        border: 'border-teal-300',
        accent: 'bg-teal-500',
        badgeBg: 'bg-teal-100',
        text: 'text-teal-950',
        hex: '#14B8A6',
      },
      estimatedMinutes: { little: 8, big: 9 },
      bonusVideo: {
        youtubeId: 'mOKmjYwfDGU',
        title: 'The Respiratory System',
        channel: 'The Dr. Binocs Show (Peekaboo Kidz)',
      },
      labPrompt: {
        little: 'Press BREATHE IN and BREATHE OUT to watch your lungs and belly muscle move!',
        big: 'Control Inhalation and Exhalation to see how your diaphragm drives every breath!',
      },
      slides: [
        {
          id: 'hb-lung-s1',
          sceneStep: 0,
          title: {
            little: 'Two Spongy Air Heroes',
            big: 'Your Spongy Pair of Lungs',
          },
          narration: {
            little:
              'Take a big, deep breath! Where did that air go? Down your windpipe into two squishy, pink sponges inside your chest called your lungs!',
            big:
              'When you inhale, air travels through your nose or mouth, down your ribbed windpipe (trachea), and fills two spongy pink lungs inside your chest.',
          },
          whoaFact: {
            little: 'Your left lung is a tiny bit smaller to leave cozy room for your heart!',
            big: 'Your left lung is slightly smaller than your right lung—making extra space for your heart!',
          },
        },
        {
          id: 'hb-lung-s2',
          sceneStep: 1,
          title: {
            little: 'The Secret Breathing Muscle',
            big: 'How Your Diaphragm Works',
          },
          narration: {
            little:
              'Under your lungs lives a flat dome muscle called your diaphragm. When it pulls DOWN, your lungs puff up with air! When it pushes UP, air whooshes out!',
            big:
              'Lungs have no muscles of their own! A dome-shaped muscle beneath them called the diaphragm pulls downward to suck air in, then relaxes upward to push air out.',
          },
        },
        {
          id: 'hb-lung-s3',
          sceneStep: 2,
          title: {
            little: 'Good Air In, Waste Air Out',
            big: 'Trading Oxygen for Carbon Dioxide',
          },
          narration: {
            little:
              'Your body keeps the fresh OXYGEN from the air you breathe in, and breathes out leftover gas called CARBON DIOXIDE—which trees love to breathe!',
            big:
              'Inside millions of tiny air bubbles (alveoli), your lungs trade fresh Oxygen into your blood and collect waste gas called Carbon Dioxide for you to exhale!',
          },
        },
        {
          id: 'hb-lung-s4',
          sceneStep: 3,
          title: {
            little: 'Voice Box Magic!',
            big: 'How Air Helps You Sing & Speak',
          },
          narration: {
            little:
              'Put two fingers gently on your throat and hum! Air rushing past tiny flaps in your throat makes them wiggle so you can talk, laugh, and sing!',
            big:
              'As air flows back up your trachea, it vibrates vocal cords in your voice box (larynx). That vibration is what creates your voice when you speak or sing!',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-lung-trachea',
          lessonId: 'hb-lungs',
          segmentId: 'human-body',
          title: 'The Windpipe (Trachea)',
          emoji: '🌬️',
          factSummary: {
            little: 'Air slides down your windpipe to reach your lungs.',
            big: 'Your trachea (windpipe) is the ringed tube carrying air to your lungs.',
          },
        },
        {
          id: 'card-lung-diaphragm',
          lessonId: 'hb-lungs',
          segmentId: 'human-body',
          title: 'The Diaphragm Muscle',
          emoji: '🎈',
          factSummary: {
            little: 'The diaphragm muscle under your lungs pulls air in and pushes it out.',
            big: 'The dome-shaped diaphragm muscle beneath your lungs powers every inhale and exhale.',
          },
        },
        {
          id: 'card-lung-co2',
          lessonId: 'hb-lungs',
          segmentId: 'human-body',
          title: 'Oxygen In, CO₂ Out',
          emoji: '🌳',
          factSummary: {
            little: 'We breathe IN oxygen and breathe OUT carbon dioxide.',
            big: 'Lungs absorb oxygen into the blood and exhale waste carbon dioxide.',
          },
        },
        {
          id: 'card-lung-heartspace',
          lessonId: 'hb-lungs',
          segmentId: 'human-body',
          title: 'Cozy Left Lung',
          emoji: '🫁',
          factSummary: {
            little: 'Your left lung is smaller to leave room for your heart!',
            big: 'Your left lung is slightly smaller than your right lung to make space for your heart.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-lung-1',
          cardId: 'card-lung-diaphragm',
          prompt: {
            little: 'What flat muscle under your lungs helps pull air in and push air out?',
            big: 'Which dome-shaped muscle beneath your lungs contracts to pull air in?',
          },
          options: {
            little: ['The Diaphragm', 'The Elbow', 'The Eyelid'],
            big: ['The Bicep', 'The Diaphragm', 'The Femur', 'The Esophagus'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Put your hand on your belly and breathe—feel it move!',
            big: 'Starts with "Dia..." and sits right under your rib cage!',
          },
          explanation: {
            little: 'Hooray! Your diaphragm helps fill your lungs like bellows!',
            big: 'Correct! When your diaphragm flattens down, air rushes into your lungs.',
          },
        },
        {
          id: 'q-lung-2',
          cardId: 'card-lung-co2',
          prompt: {
            little: 'When you breathe OUT, what waste gas leaves your lungs (that trees love)?',
            big: 'Which gas do your lungs breathe out as waste for plants to use?',
          },
          options: {
            little: ['Carbon Dioxide', 'Orange Soda', 'Snowflakes'],
            big: ['Nitrogen', 'Carbon Dioxide', 'Helium', 'Steam'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It starts with C—Carbon Di-ox-ide!',
            big: 'Abbreviated CO₂—plants absorb it to make food!',
          },
          explanation: {
            little: 'Great job! You breathe in oxygen and breathe out carbon dioxide!',
            big: 'Spot on! You exhale carbon dioxide, and plants turn it right back into oxygen!',
          },
        },
        {
          id: 'q-lung-3',
          cardId: 'card-lung-trachea',
          prompt: {
            little: 'What is the air tube in your throat called that leads to your lungs?',
            big: 'What is the scientific name for your windpipe?',
          },
          options: {
            little: ['Windpipe (Trachea)', 'Leg Bone', 'Garden Hose'],
            big: ['Trachea', 'Spine', 'Ventricle', 'Pancreas'],
          },
          correctIndex: { little: 0, big: 0 },
          hint: {
            little: 'Wind goes down this pipe!',
            big: 'It has firm C-shaped rings you can feel on the front of your neck.',
          },
          explanation: {
            little: 'Yes! Air slides right down your windpipe into your lungs!',
            big: 'Nice! Your trachea keeps your airway open like a ribbed vacuum hose.',
          },
        },
        {
          id: 'q-lung-4',
          cardId: 'card-lung-heartspace',
          prompt: {
            little: 'Why is your left lung a tiny bit smaller than your right lung?',
            big: 'Why is your left lung slightly smaller than your right lung?',
          },
          options: {
            little: [
              'To leave room for your heart!',
              'Because it forgot to eat lunch',
              'To hide extra toys',
            ],
            big: [
              'Because you breathe mostly with the right side',
              'To leave space for your heart',
              'Because the stomach sits inside it',
              'They are actually identical',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'What thump-thumps right next to your left lung?',
            big: 'Your heart tilts slightly toward the left side of your chest!',
          },
          explanation: {
            little: 'Aww! Your left lung makes cozy room for your heart!',
            big: 'Exactly right! That cozy notch is called the cardiac notch.',
          },
        },
      ],
    },
    {
      id: 'hb-digestion',
      order: 5,
      title: 'The Food Adventure',
      subtitle: {
        little: 'Follow an apple through your tummy & intestines!',
        big: 'Your Digestive System: turning food into body fuel',
      },
      emoji: '🍎',
      labId: 'digestion',
      theme: {
        bg: 'bg-amber-50',
        border: 'border-amber-300',
        accent: 'bg-amber-500',
        badgeBg: 'bg-amber-100',
        text: 'text-amber-950',
        hex: '#F59E0B',
      },
      estimatedMinutes: { little: 8, big: 10 },
      bonusVideo: {
        youtubeId: 'ZBZWgrfZFbU',
        title: 'The Digestive System',
        channel: 'The Dr. Binocs Show (Peekaboo Kidz)',
      },
      labPrompt: {
        little: 'Tap "Next Stop!" to follow Mr. Apple from your mouth to super energy!',
        big: 'Step through all 5 digestive stations to watch nutrients turn into fuel!',
      },
      slides: [
        {
          id: 'hb-dig-s1',
          sceneStep: 0,
          title: {
            little: 'Chomp, Chew & Slide!',
            big: 'Station 1: Mouth & Esophagus',
          },
          narration: {
            little:
              'Your food adventure starts in your mouth! Teeth mash food up and spit makes it mushy. Then it slides down a smooth food slide called your esophagus!',
            big:
              'Digestion begins with your teeth and saliva breaking food into soft mush. When you swallow, ring-like muscles squeeze it down your esophagus—even upside down!',
          },
        },
        {
          id: 'hb-dig-s2',
          sceneStep: 1,
          title: {
            little: 'The Bubbly Tummy Blender',
            big: 'Station 2: Stomach Churn & Acid',
          },
          narration: {
            little:
              'Plop! Food lands in your stretchy stomach bag! Special tummy juices churn and squish it into smooth soup—and kill sneaky germs on your food!',
            big:
              'Your stomach acts like a warm, muscular blender! Strong stomach acid and enzymes break food into liquid soup while wiping out harmful bacteria.',
          },
        },
        {
          id: 'hb-dig-s3',
          sceneStep: 2,
          title: {
            little: 'The Super-Long Nutrient Tunnel',
            big: 'Station 3: The Small Intestine',
          },
          narration: {
            little:
              'Next is the winding Small Intestine! It is curled up like a garden hose, and it grabs all the good vitamins and energy to send into your blood!',
            big:
              'Don’t let the name fool you—your Small Intestine is over 20 feet long when stretched out! Tiny finger-like villi absorb vitamins, sugar, and protein into your bloodstream.',
          },
          whoaFact: {
            little: 'Your small intestine is taller than a giraffe if you uncurl it!',
            big: 'Uncurled, an adult’s small intestine stretches about 20 feet—taller than a full-grown giraffe!',
          },
        },
        {
          id: 'hb-dig-s4',
          sceneStep: 3,
          title: {
            little: 'Water Saver & Goodbye!',
            big: 'Station 4: The Large Intestine',
          },
          narration: {
            little:
              'Last stop is the Large Intestine! It sips back the leftover water so your body stays hydrated, and packs up what you do not need to leave when you use the potty!',
            big:
              'Whatever your body cannot use enters the wider Large Intestine, which absorbs remaining water and electrolytes before packing up solid waste to exit the body.',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-dig-esophagus',
          lessonId: 'hb-digestion',
          segmentId: 'human-body',
          title: 'The Esophagus Slide',
          emoji: '🛝',
          factSummary: {
            little: 'Your esophagus squeezes food from your mouth down to your stomach.',
            big: 'The esophagus is the muscular tube that pushes chewed food to the stomach.',
          },
        },
        {
          id: 'card-dig-stomach',
          lessonId: 'hb-digestion',
          segmentId: 'human-body',
          title: 'Stomach Blender',
          emoji: '🥣',
          factSummary: {
            little: 'Your stomach uses special juices to turn food into soupy energy.',
            big: 'Stomach muscles churn food with acid and enzymes into liquid nutrients.',
          },
        },
        {
          id: 'card-dig-small',
          lessonId: 'hb-digestion',
          segmentId: 'human-body',
          title: 'Small Intestine Absorbs',
          emoji: '🌀',
          factSummary: {
            little: 'Your super-long small intestine grabs the good vitamins for your blood!',
            big: 'The ~20-foot small intestine absorbs nutrients into your bloodstream.',
          },
        },
        {
          id: 'card-dig-large',
          lessonId: 'hb-digestion',
          segmentId: 'human-body',
          title: 'Large Intestine Water',
          emoji: '💧',
          factSummary: {
            little: 'Your large intestine saves leftover water for your body.',
            big: 'The large intestine absorbs remaining water before waste leaves the body.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-dig-1',
          cardId: 'card-dig-esophagus',
          prompt: {
            little: 'What is the food tube called that carries swallowed food down to your stomach?',
            big: 'Which muscular tube connects your throat to your stomach?',
          },
          options: {
            little: ['Esophagus', 'Windpipe', 'Shoulder'],
            big: ['Trachea', 'Esophagus', 'Spine', 'Artery'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It starts with E—E-soph-a-gus!',
            big: 'Air goes down the trachea, while food goes down the E...',
          },
          explanation: {
            little: 'Woohoo! Food rides the esophagus slide straight to your stomach!',
            big: 'Right! Smooth waves of muscle push food down your esophagus.',
          },
        },
        {
          id: 'q-dig-2',
          cardId: 'card-dig-stomach',
          prompt: {
            little: 'What does your stomach do to food when it arrives?',
            big: 'How does your stomach break down chewed food?',
          },
          options: {
            little: [
              'Turns it into soup with tummy juices!',
              'Freezes it into ice cubes',
              'Turns it into crayons',
            ],
            big: [
              'Stores it dry until bedtime',
              'Churns it with strong acid and enzymes',
              'Sends it straight to your lungs',
              'Freezes it solid',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Think of a food blender!',
            big: 'Tummy acid + squeezing muscles make a smooth liquid soup.',
          },
          explanation: {
            little: 'Yes! Your stomach is an awesome food blender!',
            big: 'Correct! Stomach acid breaks down food and stops germs in their tracks.',
          },
        },
        {
          id: 'q-dig-3',
          cardId: 'card-dig-small',
          prompt: {
            little: 'Which winding tunnel grabs all the good vitamins to put into your blood?',
            big: 'Where are most nutrients and vitamins absorbed into your bloodstream?',
          },
          options: {
            little: ['The Small Intestine', 'The Ear', 'The Kneecap'],
            big: [
              'The Esophagus',
              'The Small Intestine',
              'The Rib Cage',
              'The Windpipe',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It is curled up super long even though it is called "small"!',
            big: 'Over 20 feet long, curled tightly in your belly!',
          },
          explanation: {
            little: 'You nailed it! Your small intestine absorbs super fuel for your body!',
            big: 'Awesome! Tiny villi inside the small intestine soak up nutrients like sponges.',
          },
        },
        {
          id: 'q-dig-4',
          cardId: 'card-dig-large',
          prompt: {
            little: 'What helpful thing does the Large Intestine soak up before waste leaves?',
            big: 'What is the main job of your Large Intestine?',
          },
          options: {
            little: ['Water!', 'Sand!', 'Music!'],
            big: [
              'Pumping blood to the brain',
              'Absorbing leftover water and forming solid waste',
              'Chewing crunchy apples',
              'Making red blood cells',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It keeps your body from getting thirsty—starts with W!',
            big: 'Think of hydration—H₂O!',
          },
          explanation: {
            little: 'Yay! Your large intestine saves water so your body stays healthy!',
            big: 'Spot on! Saving that leftover water keeps you hydrated every day.',
          },
        },
      ],
    },
    {
      id: 'hb-brain',
      order: 6,
      title: 'The Brain Command Center',
      subtitle: {
        little: 'Lightning-fast messages from your senses to your brain!',
        big: 'Your Nervous System: neurons, spinal cord & 5 senses',
      },
      emoji: '🧠',
      labId: 'brain',
      theme: {
        bg: 'bg-purple-50',
        border: 'border-purple-300',
        accent: 'bg-purple-500',
        badgeBg: 'bg-purple-100',
        text: 'text-purple-950',
        hex: '#A855F7',
      },
      estimatedMinutes: { little: 8, big: 10 },
      bonusVideo: {
        youtubeId: 'ndDpjT0_IM0',
        title: 'How Your Brain Works?',
        channel: 'The Dr. Binocs Show (Peekaboo Kidz)',
      },
      labPrompt: {
        little: 'Tap a sense button to zap a message straight up the nerves to your brain!',
        big: 'Trigger all 5 sensory inputs to watch electrical signals race to the brain!',
      },
      slides: [
        {
          id: 'hb-brain-s1',
          sceneStep: 0,
          title: {
            little: 'The Boss Inside Your Skull',
            big: 'Your 3-Pound Supercomputer',
          },
          narration: {
            little:
              'Inside your skull lives your squishy, wrinkly brain! It is the boss of your whole body—helping you think, dream, laugh, and remember your favorite games!',
            big:
              'Your wrinkly, 3-pound brain is faster than any computer on Earth. It controls everything from solving puzzles and remembering songs to keeping your heart beating!',
          },
        },
        {
          id: 'hb-brain-s2',
          sceneStep: 1,
          title: {
            little: 'Lightning Wires Called Nerves',
            big: 'Neurons & The Spinal Cord Highway',
          },
          narration: {
            little:
              'How does your brain talk to your toes? Through tiny electric wires called NERVES that zoom down your backbone and reach every inch of your skin!',
            big:
              'Billions of nerve cells called neurons carry tiny electrical zaps at over 200 miles per hour! Most messages zoom down your Spinal Cord, tucked safely inside your spine.',
          },
          whoaFact: {
            little: 'Your brain has around 86 BILLION tiny star-shaped brain cells!',
            big: 'Your brain holds roughly 86 billion neurons—almost as many stars as in the Milky Way galaxy!',
          },
        },
        {
          id: 'hb-brain-s3',
          sceneStep: 2,
          title: {
            little: 'Your 5 Super Senses',
            big: 'Senses Send Live Reports',
          },
          narration: {
            little:
              'Your eyes, ears, nose, tongue, and skin are scouts! They send instant pictures, sounds, smells, tastes, and touches straight to your brain!',
            big:
              'Your 5 senses—sight, hearing, smell, taste, and touch—act like scouts, converting light, sound waves, and textures into nerve signals your brain decodes in milliseconds.',
          },
        },
        {
          id: 'hb-brain-s4',
          sceneStep: 3,
          title: {
            little: 'Sleep Helps Your Brain Grow!',
            big: 'Why Sleep Supercharges Memory',
          },
          narration: {
            little:
              'When you sleep at night, your brain organizes everything you learned today—like tidying up a toy shelf so you remember it tomorrow!',
            big:
              'While you sleep, your brain replays what you practiced today, strengthens neuron connections, and washes away tired waste—which is why sleep makes spaced repetition work!',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-brain-boss',
          lessonId: 'hb-brain',
          segmentId: 'human-body',
          title: 'Brain Command Center',
          emoji: '🧠',
          factSummary: {
            little: 'Your brain is the command center that thinks, remembers, and guides your body.',
            big: 'The brain is the control center for thoughts, memories, feelings, and movement.',
          },
        },
        {
          id: 'card-brain-nerves',
          lessonId: 'hb-brain',
          segmentId: 'human-body',
          title: 'Speedy Nerves',
          emoji: '⚡',
          factSummary: {
            little: 'Nerves carry super-fast zap messages between your brain and body.',
            big: 'Neurons send tiny electrical signals faster than a race car along your nerves.',
          },
        },
        {
          id: 'card-brain-spine',
          lessonId: 'hb-brain',
          segmentId: 'human-body',
          title: 'Spinal Cord Highway',
          emoji: '🛤️',
          factSummary: {
            little: 'Your spinal cord hides safely inside your backbone like a big message cable.',
            big: 'The spinal cord is the main nerve superhighway protected inside your spine.',
          },
        },
        {
          id: 'card-brain-sleep',
          lessonId: 'hb-brain',
          segmentId: 'human-body',
          title: 'Sleep Locks In Memory',
          emoji: '😴',
          factSummary: {
            little: 'Sleeping helps your brain save and remember what you learned!',
            big: 'Sleep strengthens brain connections so memories stick for the long run.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-brain-1',
          cardId: 'card-brain-nerves',
          prompt: {
            little: 'What carry lightning-fast messages from your fingers all the way to your brain?',
            big: 'What cells carry high-speed electrical messages throughout your nervous system?',
          },
          options: {
            little: ['Nerves', 'Balloons', 'Ribs'],
            big: ['Ribs', 'Neurons (Nerves)', 'Saliva', 'Alveoli'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'They work like tiny electric wires—starts with N!',
            big: 'Starts with "Neur..." and sparks with tiny electrical signals!',
          },
          explanation: {
            little: 'Zap! Your nerves send messages faster than a speeding rocket!',
            big: 'Spot on! Neurons zip signals across your body in fractions of a second.',
          },
        },
        {
          id: 'q-brain-2',
          cardId: 'card-brain-spine',
          prompt: {
            little: 'Where does your big message cable (spinal cord) hide safely?',
            big: 'Which bony column protects your delicate spinal cord?',
          },
          options: {
            little: ['Inside your backbone!', 'Inside your shoes', 'Inside your nose'],
            big: ['Your rib cage', 'Your backbone (spine)', 'Your kneecap', 'Your wrist'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Run your fingers down the bumpy bones in the middle of your back!',
            big: 'Called the SPINAL cord because it lives inside your...',
          },
          explanation: {
            little: 'Yes! Your backbone protects your spinal cord superhighway!',
            big: 'Correct! Your vertebrae stack up like protective rings around the spinal cord.',
          },
        },
        {
          id: 'q-brain-3',
          cardId: 'card-brain-boss',
          prompt: {
            little: 'Which organ helps you solve puzzles, feel happy, and remember your friends?',
            big: 'Which organ acts as your body’s control center for memory, senses, and movement?',
          },
          options: {
            little: ['Your Brain', 'Your Elbow', 'Your Stomach'],
            big: ['Your Liver', 'Your Brain', 'Your Lungs', 'Your Tendon'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It lives inside your skull helmet!',
            big: 'Protected by your skull—it weighs about 3 pounds!',
          },
          explanation: {
            little: 'Woohoo! Your wrinkly brain is the amazing boss!',
            big: 'Nailed it! Every thought, memory, and giggle starts in your brain.',
          },
        },
        {
          id: 'q-brain-4',
          cardId: 'card-brain-sleep',
          prompt: {
            little: 'Why does getting good sleep help your brain at school or WonderLab?',
            big: 'What important job does your brain do while you are asleep?',
          },
          options: {
            little: [
              'It saves what you learned so you remember!',
              'It turns into a pancake',
              'It forgets your name',
            ],
            big: [
              'It shuts off completely until morning',
              'It organizes and strengthens new memories',
              'It counts your eyelashes',
              'It stops your heart',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Sleep helps memories stick!',
            big: 'Your brain replays the day’s learning to lock it into long-term memory.',
          },
          explanation: {
            little: 'Sweet dreams make smart brains! Sleep locks in what you learn!',
            big: 'Exactly! That is why coming back tomorrow for spaced repetition works so well.',
          },
        },
      ],
    },
    {
      id: 'hb-immune',
      order: 7,
      title: 'The Germ-Fighting Team',
      subtitle: {
        little: 'Meet the tiny white blood cell superheroes inside you!',
        big: 'Your Immune System: white blood cells, antibodies & defense',
      },
      emoji: '🛡️',
      labId: 'immune',
      theme: {
        bg: 'bg-emerald-50',
        border: 'border-emerald-300',
        accent: 'bg-emerald-500',
        badgeBg: 'bg-emerald-100',
        text: 'text-emerald-950',
        hex: '#10B981',
      },
      estimatedMinutes: { little: 8, big: 9 },
      bonusVideo: {
        youtubeId: 'IKpg9JEJrHI',
        title: 'Why Do We Get Sick?',
        channel: 'SciShow Kids',
      },
      labPrompt: {
        little: 'Tap 5 sneaky germs to send your superhero White Blood Cells to zap them!',
        big: 'Defend the bloodstream! Tap 5 invading germs to deploy White Blood Cells!',
      },
      slides: [
        {
          id: 'hb-imm-s1',
          sceneStep: 0,
          title: {
            little: 'Your Body’s Castle Walls',
            big: 'First Line of Defense: Skin & Mucus',
          },
          narration: {
            little:
              'Tiny invisible germs float around in the world. Luckily, your skin is like a strong castle wall that keeps most germs outside!',
            big:
              'Your immune system starts with clever barriers! Your skin acts like a waterproof brick wall, while sticky mucus in your nose traps dust and germs before they reach your lungs.',
          },
        },
        {
          id: 'hb-imm-s2',
          sceneStep: 1,
          title: {
            little: 'Superhero White Blood Cells!',
            big: 'White Blood Cells on Patrol',
          },
          narration: {
            little:
              'If a germ sneaks past your nose or a scraped knee, superhero WHITE BLOOD CELLS zoom through your blood, chase the germs, and gobble them right up!',
            big:
              'When germs sneak inside, your body sends out White Blood Cells—specialized defenders riding your bloodstream. Some engulf invaders, while others launch sticky tags called antibodies!',
          },
          whoaFact: {
            little: 'Even a runny nose or a warm fever is a sign your defenders are fighting hard!',
            big: 'A mild fever actually helps! Raising your temperature slows germs down while speeding up your white blood cells.',
          },
        },
        {
          id: 'hb-imm-s3',
          sceneStep: 2,
          title: {
            little: 'Super Memory Shields!',
            big: 'Immune Memory & Antibodies',
          },
          narration: {
            little:
              'Here is the coolest superpower: once your immune team beats a germ, it remembers that germ’s face so it can stop it way faster next time!',
            big:
              'Just like your brain remembers science facts, memory cells in your immune system keep blueprints (antibodies) for germs they have beaten before—ready for instant defense!',
          },
        },
        {
          id: 'hb-imm-s4',
          sceneStep: 3,
          title: {
            little: 'How You Help Your Team!',
            big: 'Helping Your Immune System Win',
          },
          narration: {
            little:
              'Want to give your germ-fighters superpowers? Wash your hands with soap, eat colorful fruits and veggies, and get cozy sleep every night!',
            big:
              'You can team up with your immune system! Washing with soap breaks germs apart, colorful veggies provide vitamins, and sleep recharges your white blood cells.',
          },
        },
      ],
      memoryCards: [
        {
          id: 'card-imm-skin',
          lessonId: 'hb-immune',
          segmentId: 'human-body',
          title: 'Skin Castle Wall',
          emoji: '🏰',
          factSummary: {
            little: 'Your skin blocks germs from getting inside, like a castle wall!',
            big: 'Skin and nose mucus form your body’s first barrier against germs.',
          },
        },
        {
          id: 'card-imm-wbc',
          lessonId: 'hb-immune',
          segmentId: 'human-body',
          title: 'White Blood Cell Heroes',
          emoji: '🦸',
          factSummary: {
            little: 'White blood cells patrol your blood and gobble up sneaky germs.',
            big: 'White blood cells hunt down and destroy invading bacteria and viruses.',
          },
        },
        {
          id: 'card-imm-memory',
          lessonId: 'hb-immune',
          segmentId: 'human-body',
          title: 'Immune Memory',
          emoji: '🎯',
          factSummary: {
            little: 'Your immune team remembers germs it beat so it stops them faster next time!',
            big: 'Memory cells and antibodies help your immune system recognize repeat germs.',
          },
        },
        {
          id: 'card-imm-soap',
          lessonId: 'hb-immune',
          segmentId: 'human-body',
          title: 'Soap + Sleep Boost',
          emoji: '🧼',
          factSummary: {
            little: 'Washing with soap, eating veggies, and sleeping help your germ fighters!',
            big: 'Soap, nutritious food, and sleep keep your immune system strong.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-imm-1',
          cardId: 'card-imm-wbc',
          prompt: {
            little: 'Which superhero cells ride in your blood to gobble up sneaky germs?',
            big: 'Which cells in your bloodstream hunt down and destroy invading germs?',
          },
          options: {
            little: ['White Blood Cells', 'Rainbow Sprinkles', 'Toothbrushes'],
            big: [
              'Bone Marrow Bricks',
              'White Blood Cells',
              'Vocal Cords',
              'Taste Buds',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'They are named after a bright color—_____ Blood Cells!',
            big: 'Red blood cells carry oxygen; ______ blood cells fight germs!',
          },
          explanation: {
            little: 'Zap! White blood cells are your mighty germ-fighting superheroes!',
            big: 'Awesome! White blood cells patrol every drop of blood looking for invaders.',
          },
        },
        {
          id: 'q-imm-2',
          cardId: 'card-imm-skin',
          prompt: {
            little: 'What is your body’s very first castle wall that keeps germs outside?',
            big: 'What serves as your immune system’s first outer wall against germs?',
          },
          options: {
            little: ['Your Skin!', 'Your Hairbrush', 'Your Pillow'],
            big: ['Your Skeleton', 'Your Skin', 'Your Stomach Acid', 'Your Diaphragm'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It wraps all around the outside of you!',
            big: 'It covers you from head to toe—actually your largest organ!',
          },
          explanation: {
            little: 'Yes! Your skin protects you from head to toe!',
            big: 'Spot on! Unbroken skin keeps millions of germs out every single day.',
          },
        },
        {
          id: 'q-imm-3',
          cardId: 'card-imm-memory',
          prompt: {
            little: 'What superpower does your immune team have after beating a germ once?',
            big: 'How do memory cells and antibodies help if the same germ returns later?',
          },
          options: {
            little: [
              'It remembers the germ and beats it faster!',
              'It invites the germ to a party',
              'It forgets how to breathe',
            ],
            big: [
              'They ask the germ to leave politely',
              'They recognize it immediately and fight it much faster',
              'They turn the germ into calcium',
              'They wait a month before reacting',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Just like remembering a friend’s face!',
            big: 'They keep a "wanted poster" (antibody blueprint) ready!',
          },
          explanation: {
            little: 'Woohoo! Immune memory makes your defenses smarter every time!',
            big: 'Correct! That rapid memory response is how immunity protects you.',
          },
        },
        {
          id: 'q-imm-4',
          cardId: 'card-imm-soap',
          prompt: {
            little: 'What simple habit washes germs right off your hands before eating?',
            big: 'Which daily habits give your immune system the biggest boost?',
          },
          options: {
            little: ['Washing with soap & water!', 'Skipping sleep', 'Staring at the ceiling'],
            big: [
              'Staying up all night',
              'Washing hands with soap, eating veggies, and sleeping well',
              'Never moving your muscles',
              'Holding your breath',
            ],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'Lots of bubbles for 20 seconds!',
            big: 'Think clean hands + healthy fuel + rest!',
          },
          explanation: {
            little: 'Sparkly clean! Soap pops germs right apart!',
            big: 'Nailed it! Soap breaks apart germ shells while good food and sleep fuel your cells.',
          },
        },
      ],
    },
  ],
};
