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
    /* ---------------------------------------------------------------------- */
    /* 1. SKELETAL SYSTEM                                                     */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-skeleton',
      order: 1,
      title: 'The Super Skeleton',
      subtitle: {
        little: '206 strong bones that hold you up and protect you!',
        big: 'Your 206-bone frame, growth plates, joints & living marrow',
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
      estimatedMinutes: { little: 8, big: 10 },
      videos: [
        {
          youtubeId: 'vRuh9aBwUdM',
          title: 'Your Super Skeleton!',
          channel: 'SciShow Kids',
          summary: 'Jessi and Squeaks explore why we have bones, how joints bend, and how skeletons keep us standing tall.',
          bestFor: 'all',
        },
        {
          youtubeId: 'VHCCgrNSSOg',
          title: 'The Skeletal System — Bones for Kids',
          channel: 'Smile and Learn',
          summary: 'A guided tour of the skull, spine, ribs, femur, and how calcium and exercise keep bones super strong.',
          bestFor: 'big',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/skeleton-real.jpg',
          title: 'Real Mounted Human Skeleton',
          badge: '📸 Museum Photograph',
          darkBg: true,
          caption: {
            little: 'Look at the real skull, curved ribs, stacked backbone, and long arm and leg bones!',
            big: 'Real human skeleton photograph: notice how the skull, 12 pairs of ribs, spine, pelvis, and limbs fit together like precision architecture.',
          },
        },
        {
          src: '/images/anatomy/hand-xray-kid.jpg',
          title: 'Real X-Ray of an 8-Year-Old’s Hand!',
          badge: '🩻 Real Kid X-Ray',
          darkBg: true,
          caption: {
            little: 'Count all 27 tiny bones in a kid’s hand! See the little dark gaps near the wrist? That is where kid bones are still growing!',
            big: 'Actual radiograph of an 8-year-old’s hand! Notice the dark lines near the bone ends—those are cartilage growth plates (epiphyseal plates) where new bone grows taller!',
          },
        },
        {
          src: '/images/anatomy/chest-xray.jpg',
          title: 'Real Hospital Chest X-Ray',
          badge: '🩻 Clinical Radiograph',
          darkBg: true,
          caption: {
            little: 'White ribs wrap around your dark air-filled lungs and the bright heart shadow in the middle!',
            big: 'Clinical posteroanterior chest radiograph: dense calcium bones absorb X-rays (white) while air-filled lungs let rays pass right through (dark).',
          },
        },
        {
          src: '/images/anatomy/bones-types.jpg',
          title: 'The 5 Shapes of Human Bones',
          badge: '🔬 3D Medical Chart',
          darkBg: false,
          caption: {
            little: 'Bones come in cool shapes! Long bones for legs, flat bones for ribs, and bumpy bones for your spine!',
            big: 'Scientists classify bones by shape: Long (femur), Short (wrist carpals), Flat (sternum & skull), Irregular (vertebrae), and Sesamoid (kneecap/patella).',
          },
        },
      ],
      labPrompt: {
        little: 'Tap all 5 numbered bones on the real skeleton photo, and switch to Chest X-Ray!',
        big: 'Inspect all 5 skeletal regions on the real photograph, test the X-Ray Filter, and compare with the Hospital Chest X-Ray!',
      },
      slides: [
        {
          id: 'hb-skel-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/skeleton-real.jpg',
            title: 'Real Human Skeleton Photograph',
            badge: '📸 Real Photo',
            darkBg: true,
            caption: {
              little: 'Your 206 bones are your strong frame inside!',
              big: 'An adult human skeleton has 206 living bones supporting every muscle and organ.',
            },
          },
          title: {
            little: 'Meet Your Inner Frame!',
            big: 'Your Living 206-Bone Framework',
          },
          narration: {
            little:
              'If you had no bones, you would be as floppy as a jellyfish! Your skeleton is your strong frame inside that helps you stand tall, jump, and hug!',
            big:
              'Without bones, your body would collapse like a jellyfish! Your skeletal system provides a rigid internal scaffold (endoskeleton) so you can stand upright, sprint, and climb.',
          },
          tryItNow: {
            little: 'Gently tap your knuckles and your shin—feel how rock-hard your bones are under your skin!',
            big: 'Feel along your collarbone (clavicle) from your neck to your shoulder—it acts like a strut holding your shoulders wide!',
          },
          whoaFact: {
            little: 'Babies are born with around 300 soft bones, and some join together as you grow!',
            big: 'Babies start with ~300 softer bones; many fuse together as you grow into 206 adult bones!',
          },
        },
        {
          id: 'hb-skel-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/chest-xray.jpg',
            title: 'Real Hospital Chest X-Ray',
            badge: '🩻 Real X-Ray',
            darkBg: true,
            caption: {
              little: 'See the white rib cage wrapping around the lungs and heart!',
              big: 'Hard calcium ribs block X-rays to show bright white armor around your heart and lungs.',
            },
          },
          title: {
            little: 'Built-In Body Armor!',
            big: 'Bones as Living Protective Armor',
          },
          narration: {
            little:
              'Your skull is like a hard bike helmet for your brain. And look at this real X-ray: your rib cage is like a cozy shield protecting your heart and lungs!',
            big:
              'Certain bones act like medieval armor. Your 22-bone skull shields your delicate brain, while 12 pairs of curved ribs wrap around your heart and lungs like a shock-absorbing cage.',
          },
          scienceWord: {
            term: 'Vertebrae',
            pronunciation: 'VUR-tuh-bray',
            meaning: {
              little: 'The 33 bumpy stacked bones that build your backbone!',
              big: 'The 33 interlocking ring-shaped bones of your spine that protect your spinal cord.',
            },
          },
          tryItNow: {
            little: 'Take a giant deep breath with your hands on your sides—feel your ribs expand outward!',
            big: 'Run your fingers down the middle of your back to feel the ridges of your stacked vertebrae!',
          },
        },
        {
          id: 'hb-skel-s3',
          sceneStep: 2,
          photo: {
            src: '/images/anatomy/hand-xray-kid.jpg',
            title: 'Real X-Ray of an 8-Year-Old’s Hand!',
            badge: '🩻 Kid Hand X-Ray',
            darkBg: true,
            caption: {
              little: 'Look at all 27 tiny bones and bendy finger joints in a real kid’s hand!',
              big: 'See the dark lines near the bone ends? Those are growth plates where kids’ bones actively grow longer!',
            },
          },
          title: {
            little: 'Bendy Hinges & Growing Kid Bones!',
            big: 'Joints & Kids’ Cartilage Growth Plates',
          },
          narration: {
            little:
              'Bones are hard, so how do you wave or wiggle your fingers? Where two bones meet is a bendy spot called a joint! Look at this real kid hand X-ray—each hand has 27 tiny bones!',
            big:
              'Solid bones cannot bend on their own—they meet at joints (like hinge knees/elbows and ball-and-socket shoulders). Even cooler: look at the dark gaps in this 8-year-old’s hand X-ray—those are growth plates turning soft cartilage into new bone as you grow!',
          },
          scienceWord: {
            term: 'Cartilage',
            pronunciation: 'KAR-tih-lij',
            meaning: {
              little: 'Smooth, rubbery padding between bones (and inside your ears and nose tip)!',
              big: 'Flexible, smooth connective tissue that cushions joints and forms kids’ bone growth plates.',
            },
          },
          tryItNow: {
            little: 'Wiggle the tip of your nose and bend your ear—that stretchy stuff is cartilage!',
            big: 'Open and close your fingers while watching the back of your hand—27 bones and dozens of tiny joints moving in sync!',
          },
        },
        {
          id: 'hb-skel-s4',
          sceneStep: 3,
          photo: {
            src: '/images/anatomy/bones-types.jpg',
            title: 'The 5 Shapes of Human Bones',
            badge: '🔬 3D Medical Chart',
            darkBg: false,
            caption: {
              little: 'Long bones, flat bones, tiny wrist bones, and even your kneecap!',
              big: 'Each bone shape is engineered for a specific job: leverage, armor, flexibility, or tendon protection.',
            },
          },
          title: {
            little: 'Bones Are Alive Inside!',
            big: 'Living Bone Marrow: Your Blood Factory',
          },
          narration: {
            little:
              'Surprise! Your bones are alive! Inside your big bones is soft, spongy bone marrow that makes millions of brand-new red and white blood cells every single day!',
            big:
              'Bones look dry in Halloween pictures, but yours are living, blood-rich tissue! Inside long and flat bones lives spongy red bone marrow—a 24/7 factory producing millions of fresh blood cells every second.',
          },
          scienceWord: {
            term: 'Bone Marrow',
            pronunciation: 'Bohn MAIR-oh',
            meaning: {
              little: 'Soft jelly-like center inside big bones that makes brand-new blood cells!',
              big: 'Spongy tissue inside bones containing stem cells that manufacture red blood cells, white blood cells, and platelets.',
            },
          },
          whoaFact: {
            little: 'The tiniest bone in your whole body hides inside your ear—smaller than a grain of rice!',
            big: 'Your smallest bone (the stapes in your middle ear) is 3 mm tiny, while your longest is your femur (thigh bone)!',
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
            big: 'An adult human skeleton has 206 living bones (babies start with ~300).',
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
            big: 'The skull (cranium) acts as hard armor protecting your brain.',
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
            big: '12 pairs of ribs form a protective shield around your heart and lungs.',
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
            big: 'Think of the 22 fused bones forming a bony dome at the top of your skeleton.',
          },
          explanation: {
            little: 'Yay! Your skull is a tough bone helmet keeping your brain safe!',
            big: 'Spot on! Your skull (cranium) wraps completely around your delicate brain.',
          },
        },
        {
          id: 'q-skel-2',
          cardId: 'card-skel-ribs',
          prompt: {
            little: 'What important organs does your rib cage hug and protect?',
            big: 'Which vital organs sit safely inside your thoracic rib cage?',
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
            little: 'Remember the real chest X-ray—what beats and breathes inside the white ribs?',
            big: 'Feel your chest—what pumps and inflates behind your 12 pairs of ribs?',
          },
          explanation: {
            little: 'Yes! Your rib cage wraps around your heart and lungs like a shield!',
            big: 'Exactly! Your 12 pairs of curved ribs protect both your heart and your lungs.',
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
            big: 'Nice work! Joints are cushioned by smooth cartilage so bones glide without grinding.',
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
            big: 'Correct! 206 bones—and over half of them are in your hands and feet!',
          },
        },
      ],
    },

    /* ---------------------------------------------------------------------- */
    /* 2. MUSCULAR SYSTEM                                                     */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-muscles',
      order: 2,
      title: 'Mighty Muscles',
      subtitle: {
        little: '600+ stretchy engines that pull your bones!',
        big: 'Striated fibers, collagen tendons & pull-only muscle pairs',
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
      estimatedMinutes: { little: 8, big: 10 },
      videos: [
        {
          youtubeId: 'j918PoWWaB0',
          title: 'How Do Our Bodies Move?',
          channel: 'SciShow Kids',
          summary: 'Learn how muscles, tendons, and bones team up every time you jump, wave, or run!',
          bestFor: 'all',
        },
        {
          youtubeId: 'Vnj9Ay6xmOk',
          title: 'How Your Muscles Grow? — Dr. Binocs',
          channel: 'Peekaboo Kidz',
          summary: 'Discover what happens to microscopic muscle fibers when you play, exercise, eat protein, and sleep!',
          bestFor: 'big',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/muscles.jpg',
          title: 'Real 3D Arm Muscles & White Tendons',
          badge: '🔬 3D Anatomy',
          darkBg: true,
          caption: {
            little: 'See the red striped muscles and shiny white tendon ropes attaching them to the arm bone!',
            big: 'Notice the striated red fibers of the deltoid, biceps brachii, and triceps brachii transitioning into pearly white collagen tendons.',
          },
        },
        {
          src: '/images/anatomy/muscle-fibers.jpg',
          title: 'Zoom Inside a Skeletal Muscle Bundle',
          badge: '🔬 Microscopic Zoom',
          darkBg: false,
          caption: {
            little: 'One big muscle is actually made of thousands of tiny stretchy threads bundled together like a rope!',
            big: 'A skeletal muscle is packed with bundles (fascicles) of thread-like muscle fibers containing microscopic sliding filaments that pull together!',
          },
        },
        {
          src: '/images/anatomy/full-body.jpg',
          title: 'Muscles Wrapping the Whole Body',
          badge: '🔬 Full-Body View',
          darkBg: true,
          caption: {
            little: 'Strong muscles wrap around your arms, legs, shoulders, and core so you can sprint and climb!',
            big: 'Over 600 skeletal muscles cover your frame—your biggest is the gluteus maximus in your hip, and your strongest by force is your jaw muscle!',
          },
        },
      ],
      labPrompt: {
        little: 'Tap the 4 numbered spots on the real arm muscles and slide the Pull Force bar!',
        big: 'Inspect all 4 real anatomical structures (Biceps, Triceps, Deltoid, Tendons) and test agonist vs. antagonist pull tension!',
      },
      slides: [
        {
          id: 'hb-musc-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/muscles.jpg',
            title: 'Realistic 3D Arm Musculature',
            badge: '🔬 3D Anatomy',
            darkBg: true,
            caption: {
              little: 'Over 600 red stretchy muscles power every move you make!',
              big: 'Skeletal muscles attach across joints via tough white tendons to pull bones like levers.',
            },
          },
          title: {
            little: 'Your Body’s 600+ Movers!',
            big: 'Over 600 Mighty Skeletal Muscles',
          },
          narration: {
            little:
              'Bones cannot move by themselves—they need helpers! You have more than 600 stretchy red muscles strapped onto your bones so you can run, hug, blink, and grin!',
            big:
              'Your skeleton is the rigid frame, but muscles are the biological engines! Over 600 skeletal muscles wrap around your bones, turning food energy into pulling force.',
          },
          tryItNow: {
            little: 'Smile as wide as you can, then wiggle your eyebrows—you just used over 15 tiny face muscles!',
            big: 'Clench your jaw gently while touching your cheeks—that bulging muscle (the masseter) is your strongest muscle by bite force!',
          },
        },
        {
          id: 'hb-musc-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/muscle-fibers.jpg',
            title: 'Zoom Inside a Skeletal Muscle',
            badge: '🔬 Microscopic Zoom',
            darkBg: false,
            caption: {
              little: 'Like a giant rope made of thousands of tiny stretchy strings!',
              big: 'Muscle → Fascicle → Muscle Fiber: microscopic strands slide past each other to contract.',
            },
          },
          title: {
            little: 'Muscles Only Pull — Never Push!',
            big: 'How Muscle Fibers Contract & Pull',
          },
          narration: {
            little:
              'Here is a wild secret: muscles can ONLY pull, like pulling a rope—they can NEVER push! Inside every muscle are thousands of tiny threads tied to your bones by tough white cords called tendons.',
            big:
              'Look at this zoom inside a real muscle: bundles of microscopic fibers slide together to shorten (contract) and pull on white collagen tendons anchored into bone. Because fibers can only pull, muscles never push!',
          },
          scienceWord: {
            term: 'Tendon',
            pronunciation: 'TEN-dun',
            meaning: {
              little: 'Super-strong white rope that ties a red muscle tightly onto a hard bone!',
              big: 'Tough, fibrous cord of collagen tissue that anchors skeletal muscle to bone.',
            },
          },
          tryItNow: {
            little: 'Pinch the thick cord right above the back of your heel—that is your giant Achilles tendon!',
            big: 'Feel behind your ankle (Achilles tendon) and inside your elbow crease while flexing—those firm cords are real tendons pulling bone!',
          },
        },
        {
          id: 'hb-musc-s3',
          sceneStep: 2,
          title: {
            little: 'Buddy Muscle Teamwork!',
            big: 'Agonist & Antagonist Muscle Pairs',
          },
          narration: {
            little:
              'Since muscles can only pull, they work in buddy pairs! Your front bicep pulls your arm UP, and your back tricep pulls your arm straight again!',
            big:
              'Because muscles only pull, every bending joint needs an opposing pair! When your biceps brachii contracts to bend your elbow, your triceps brachii relaxes. To straighten your arm, they switch roles!',
          },
          tryItNow: {
            little: 'Put one hand on the front of your upper arm and flex—feel your bicep get short and bumpy!',
            big: 'Hold both the front (bicep) and back (tricep) of your upper arm while bending and straightening—feel them take turns tightening!',
          },
        },
        {
          id: 'hb-musc-s4',
          sceneStep: 3,
          title: {
            little: '3 Types of Muscles — Even While You Sleep!',
            big: 'Skeletal, Smooth & Cardiac Muscles',
          },
          narration: {
            little:
              'You choose when to jump with skeletal muscles. But smooth muscles in your tummy and your cardiac heart muscle work automatically all day and night while you sleep!',
            big:
              'You have 3 distinct muscle types: Voluntary Skeletal muscle (moves bones), Involuntary Smooth muscle (squeezes food through your stomach & intestines), and Cardiac muscle (your tireless heart!).',
          },
          whoaFact: {
            little: 'When you play hard and sleep well, your body repairs tiny muscle threads to make them even stronger!',
            big: 'Exercise creates microscopic tears in muscle fibers—then protein and sleep rebuild them thicker and stronger!',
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
            big: 'Over 600 skeletal muscles work together to move every part of your body.',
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
            big: 'Muscles only contract (pull) on bones; they work in opposing pairs.',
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
            big: 'Collagen tendons are tough cords that attach muscles to bones.',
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
            big: 'Involuntary cardiac and smooth muscles work automatically 24/7.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-musc-1',
          cardId: 'card-musc-pull',
          prompt: {
            little: 'Can a muscle push a bone, or can it ONLY pull a bone?',
            big: 'How do skeletal muscles move your bones?',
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
            big: 'Correct! Muscles only contract (pull), which is why biceps and triceps work as an opposing pair.',
          },
        },
        {
          id: 'q-musc-2',
          cardId: 'card-musc-tendon',
          prompt: {
            little: 'What strong white cord ties a muscle to a bone?',
            big: 'What tough, rope-like collagen tissue connects a muscle to a bone?',
          },
          options: {
            little: ['A Tendon', 'A Shoelace', 'A Feather'],
            big: ['Cartilage', 'A Tendon', 'A Vein', 'A Rib'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It starts with the letter T!',
            big: 'Starts with "Ten..." like the Achilles ______ behind your heel!',
          },
          explanation: {
            little: 'Awesome! Tendons hold muscles tightly onto bones!',
            big: 'Right! Tendons transmit pulling force from muscle fibers straight to bone.',
          },
        },
        {
          id: 'q-musc-3',
          cardId: 'card-musc-count',
          prompt: {
            little: 'About how many muscles are inside your body?',
            big: 'Roughly how many skeletal muscles do you have in your body?',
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
            big: 'Nailed it! Over 600 skeletal muscles power every blink, smile, and sprint.',
          },
        },
        {
          id: 'q-musc-4',
          cardId: 'card-musc-auto',
          prompt: {
            little: 'Which muscle keeps working all night even while you are fast asleep?',
            big: 'Which important muscle works automatically, without you ever thinking about it?',
          },
          options: {
            little: ['Your Heart', 'Your Thumb', 'Your Foot'],
            big: ['Your bicep', 'Your calf muscle', 'Your heart', 'Your finger muscle'],
          },
          correctIndex: { little: 0, big: 2 },
          hint: {
            little: 'Put your hand on your chest—thump-thump!',
            big: 'Cardiac muscle pumps blood every second without you thinking about it!',
          },
          explanation: {
            little: 'Great job! Your heart muscle pumps all day and all night!',
            big: 'Spot on! Your cardiac heart muscle beats automatically nonstop for your whole life!',
          },
        },
      ],
    },

    /* ---------------------------------------------------------------------- */
    /* 3. CIRCULATORY SYSTEM & HEART                                          */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-heart',
      order: 3,
      title: 'The Pumping Heart',
      subtitle: {
        little: 'Thump-thump! Your heart delivers oxygen everywhere!',
        big: '4 chambers, one-way valves, 60,000 miles of vessels & blood cells',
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
      videos: [
        {
          youtubeId: 'tF9-jLZNM10',
          title: 'How to Feel Your Heart Beat',
          channel: 'SciShow Kids',
          summary: 'Find your own pulse and discover why your heart beats faster when you jump and play!',
          bestFor: 'little',
        },
        {
          youtubeId: '_eVG45_iF9U',
          title: 'How Your Heart Works',
          channel: 'Nemours KidsHealth',
          summary: 'Follow a drop of blood through the heart’s four rooms (atria & ventricles), lungs, arteries, and veins!',
          bestFor: 'all',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/heart-3d.jpg',
          title: '3D Anterior Surface of the Human Heart',
          badge: '🫀 3D Anatomy',
          darkBg: false,
          caption: {
            little: 'See the giant red Arch of Aorta on top sending fresh blood out, and the blue Vena Cava bringing blood back!',
            big: 'Notice the branching coronary arteries right on the outside of the heart—they feed the hard-working heart muscle itself!',
          },
        },
        {
          src: '/images/anatomy/heart-chambers.jpg',
          title: 'Cutaway Inside All 4 Heart Chambers!',
          badge: '🔬 3D Cross-Section',
          darkBg: false,
          caption: {
            little: 'Peek inside! Your heart has 4 cozy rooms and one-way doors (valves) that make the "lub-dub" sound!',
            big: 'Oxygen-poor blood (drawn blue in diagrams, but real blood is always red!) enters the Right Atrium → Right Ventricle → Lungs; bright red oxygenated blood returns to the Left Atrium → powerful Left Ventricle → Aorta!',
          },
        },
        {
          src: '/images/anatomy/blood-cells-sem.jpg',
          title: 'Real Blood Cells Under an Electron Microscope',
          badge: '🔬 Real NCI SEM Photo',
          darkBg: true,
          caption: {
            little: 'Left: Red Blood Cell (carries oxygen)! Middle: Yellow Platelet (stops bleeding)! Right: Blue White Blood Cell (fights germs)!',
            big: 'Actual National Cancer Institute SEM micrograph: biconcave erythrocyte (red), clotting thrombocyte/platelet (yellow), and immune leukocyte (blue).',
          },
        },
      ],
      labPrompt: {
        little: 'Test all 4 speeds on the real 3D heart, watch the green EKG line, and view Real Blood Cells!',
        big: 'Compare cardiac output (L/min) and live ECG waveforms from 60 to 170 BPM, then switch to the NCI Electron Micrograph!',
      },
      slides: [
        {
          id: 'hb-heart-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/heart-3d.jpg',
            title: '3D Anterior Human Heart',
            badge: '🫀 3D Anatomy',
            darkBg: false,
            caption: {
              little: 'About the size of your fist—beating 100,000 times a day!',
              big: 'A hollow muscular double-pump with major vessels (Aorta, Vena Cava, Pulmonary Trunk) at the top.',
            },
          },
          title: {
            little: 'A Fist-Sized Superhero Pump',
            big: 'Your Tireless Muscular Double-Pump',
          },
          narration: {
            little:
              'Make a fist with your hand—that is how big your heart is! Every single thump-thump squeezes blood through tiny tubes to every corner of your body!',
            big:
              'Clench your fist: your heart is roughly that size! Sitting slightly left of center behind your sternum, it beats about 100,000 times every day—over 35 million times a year!',
          },
          tryItNow: {
            little: 'Place your hand flat over the center-left of your chest and sit super still—can you feel it thump?',
            big: 'Press 2 gentle fingers (not your thumb!) on the side of your neck under your jaw to feel your real arterial pulse!',
          },
        },
        {
          id: 'hb-heart-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/heart-chambers.jpg',
            title: 'Inside the 4 Chambers & Valves',
            badge: '🔬 3D Cutaway',
            darkBg: false,
            caption: {
              little: 'Two rooms on top (Atria) and two strong rooms on the bottom (Ventricles)!',
              big: 'One-way valves (Tricuspid, Pulmonary, Mitral, Aortic) snap shut after each squeeze—creating the "lub-dub" heartbeat!',
            },
          },
          title: {
            little: '4 Rooms & One-Way Doors Inside!',
            big: 'Inside the 4 Chambers & Heart Valves',
          },
          narration: {
            little:
              'Peek inside this real 3D cutaway! Your heart has 4 rooms—2 upstairs and 2 downstairs—with little one-way flap doors called valves that snap shut to make the "lub-dub" sound!',
            big:
              'Your heart is actually TWO side-by-side pumps! The right side pumps used blood to your lungs for oxygen. The thicker left side blasts fresh oxygen-rich blood through your entire body. One-way valves prevent blood from flowing backward!',
          },
          scienceWord: {
            term: 'Ventricle',
            pronunciation: 'VEN-trih-kul',
            meaning: {
              little: 'The two strong bottom rooms of your heart that squeeze blood out!',
              big: 'The muscular lower chambers of the heart that pump blood to the lungs (right) and the body (left).',
            },
          },
        },
        {
          id: 'hb-heart-s3',
          sceneStep: 2,
          photo: {
            src: '/images/anatomy/blood-cells-sem.jpg',
            title: 'Real Blood Cells (Electron Microscope)',
            badge: '🔬 Real NCI SEM',
            darkBg: true,
            caption: {
              little: 'Red donut cells carry oxygen, yellow platelets make scabs, and blue white cells fight germs!',
              big: 'A single drop of blood holds about 5 million biconcave red blood cells packed with iron-rich hemoglobin!',
            },
          },
          title: {
            little: 'Zoom Into Real Blood Cells!',
            big: 'Red Cells, Platelets & White Blood Cells',
          },
          narration: {
            little:
              'Look at this REAL microscope picture! Red blood cells look like squishy red donuts carrying fresh oxygen. Yellow platelets patch up scraped knees, and blue white blood cells chase germs!',
            big:
              'This real National Cancer Institute electron micrograph shows the 3 heroes in every drop of blood: iron-rich red blood cells (carrying O₂), sticky platelets (sealing cuts), and white blood cells (immune defense)!',
          },
          whoaFact: {
            little: 'If you lined up all your blood tubes, they could wrap around planet Earth MORE than twice!',
            big: 'You have ~60,000 miles of arteries, veins, and microscopic capillaries—enough to circle Earth twice!',
          },
        },
        {
          id: 'hb-heart-s4',
          sceneStep: 3,
          title: {
            little: 'Arteries Go Away, Veins Come Back!',
            big: 'Arteries, Veins & Exercise Heart Rate',
          },
          narration: {
            little:
              'Remember this easy trick: A is for Artery, A is for AWAY from the heart! Veins bring blood BACK home. When you run and jump, your heart speeds up to bring extra oxygen!',
            big:
              'Arteries carry high-pressure oxygenated blood AWAY from the heart; Veins return used blood BACK. When you sprint, muscles burn more fuel and demand oxygen fast—doubling or tripling your cardiac output!',
          },
          tryItNow: {
            little: 'Do 10 big jumping jacks right now, then feel your chest—did your heartbeat speed up?!',
            big: 'Count your pulse for 10 seconds sitting down, then do 15 jumping jacks and count again—multiply by 6 for your BPM!',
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
            big: 'Your 4-chambered heart muscle is roughly the size of your clenched fist.',
          },
        },
        {
          id: 'card-heart-oxygen',
          lessonId: 'hb-heart',
          segmentId: 'human-body',
          title: 'Oxygen Delivery',
          emoji: '🚚',
          factSummary: {
            little: 'Red blood cells carry fresh oxygen to every part of your body.',
            big: 'Biconcave red blood cells carry oxygen via hemoglobin to every cell.',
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
            big: 'Exercise boosts heart rate and cardiac output to fuel working muscles.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-heart-1',
          cardId: 'card-heart-size',
          prompt: {
            little: 'About how big is your heart right now?',
            big: 'About how big is your heart?',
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
            big: 'Right on! And inside that fist-sized pump sit 4 muscular chambers and 4 one-way valves.',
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
            big: 'Correct! Iron-rich hemoglobin inside red blood cells binds oxygen in your lungs.',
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
            big: 'Spot on! Arteries (like the giant Aorta) go Away from the heart, and Veins bring blood back.',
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
            big: 'Exactly! Working muscles demand more oxygen, so your heart speeds up cardiac output.',
          },
        },
      ],
    },

    /* ---------------------------------------------------------------------- */
    /* 4. RESPIRATORY SYSTEM & LUNGS                                          */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-lungs',
      order: 4,
      title: 'Breathe In, Breathe Out',
      subtitle: {
        little: 'Spongy pink lungs that fill up like balloons!',
        big: 'Trachea, bronchial tree, 300M alveoli & diaphragm mechanics',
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
      estimatedMinutes: { little: 8, big: 10 },
      videos: [
        {
          youtubeId: 'mOKmjYwfDGU',
          title: 'The Respiratory System — Dr. Binocs',
          channel: 'Peekaboo Kidz',
          summary: 'Follow a breath of air down your windpipe into your lungs and watch the diaphragm in action!',
          bestFor: 'little',
        },
        {
          youtubeId: '0giiDDBJVQU',
          title: 'How Your Lungs Work',
          channel: 'Nemours KidsHealth',
          summary: 'Explore the trachea, bronchioles, microscopic alveoli air sacs, and how voice boxes make sound!',
          bestFor: 'all',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/lungs.jpg',
          title: '3D Lungs, Bronchial Tree & Diaphragm',
          badge: '🫁 3D Anatomy',
          darkBg: true,
          caption: {
            little: 'See the white ringed windpipe, the pink branching air tree inside both lungs, and the curved diaphragm muscle underneath!',
            big: 'Notice the ringed cartilaginous trachea, branching bronchial tree, the smaller 2-lobed left lung (cardiac notch), and the muscular thoracic diaphragm.',
          },
        },
        {
          src: '/images/anatomy/trachea-alveoli.jpg',
          title: 'Close-Up of Trachea & Bronchial Airways',
          badge: '🔬 3D Medical Chart',
          darkBg: false,
          caption: {
            little: 'Air tubes branch smaller and smaller until they reach millions of tiny bubbles called alveoli!',
            big: 'Detailed anatomy of the larynx (voice box), C-shaped tracheal rings, primary bronchi, and microscopic alveoli where O₂ enters the blood.',
          },
        },
        {
          src: '/images/anatomy/chest-xray.jpg',
          title: 'Real Lungs on a Hospital X-Ray',
          badge: '🩻 Real X-Ray',
          darkBg: true,
          caption: {
            little: 'The two big dark shapes inside the white ribs are real air-filled lungs!',
            big: 'Because air lets X-rays pass right through, healthy inflated lungs look dark on a real radiograph while the dome of the diaphragm curves cleanly below.',
          },
        },
      ],
      labPrompt: {
        little: 'Press Inhale and Exhale to watch the real 3D lungs expand, and tap all 4 numbered spots!',
        big: 'Control the Spirometer (1,200–2,400 mL) and inspect the trachea, bronchial tree, cardiac notch, and diaphragm!',
      },
      slides: [
        {
          id: 'hb-lung-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/lungs.jpg',
            title: '3D Lungs, Trachea & Diaphragm',
            badge: '🫁 3D Anatomy',
            darkBg: true,
            caption: {
              little: 'Two spongy pink lungs fill up with fresh air 20,000 times a day!',
              big: 'Air descends the ringed trachea into two spongy lungs; your left lung is slightly smaller to leave space for your heart.',
            },
          },
          title: {
            little: 'Two Spongy Air Heroes',
            big: 'Your Spongy Pair of Lungs & Windpipe',
          },
          narration: {
            little:
              'Take a big, deep breath! Where did that air go? Down your ringed windpipe into two squishy, pink sponges inside your chest called your lungs!',
            big:
              'Every breath enters your nose (which warms and filters dust!), travels down your cartilaginous windpipe (trachea), and fills two spongy pink lungs inside your rib cage.',
          },
          whoaFact: {
            little: 'Your left lung is a tiny bit smaller to leave cozy room for your heart!',
            big: 'Your right lung has 3 lobes, while your left lung has 2 lobes and a curved "cardiac notch" to fit your heart!',
          },
        },
        {
          id: 'hb-lung-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/trachea-alveoli.jpg',
            title: 'Inside the Trachea & Airway Tree',
            badge: '🔬 3D Medical Zoom',
            darkBg: false,
            caption: {
              little: 'Your airway branches like an upside-down tree into tiny air bubbles!',
              big: 'Bronchi branch over 20 times into microscopic alveoli sacs wrapped in tiny blood capillaries.',
            },
          },
          title: {
            little: '300 Million Tiny Air Bubbles!',
            big: 'Alveoli: Where Oxygen Jumps Into Blood',
          },
          narration: {
            little:
              'Inside your lungs, air tubes branch like a tree into 300 million microscopic bubbles called alveoli! They hand fresh OXYGEN to your blood and breathe out waste CARBON DIOXIDE that trees love!',
            big:
              'Your airways branch like an inverted tree ending in ~300 million grape-like sacs called alveoli. Their walls are only one cell thick—allowing fresh O₂ to diffuse into red blood cells while waste CO₂ exits!',
          },
          scienceWord: {
            term: 'Alveoli',
            pronunciation: 'al-VEE-oh-lye',
            meaning: {
              little: 'Millions of tiny grape-like air bubbles inside your lungs!',
              big: 'Microscopic air sacs at the tips of bronchioles where oxygen and carbon dioxide swap with the blood.',
            },
          },
        },
        {
          id: 'hb-lung-s3',
          sceneStep: 2,
          title: {
            little: 'The Secret Breathing Muscle',
            big: 'How Your Diaphragm Powers Every Breath',
          },
          narration: {
            little:
              'Under your lungs lives a flat dome muscle called your diaphragm. When it pulls DOWN, your lungs puff up with air! When it relaxes and floats back UP, your springy lungs let the air whoosh out!',
            big:
              'Lungs have no muscles of their own! A dome-shaped sheet of muscle underneath—your diaphragm—flattens downward to lower air pressure so outside air rushes in, then relaxes upward to exhale.',
          },
          scienceWord: {
            term: 'Diaphragm',
            pronunciation: 'DY-uh-fram',
            meaning: {
              little: 'The curved muscle floor under your lungs that pulls down to help you breathe in!',
              big: 'The dome-shaped breathing muscle separating your chest from your belly.',
            },
          },
          tryItNow: {
            little: 'Put your hand on your belly and take a giant belly breath—feel your belly puff out as your diaphragm pulls down!',
            big: 'Place one hand on your lower ribs and inhale slowly—feel your diaphragm and intercostal rib muscles expand your chest!',
          },
        },
        {
          id: 'hb-lung-s4',
          sceneStep: 3,
          photo: {
            src: '/images/anatomy/chest-xray.jpg',
            title: 'Real Air-Filled Lungs on X-Ray',
            badge: '🩻 Real X-Ray',
            darkBg: true,
            caption: {
              little: 'Air flowing back up your windpipe also wiggles your voice box so you can sing!',
              big: 'Exhaled air vibrates vocal cords inside your larynx (at the top of the trachea) to create speech and music!',
            },
          },
          title: {
            little: 'Voice Box Magic!',
            big: 'How Exhaled Air Lets You Speak & Sing',
          },
          narration: {
            little:
              'Air rushing back up your windpipe also passes two stretchy bands in your throat—your voice box! When they wiggle, you can talk, whisper, laugh, and sing!',
            big:
              'At the top of your trachea sits your larynx (voice box) holding two elastic vocal cords. Exhaled air vibrates them hundreds of times per second to create your unique voice!',
          },
          tryItNow: {
            little: 'Put two fingers gently on the front of your throat and hum "Mmmmm!"—feel the buzz!',
            big: 'Touch your throat while humming a low note, then a high note—feel your vocal cords tighten to vibrate faster!',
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
            little: 'Air slides down your ringed windpipe to reach your lungs.',
            big: 'Your trachea (windpipe) is the cartilage-ringed tube carrying air to your lungs.',
          },
        },
        {
          id: 'card-lung-diaphragm',
          lessonId: 'hb-lungs',
          segmentId: 'human-body',
          title: 'The Diaphragm Muscle',
          emoji: '🎈',
          factSummary: {
            little: 'The diaphragm muscle under your lungs pulls down to help air rush in, then relaxes to let it out.',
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
            big: 'Alveoli absorb oxygen into blood and exhale waste carbon dioxide.',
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
            big: 'Your left lung has 2 lobes and a cardiac notch to make space for your heart.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-lung-1',
          cardId: 'card-lung-diaphragm',
          prompt: {
            little: 'What flat muscle under your lungs pulls down to help air rush in?',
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
            little: 'Hooray! Your diaphragm pulls down to fill your lungs with air!',
            big: 'Correct! When your diaphragm flattens down, chest pressure drops and air rushes in.',
          },
        },
        {
          id: 'q-lung-2',
          cardId: 'card-lung-co2',
          prompt: {
            little: 'When you breathe OUT, what waste gas leaves your lungs (that trees love)?',
            big: 'Which waste gas do your alveoli exhale for plants and trees to absorb?',
          },
          options: {
            little: ['Carbon Dioxide', 'Orange Soda', 'Snowflakes'],
            big: ['Nitrogen', 'Carbon Dioxide', 'Helium', 'Steam'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It starts with C—Carbon Di-ox-ide!',
            big: 'Abbreviated CO₂—plants absorb it during photosynthesis!',
          },
          explanation: {
            little: 'Great job! You breathe in oxygen and breathe out carbon dioxide!',
            big: 'Spot on! You exhale CO₂, and plants turn it right back into fresh O₂!',
          },
        },
        {
          id: 'q-lung-3',
          cardId: 'card-lung-trachea',
          prompt: {
            little: 'What is the air tube in your throat called that leads to your lungs?',
            big: 'What is the scientific name for your cartilage-ringed windpipe?',
          },
          options: {
            little: ['Windpipe (Trachea)', 'Leg Bone', 'Garden Hose'],
            big: ['Trachea', 'Spine', 'Ventricle', 'Pancreas'],
          },
          correctIndex: { little: 0, big: 0 },
          hint: {
            little: 'Wind goes down this pipe!',
            big: 'It has firm C-shaped cartilage rings you can feel on the front of your neck.',
          },
          explanation: {
            little: 'Yes! Air slides right down your windpipe into your lungs!',
            big: 'Nice! Your trachea keeps your airway open on every single breath.',
          },
        },
        {
          id: 'q-lung-4',
          cardId: 'card-lung-heartspace',
          prompt: {
            little: 'Why is your left lung a tiny bit smaller than your right lung?',
            big: 'Why does your left lung have 2 lobes and a curved notch?',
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
            big: 'Exactly right! That curved indent is called the cardiac notch.',
          },
        },
      ],
    },

    /* ---------------------------------------------------------------------- */
    /* 5. DIGESTIVE SYSTEM                                                    */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-digestion',
      order: 5,
      title: 'The Food Adventure',
      subtitle: {
        little: 'Follow real food through your tummy & intestines!',
        big: 'Enzymes, peristalsis, gastric acid & 20-foot intestinal villi',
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
      videos: [
        {
          youtubeId: 'ZBZWgrfZFbU',
          title: 'The Digestive System — Dr. Binocs',
          channel: 'Peekaboo Kidz',
          summary: 'Join Dr. Binocs on an animated ride from your mouth and esophagus all the way through your intestines!',
          bestFor: 'little',
        },
        {
          youtubeId: 'Og5xAdC8EUI',
          title: 'How Your Digestive System Works',
          channel: 'TED-Ed',
          summary: 'A fascinating deep dive into enzymes, stomach acid, liver bile, and how food turns into energy for every cell!',
          bestFor: 'big',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/digestion-3d.jpg',
          title: 'Complete 3D Human Digestive System',
          badge: '🔬 3D Anatomy',
          darkBg: false,
          caption: {
            little: 'Trace the whole food trail: Mouth → Esophagus → Stomach (under the brown Liver) → Small Intestine → Large Intestine!',
            big: 'Full gastrointestinal tract inside a translucent torso: notice how the liver, gallbladder, and yellow pancreas connect to help digest fats and sugars!',
          },
        },
        {
          src: '/images/anatomy/small-intestine-villi.jpg',
          title: 'Zoom Inside the Small Intestine Wall!',
          badge: '🔬 3D Cross-Section',
          darkBg: false,
          caption: {
            little: 'Look at the velvety bumps inside your small intestine! Tiny finger-like villi soak up vitamins and pass them right into your blood!',
            big: 'Cross-section of the small intestine wall showing folded mucosal rings covered in millions of microscopic villi—giving it a surface area of roughly 30 square meters, about half a badminton court!',
          },
        },
      ],
      labPrompt: {
        little: 'Pick a real snack and tap all 5 stops on the 3D human body to charge Fuel to 100%!',
        big: 'Trace a food bolus across all 5 GI stations on the 3D anatomy model and read each organ’s pH and metric!',
      },
      slides: [
        {
          id: 'hb-dig-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/digestion-3d.jpg',
            title: 'Complete 3D Digestive System',
            badge: '🔬 3D Anatomy',
            darkBg: false,
            caption: {
              little: 'A 30-foot-long food factory packed neatly inside your belly!',
              big: 'From mouth to exit, your digestive tract is a continuous ~30-foot muscular assembly line.',
            },
          },
          title: {
            little: 'Chomp, Chew & Slide!',
            big: 'Station 1: Mouth, Saliva & Peristalsis',
          },
          narration: {
            little:
              'Your food adventure starts in your mouth! Teeth mash food up and spit makes it mushy. Then it slides down a smooth muscular slide called your esophagus!',
            big:
              'Digestion begins the moment you chew! Salivary glands release enzymes that start turning starches into sugar. Then ring-like muscles squeeze food down your esophagus—a wave called peristalsis that even works upside down!',
          },
          scienceWord: {
            term: 'Peristalsis',
            pronunciation: 'per-ih-STAL-sis',
            meaning: {
              little: 'Squeezing muscle waves that push food down like squeezing a toothpaste tube!',
              big: 'Involuntary waves of smooth muscle contractions that move food along your esophagus and intestines.',
            },
          },
        },
        {
          id: 'hb-dig-s2',
          sceneStep: 1,
          title: {
            little: 'The Bubbly Tummy Blender',
            big: 'Station 2: Stomach Acid, Liver & Pancreas',
          },
          narration: {
            little:
              'Plop! Food lands in your stretchy J-shaped stomach bag! Special tummy juices churn and squish it into smooth soup—and kill sneaky germs on your food!',
            big:
              'Your muscular stomach churns food for 2–4 hours with strong hydrochloric acid (pH ~2!) and enzymes. Right next door, your liver makes bile to break up fats while your pancreas adds super-enzymes!',
          },
          tryItNow: {
            little: 'Put your hand just below your left ribs—that is right where your J-shaped stomach sits!',
            big: 'After eating a snack, listen closely to your belly—those gurgling sounds are smooth muscles churning food and gas!',
          },
        },
        {
          id: 'hb-dig-s3',
          sceneStep: 2,
          photo: {
            src: '/images/anatomy/small-intestine-villi.jpg',
            title: 'Inside the Small Intestine Wall',
            badge: '🔬 3D Villi Zoom',
            darkBg: false,
            caption: {
              little: 'Velvety folds soak up vitamins and sugar straight into your blood!',
              big: 'Millions of finger-like villi dramatically multiply surface area for rapid nutrient absorption.',
            },
          },
          title: {
            little: 'The 20-Foot Nutrient Tunnel!',
            big: 'Station 3: Small Intestine & Microscopic Villi',
          },
          narration: {
            little:
              'Look inside the winding Small Intestine! Even though it is called "small," it is taller than a giraffe if uncurled—and its velvety bumps soak up all your vitamins and energy for your blood!',
            big:
              'Uncurled, an adult’s small intestine stretches ~20 feet! Its inner wall is lined with millions of velvety, finger-like projections called villi packed with tiny blood vessels that absorb glucose, amino acids, and vitamins.',
          },
          scienceWord: {
            term: 'Villi',
            pronunciation: 'VIL-eye',
            meaning: {
              little: 'Millions of tiny soft fingers lining your small intestine to grab food energy!',
              big: 'Microscopic finger-like projections on the small intestine wall that absorb nutrients into blood.',
            },
          },
          whoaFact: {
            little: 'Your small intestine is taller than a full-grown giraffe if you uncurl it!',
            big: 'If you flattened out all the microscopic folds and villi inside your small intestine, they would cover about half a badminton court! (Scientists used to say a tennis court, but newer measurements in 2014 found it is smaller.)',
          },
        },
        {
          id: 'hb-dig-s4',
          sceneStep: 3,
          title: {
            little: 'Water Saver & Friendly Gut Helpers!',
            big: 'Station 4: Large Intestine & Microbiome',
          },
          narration: {
            little:
              'Last stop is the wider Large Intestine! It sips back leftover water so your body stays hydrated, and billions of friendly tummy helpers make extra vitamins before waste leaves!',
            big:
              'Leftover fiber and water enter the 5-foot Large Intestine (colon), which reclaims water and electrolytes. Trillions of friendly gut bacteria live here, helping break down plant fiber and synthesize vitamin K!',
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
            big: 'The esophagus uses muscular peristalsis waves to push food to the stomach.',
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
            big: 'Stomach muscles churn food with pH 2 acid and enzymes into liquid chyme.',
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
            big: 'Microscopic villi inside the 20-foot small intestine absorb nutrients into blood.',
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
            big: 'The large intestine (colon) absorbs remaining water before waste exits.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-dig-1',
          cardId: 'card-dig-esophagus',
          prompt: {
            little: 'What is the food tube called that carries swallowed food down to your stomach?',
            big: 'Which muscular tube uses peristalsis to move food from your throat to your stomach?',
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
            big: 'Right! Peristalsis waves push food down your esophagus even if you were hanging upside down!',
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
            big: 'Gastric acid + squeezing smooth muscles make a liquid soup called chyme.',
          },
          explanation: {
            little: 'Yes! Your stomach is an awesome food blender!',
            big: 'Correct! Stomach acid digests proteins and destroys harmful germs on food.',
          },
        },
        {
          id: 'q-dig-3',
          cardId: 'card-dig-small',
          prompt: {
            little: 'Which winding tunnel grabs all the good vitamins to put into your blood?',
            big: 'Where do microscopic villi absorb most nutrients into your bloodstream?',
          },
          options: {
            little: ['The Small Intestine', 'The Ear', 'The Kneecap'],
            big: ['The Esophagus', 'The Small Intestine', 'The Rib Cage', 'The Windpipe'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It is curled up super long even though it is called "small"!',
            big: 'Over 20 feet long, curled tightly in your belly!',
          },
          explanation: {
            little: 'You nailed it! Your small intestine absorbs super fuel for your body!',
            big: 'Awesome! Millions of villi inside the small intestine soak up nutrients into capillaries.',
          },
        },
        {
          id: 'q-dig-4',
          cardId: 'card-dig-large',
          prompt: {
            little: 'What helpful thing does the Large Intestine soak up before waste leaves?',
            big: 'What is the main job of your Large Intestine (colon)?',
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
            big: 'Spot on! Saving water keeps your whole body hydrated every day.',
          },
        },
      ],
    },

    /* ---------------------------------------------------------------------- */
    /* 6. BRAIN & NERVOUS SYSTEM                                              */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-brain',
      order: 6,
      title: 'The Brain Command Center',
      subtitle: {
        little: 'Lightning-fast messages from your senses to your brain!',
        big: 'Cerebral lobes, 86B neurons, brain MRI & 180 mph nerve signals',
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
      videos: [
        {
          youtubeId: 'ndDpjT0_IM0',
          title: 'How Your Brain Works? — Dr. Binocs',
          channel: 'Peekaboo Kidz',
          summary: 'Explore the cerebrum, cerebellum, brainstem, and how your brain controls thoughts, memories, and senses!',
          bestFor: 'little',
        },
        {
          youtubeId: '-nH4MRvO-10',
          title: 'How Your Brain Works',
          channel: 'Nemours KidsHealth',
          summary: 'See how neurons fire electrical signals down your spinal cord and how different brain parts team up!',
          bestFor: 'all',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/brain-photo.jpg',
          title: 'Real Human Brain Photograph (Side View)',
          badge: '📸 Real Photograph',
          darkBg: true,
          caption: {
            little: 'Look at all the squishy wrinkles! Those folds pack tons of brainpower safely inside your skull!',
            big: 'Actual lateral photograph of a human brain: notice the deeply folded cerebral cortex (gyri & sulci) and the finely ridged cerebellum tucked underneath.',
          },
        },
        {
          src: '/images/anatomy/brain-lobes.jpg',
          title: '3D Functional Brain Lobes Map',
          badge: '🗺️ 3D Cortex Map',
          darkBg: false,
          caption: {
            little: 'Different neighborhoods of your brain do different jobs: seeing at the back, hearing on the sides, thinking in front!',
            big: 'Color-coded cerebral lobes: Frontal (planning & movement), Parietal (touch), Occipital (vision), Temporal (hearing & memory), plus Cerebellum & Brainstem.',
          },
        },
        {
          src: '/images/anatomy/brain-mri.jpg',
          title: 'Real Hospital Brain MRI Scan',
          badge: '🧲 Real MRI Scan',
          darkBg: true,
          caption: {
            little: 'A giant magnet camera took this real slice-picture right through a living person’s head—spot the nose, tongue, and folded brain!',
            big: 'Sagittal T1-weighted MRI scan of a living human head: doctors use safe magnetic fields (no X-rays!) to inspect the cerebral cortex, corpus callosum, brainstem, and cerebellum.',
          },
        },
        {
          src: '/images/anatomy/neuron-3d.jpg',
          title: 'Close-Up of One Real Nerve Cell (Neuron)',
          badge: '⚡ 3D Microscopic Cell',
          darkBg: false,
          caption: {
            little: 'Your brain has 86 BILLION star-shaped cells like this! Electricity zips down the long tail to talk to the next cell!',
            big: 'Multipolar Neuron: branch-like dendrites receive signals, the long axon fires an electrical impulse insulated by myelin sheaths, and the fastest reach about 180 mph!',
          },
        },
      ],
      labPrompt: {
        little: 'Tap all 5 glowing spots on the real brain photo, switch to 3D Lobe Labels, and try the Reflex Test!',
        big: 'Map all 5 cortical regions on the real human brain photograph, toggle the 3D Lobe Map, and clock your nerve speed in ms!',
      },
      slides: [
        {
          id: 'hb-brain-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/brain-photo.jpg',
            title: 'Real Human Brain Photograph',
            badge: '📸 Real Photo',
            darkBg: true,
            caption: {
              little: 'Wrinkly folds pack super brainpower inside your skull!',
              big: 'A 3-pound supercomputer with deeply folded cerebral cortex tissue.',
            },
          },
          title: {
            little: 'The Boss Inside Your Skull',
            big: 'Your 3-Pound Folded Supercomputer',
          },
          narration: {
            little:
              'Look at this real photograph of a human brain! Why is it so wrinkly? Folding it up packs WAY more smart brain surface neatly inside your skull!',
            big:
              'Your 3-pound brain can do things no supercomputer can, using about as much power as a dim light bulb. Its deep folds (gyri and sulci) dramatically increase surface area—packing ~86 billion nerve cells into a space the size of two fists!',
          },
          whoaFact: {
            little: 'Your brain has around 86 BILLION tiny star-shaped brain cells!',
            big: '86 billion neurons form over 100 TRILLION connections—more connections than stars in the Milky Way!',
          },
        },
        {
          id: 'hb-brain-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/neuron-3d.jpg',
            title: 'Zoom Into One Nerve Cell (Neuron)',
            badge: '⚡ 3D Cell Zoom',
            darkBg: false,
            caption: {
              little: 'Tiny electrical sparks zip down the insulated wire tail!',
              big: 'Dendrites receive signals → Cell Body → Myelinated Axon fires electrical impulses, the fastest at about 180 mph!',
            },
          },
          title: {
            little: 'Lightning Wires Called Nerves',
            big: 'Neurons & Your Spinal Cord Superhighway',
          },
          narration: {
            little:
              'How does your brain talk to your toes? Through tiny electric wires called NERVES that zoom down your spinal cord inside your backbone faster than a car on the highway!',
            big:
              'Look at one neuron up close: tree-like dendrites catch signals and fire tiny electrical impulses down a coated cable (axon) at up to about 180 miles per hour—traveling via your spinal cord protected inside your spine!',
          },
          scienceWord: {
            term: 'Neuron',
            pronunciation: 'NOO-ron',
            meaning: {
              little: 'A star-shaped brain and nerve cell that sends super-fast electrical zaps!',
              big: 'An electrically excitable nerve cell that transmits signals throughout your brain and body.',
            },
          },
        },
        {
          id: 'hb-brain-s3',
          sceneStep: 2,
          photo: {
            src: '/images/anatomy/brain-lobes.jpg',
            title: '3D Functional Brain Lobes',
            badge: '🗺️ 3D Lobes Map',
            darkBg: false,
            caption: {
              little: 'Eyes send pictures to the BACK, ears to the SIDES, and touch to the TOP!',
              big: 'Specialized cortical lobes decode vision (Occipital), hearing (Temporal), touch (Parietal), and thinking (Frontal).',
            },
          },
          title: {
            little: 'Your 5 Super Senses & Brain Map!',
            big: 'Specialized Brain Lobes & Sensory Cortex',
          },
          narration: {
            little:
              'Your eyes, ears, nose, tongue, and skin are scouts! Surprise: your eyes send pictures to the VERY BACK of your brain, while your ears send music to the sides!',
            big:
              'Different lobes specialize in different superpowers: your Occipital Lobe (back) decodes vision, Temporal Lobe (sides) decodes hearing & language, Parietal Lobe (top) feels touch, and your Cerebellum coordinates balance!',
          },
          tryItNow: {
            little: 'Try balancing on one foot for 5 seconds—your Cerebellum at the back of your head is working super hard!',
            big: 'Close your eyes and touch your nose with your pointer finger—your Parietal Lobe & Cerebellum track your limb position without seeing!',
          },
        },
        {
          id: 'hb-brain-s4',
          sceneStep: 3,
          photo: {
            src: '/images/anatomy/brain-mri.jpg',
            title: 'Real Hospital Brain MRI Scan',
            badge: '🧲 Real MRI Scan',
            darkBg: true,
            caption: {
              little: 'Sleeping helps your brain save everything you learned today!',
              big: 'During sleep, neurons replay daytime memories to strengthen synaptic pathways for long-term mastery.',
            },
          },
          title: {
            little: 'Sleep Supercharges Your Brain!',
            big: 'MRI Scans & Why Sleep Locks In Memory',
          },
          narration: {
            little:
              'Look at this real magnet picture (MRI) of a living brain! When you sleep at night, your brain tidies up and saves everything you learned today so you remember it tomorrow!',
            big:
              'Doctors use safe magnetic MRI scanners like this to see inside living brains. And neuroscience shows that while you sleep, your brain replays what you practiced—physically strengthening neuron pathways for spaced repetition!',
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
            big: 'The folded cerebral cortex controls thoughts, senses, memories, and movement.',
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
            big: 'The fastest neurons fire electrical signals at about 180 mph along insulated axons.',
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
            big: 'The spinal cord is the main nerve superhighway protected inside your vertebrae.',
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
            big: 'Sleep strengthens neuron connections so memories stick long-term.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-brain-1',
          cardId: 'card-brain-nerves',
          prompt: {
            little: 'What carry lightning-fast messages from your fingers all the way to your brain?',
            big: 'What cells carry lightning-fast electrical messages (up to about 180 mph) throughout your nervous system?',
          },
          options: {
            little: ['Nerves', 'Balloons', 'Ribs'],
            big: ['Ribs', 'Neurons (Nerves)', 'Saliva', 'Alveoli'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'They work like tiny electric wires—starts with N!',
            big: 'Starts with "Neur..." and sparks along insulated axons!',
          },
          explanation: {
            little: 'Zap! Your nerves send messages faster than a car on the highway!',
            big: 'Spot on! Neurons zip electrical signals across your body in milliseconds.',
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
            big: 'Correct! Your 33 stacked vertebrae surround and protect the spinal cord.',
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
            big: 'Nailed it! Every thought, sensory image, and memory happens in your brain.',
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

    /* ---------------------------------------------------------------------- */
    /* 7. IMMUNE SYSTEM                                                       */
    /* ---------------------------------------------------------------------- */
    {
      id: 'hb-immune',
      order: 7,
      title: 'The Germ-Fighting Team',
      subtitle: {
        little: 'Meet the real microscopic white blood cell defenders!',
        big: 'Skin barrier, 5 leukocyte types, phagocytosis & immune memory',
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
      estimatedMinutes: { little: 8, big: 10 },
      videos: [
        {
          youtubeId: 'IKpg9JEJrHI',
          title: 'Why Do We Get Sick?',
          channel: 'SciShow Kids',
          summary: 'Discover what microscopic germs are, how white blood cells fight them, and why fevers and sneezes help!',
          bestFor: 'little',
        },
        {
          youtubeId: '4uzNnKm41W8',
          title: 'Colds, the Flu, and You',
          channel: 'SciShow Kids',
          summary: 'Learn how viruses spread, how your immune system remembers invaders, and how soap & sleep keep you healthy!',
          bestFor: 'all',
        },
      ],
      gallery: [
        {
          src: '/images/anatomy/skin-layers-3d.jpg',
          title: '3D Cutaway of Your Skin "Castle Wall"',
          badge: '🔬 3D Skin Layers',
          darkBg: true,
          caption: {
            little: 'Your skin has 3 tough waterproof layers that block millions of germs from ever getting inside!',
            big: 'Epidermis (outer shield), Dermis (blood vessels, nerves & hair roots), and Hypodermis (cushioning fat layer)—your body’s largest organ!',
          },
        },
        {
          src: '/images/anatomy/immune-sem.jpg',
          title: 'Real White Blood Cell Capturing Bacteria (10,000×)',
          badge: '🔬 Real NIH/NIAID SEM',
          darkBg: true,
          caption: {
            little: 'REAL microscope photo! Watch the blue White Blood Cell wrap sticky arms around two red germs to gobble them up!',
            big: 'Actual NIAID Scanning Electron Micrograph: a human Neutrophil (blue) performing phagocytosis—extending pseudopods to engulf invading bacteria (red).',
          },
        },
        {
          src: '/images/anatomy/white-blood-cells-3d.jpg',
          title: 'Meet the 5 Real White Blood Cell Specialists',
          badge: '🔬 3D Medical Chart',
          darkBg: false,
          caption: {
            little: 'You don’t just have one defender—you have a whole superhero squad of 5 different white blood cell types!',
            big: 'Neutrophils (fast first responders), Lymphocytes (B-cells that make antibodies, and T-cells that destroy infected cells), Monocytes/Macrophages (big eaters), Eosinophils & Basophils.',
          },
        },
        {
          src: '/images/anatomy/blood-cells-sem.jpg',
          title: 'Red Cell, Platelet & White Cell Together',
          badge: '🔬 Real NCI SEM',
          darkBg: true,
          caption: {
            little: 'See the fuzzy blue White Blood Cell patrolling right alongside the smooth red oxygen cell!',
            big: 'Actual NCI electron micrograph showing how textured leukocytes ride the same bloodstream as biconcave red blood cells and platelets.',
          },
        },
      ],
      labPrompt: {
        little: 'Tap all 5 yellow targeting circles on the REAL 10,000× microscope photo, and inspect Blood Cells!',
        big: 'Tag all 5 phagocytosis targets on the real NIH/NIAID electron micrograph and compare leukocyte vs. erythrocyte morphology!',
      },
      slides: [
        {
          id: 'hb-imm-s1',
          sceneStep: 0,
          photo: {
            src: '/images/anatomy/skin-layers-3d.jpg',
            title: '3D Human Skin Layers',
            badge: '🔬 3D Skin Cutaway',
            darkBg: true,
            caption: {
              little: 'Your waterproof skin is your very first castle wall against germs!',
              big: 'Epidermis, Dermis, and Hypodermis form a self-healing waterproof barrier.',
            },
          },
          title: {
            little: 'Your Body’s Waterproof Castle Wall',
            big: 'First Line of Defense: Skin & Mucus',
          },
          narration: {
            little:
              'Tiny invisible germs float around everywhere. Luckily, look at your real skin up close—it is a 3-layer waterproof castle wall that keeps almost all germs outside!',
            big:
              'Your immune system starts with smart physical barriers! Three layers of living skin (epidermis, dermis, hypodermis) lock out bacteria, while sticky nose mucus and stomach acid trap any germs that sneak in.',
          },
          tryItNow: {
            little: 'Look closely at the back of your hand—your skin is actually the BIGGEST organ on your entire body!',
            big: 'Pinch the soft skin on the back of your hand—even if you scrape it, skin stem cells and platelets seal and rebuild the wall in days!',
          },
        },
        {
          id: 'hb-imm-s2',
          sceneStep: 1,
          photo: {
            src: '/images/anatomy/immune-sem.jpg',
            title: 'Real Neutrophil Capturing Bacteria (10,000×)',
            badge: '🔬 Real NIH SEM',
            darkBg: true,
            caption: {
              little: 'Blue White Blood Cell wrapping its arms around red bacteria!',
              big: 'Actual NIH/NIAID Scanning Electron Micrograph of phagocytosis in action!',
            },
          },
          title: {
            little: 'Superhero White Blood Cells In Action!',
            big: 'Phagocytosis: Real White Blood Cells on Patrol',
          },
          narration: {
            little:
              'Look at this REAL 10,000× electron microscope photo! When a germ sneaks inside, superhero WHITE BLOOD CELLS (colored blue) stretch out sticky arms, trap the red germs, and gobble them up!',
            big:
              'This real NIH electron micrograph captures phagocytosis ("cell-eating")! A human Neutrophil white blood cell extends sticky pseudopods to snag invading bacteria, pull them inside, and break them down with enzymes.',
          },
          scienceWord: {
            term: 'Phagocytosis',
            pronunciation: 'fa-guh-sy-TOH-sis',
            meaning: {
              little: 'Fancy science word for a white blood cell "gobbling up" a germ!',
              big: 'The process where white blood cells (like neutrophils and macrophages) surround and digest invading germs.',
            },
          },
        },
        {
          id: 'hb-imm-s3',
          sceneStep: 2,
          photo: {
            src: '/images/anatomy/white-blood-cells-3d.jpg',
            title: 'The 5 White Blood Cell Specialists',
            badge: '🔬 3D Cell Chart',
            darkBg: false,
            caption: {
              little: 'A whole team of 5 different defender cells—and memory cells remember germs!',
              big: 'Lymphocytes build custom Y-shaped antibodies and long-lived memory cells for faster future defense.',
            },
          },
          title: {
            little: 'Super Memory Shields!',
            big: 'Lymphocytes, Antibodies & Immune Memory',
          },
          narration: {
            little:
              'Here is the coolest superpower: once your immune team beats a germ, special memory cells remember that germ’s face so they can stop it WAY faster next time!',
            big:
              'Just like your brain remembers science facts, Lymphocytes (B-cells) craft custom sticky tags called antibodies and keep memory blueprints for years—ready to stop repeat germs before you even feel sick!',
          },
          whoaFact: {
            little: 'Even a runny nose or a warm fever is a sign your immune superheroes are fighting hard!',
            big: 'A mild fever actually helps! Turning up body temperature slows germs down while speeding up your white blood cells.',
          },
        },
        {
          id: 'hb-imm-s4',
          sceneStep: 3,
          title: {
            little: 'How You Power Up Your Team!',
            big: 'Soap, Colorful Veggies & Sleep',
          },
          narration: {
            little:
              'Want to give your germ-fighters superpowers? Wash your hands with soap for 20 seconds, eat colorful fruits and veggies, and get cozy sleep every night!',
            big:
              'You can team up with your immune system every day: soap molecules literally rip apart fatty germ shells, vitamin-rich fruits & veggies fuel cell growth, and sleep recharges your T-cells and antibodies!',
          },
          tryItNow: {
            little: 'Practice singing the ABCs once—that is 20 seconds, the exact time soap needs to pop germs off your hands!',
            big: 'Think of 3 colorful fruits or veggies you ate this week—each color brings different vitamins and antioxidants for your immune cells!',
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
            big: '3 layers of skin and nose mucus form your body’s first barrier against germs.',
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
            big: 'White blood cells (leukocytes) hunt and engulf invading bacteria and viruses.',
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
            big: 'Memory lymphocytes and antibodies help your immune system recognize repeat germs.',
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
            big: 'Soap breaks apart germ shells while nutritious food and sleep recharge immune cells.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-imm-1',
          cardId: 'card-imm-wbc',
          prompt: {
            little: 'Which superhero cells ride in your blood to gobble up sneaky germs?',
            big: 'Which cells in your bloodstream hunt down and engulf invading germs (phagocytosis)?',
          },
          options: {
            little: ['White Blood Cells', 'Rainbow Sprinkles', 'Toothbrushes'],
            big: ['Bone Marrow Bricks', 'White Blood Cells', 'Vocal Cords', 'Taste Buds'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'They are named after a bright color—_____ Blood Cells!',
            big: 'Red blood cells carry oxygen; ______ blood cells fight germs!',
          },
          explanation: {
            little: 'Zap! White blood cells are your mighty germ-fighting superheroes!',
            big: 'Awesome! Neutrophils and macrophages patrol every drop of blood looking for invaders.',
          },
        },
        {
          id: 'q-imm-2',
          cardId: 'card-imm-skin',
          prompt: {
            little: 'What is your body’s very first castle wall that keeps germs outside?',
            big: 'What 3-layer organ serves as your immune system’s first outer wall against germs?',
          },
          options: {
            little: ['Your Skin!', 'Your Hairbrush', 'Your Pillow'],
            big: ['Your Skeleton', 'Your Skin', 'Your Stomach Acid', 'Your Diaphragm'],
          },
          correctIndex: { little: 0, big: 1 },
          hint: {
            little: 'It wraps all around the outside of you!',
            big: 'Epidermis, dermis, and hypodermis—actually your largest organ!',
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
            big: 'They keep custom antibody blueprints ready!',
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
