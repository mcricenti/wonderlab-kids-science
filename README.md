# WonderLab Science 🔬

A tablet-first (iPad PWA) science learning app designed for **5-year-old** and **8-year-old** explorers, built around **8–10 minute daily science missions**, **spaced repetition**, **interactive animated visuals**, and **mastery tracking**.

---

## Features

- **Two Age Modes & Multi-Profile (`localStorage`)**:
  - **Little Explorer (Age 5)**: Shorter playful phrasing, automatic read-aloud narration (`speechSynthesis`), and 3-choice quizzes.
  - **Junior Scientist (Age 8)**: Richer science vocabulary, "Whoa Fact!" cards, optional tap-to-read, and 4-choice quizzes.
  - Parents/kids can edit names, avatars, and add additional profiles anytime.
- **8–10 Minute Daily Mission Flow**:
  1. **Memory Warm-Up**: Reviews up to 3 due spaced-repetition cards from earlier days, plus one older fact that ties into today's lesson (`aCard`/`bCard` in `src/data/unitLinks.ts`, or an earlier lesson in the same unit).
  2. **Animated Mini-Show**: 4 narrated interactive cartoon-theater slides (plus optional kid-safe SciShow Kids & Dr. Binocs bonus videos toggleable in Parent Settings). After each scene the picture is put away for a quick "My Turn!" question, so a kid tries one idea before the next one is taught. These are practice: they never change the Memory Garden.
  3. **Hands-On Science Lab**: Interactive animated SVG experiments for every system (tap bones, flex/relax bicep & tricep pairs, pump resting vs. exercise heartbeats, inflate lungs & diaphragm, track an apple through digestion, zap sensory nerves to the brain, and zap germs with white blood cells!).
     - **Simulations**: 58 lessons open the lab on a playable simulation (spin Earth into day and night, sink a submarine through the ocean zones, erupt a volcano, ping an echo off a moth...). Each has three missions, a live explanation in both age modes that is read aloud, and a note on what the picture simplifies. The original tap-to-discover board is one tab over. After the last mission, the picture is put away for one question from memory (`src/data/simQuestions.ts`).
  4. **Brain Boost Quiz & Spaced Repetition**: Leitner/SM-2 hybrid (Boxes 1–5: Seed 1d → Sprout 2d → Bud 4d → Flower 8d → Super Star 16d). Missing a question provides an instant hint and resets the card to Box 1 so it returns tomorrow. A card only moves up when it is due, so replaying a lesson or extra practice can't race it to Super Star. Answer choices are shuffled every time.
  5. **One More Try**: facts missed in the warm-up or quiz come back once more at the end, worded another way. This never changes the card's box.
- **Stars reward remembering** (`src/engine/stars.ts`): 5 for a fact remembered when its review is due, 3 for a new fact right the first time, 1 for a missed fact right on the second ask, 5 for finishing a lesson (mini-show included) the first time. Replays and extra practice pay nothing. Stars are saved with each answer.
- **Daily missions mix units** (`pickNextLesson`): the next lesson never comes from the unit just studied while another unit has lessons left, and the picked unit comes up every other mission. Two linked lessons don't come back to back when there's another choice. Kids can still open any lesson by hand.
- **Memory Days**: with 10 or more reviews due, the daily mission reviews 8 of them instead of opening a new lesson, at most 2 missions in a row (`PILE_UP_AT`, `CATCH_UP_SIZE`, `MAX_CATCH_UPS`).
- **Answer first, choices second**: every question starts from memory, with no choices on screen. Little Explorers say the answer out loud and tap "I said it!" after a short thinking pause. Junior Scientists type it or say it. A clearly right typed answer counts straight away (spelling is forgiving, and "206" is enough when the question asks "how many bones"); anything else brings up the choices with no penalty.
- **Three ways to ask each fact**: every memory card has three questions (`src/data/variants/`). The wording moves on each time the kid answers that card, so the same question never comes up twice in a row.
- **9 Live Science Units** (pick one on the home screen; the choice is saved per kid):
  - The Human Body & Its Systems (7 lessons)
  - Space & Our Solar System, Oceans & Deep Sea Life, Dinosaurs & Fossils, Rocks, Volcanoes & Earth (4 lessons each)
  - Tiny Life, Animal Superpowers, Extreme Earth, Your Brain & Senses (3 lessons each)
  - Forces, Motion & Simple Machines, Magnets & Electricity, Light, Sound & Colors, States of Matter & Kitchen Chemistry, Weather, Water & The Sky, Plants, Seeds & Pollinators (4 lessons each)
  - Amazing Animals & Habitats (5 lessons)
  - Every lesson has 4 story scenes, a tap-to-discover lab (most with an "order challenge"), 4 memory cards, 4 quiz questions, and a sticker. Each newer unit also has a master sticker.
- **Reviews mix every unit**: the warm-up and Memory Boost pull due cards from all units, so earlier learning keeps coming back.
- **Connect the Units**: `src/data/unitLinks.ts` pairs lessons from different units (bones and zero gravity, lungs and thin mountain air, fossils and sedimentary rock...). Links show on lesson tiles and on the finish screen, with a button to jump to the linked lesson.
- **Ask Why mode**: `src/data/askWhy.ts` holds 39 kid questions ("Why is the sky blue?") with short answers revealed part by part, read aloud, with a try-this activity and a link to a related lesson. Kids earn a star for each new question and stickers at 5 and 15.
- **Planned Future Segments**: Modularly structured in `src/data/segments/upcomingSegments.ts`.
- **iPad Home Screen App (PWA)**: Configured with `manifest.webmanifest`, `apple-touch-icon.png`, and touch-friendly controls.
- **Works Offline**: `public/sw.js` saves the whole build (listed in `precache-manifest.json`, written by `vite.config.ts`) on the first online visit. Bonus videos and the family voice need internet; narration falls back to the device voice.
- **Family Narrator Voice**: Narration can use the parent voices on the kids-reading voice server. If that server is slow or fails, the app uses the device voice instead. A parent can save an optional voice server key in Parent settings (stored only on that device); it is sent as an `X-Family-Voice-Key` header. Set `VITE_VOICE_HUB_URL` at build time to point at a different server.

---

## Using on iPad

1. Open the deployed Cloudflare URL in **Safari** on the iPad.
2. Tap the **Share** button (square with upward arrow).
3. Tap **Add to Home Screen** → **Add**.
4. WonderLab launches full-screen like a native kids' app!

---

## Development & Testing

```bash
npm install
npm run dev        # Local Vite dev server
npm run test       # Vitest: spaced repetition, quiz content, warm-up flow, narration fallback, every simulation
npm run typecheck  # TypeScript check
npm run build      # Production build into ./dist
```

GitHub Actions (`.github/workflows/ci.yml`) runs the typecheck, tests and build on every pull request and push to `main`.

---

## Deploying to Cloudflare

This project uses the Cloudflare CLI (`cf`) and `cloudflare.config.ts` with **Workers Static Assets** (`notFoundHandling: "single-page-application"`).

**Automatic:** Cloudflare Workers Builds is connected to this repo with `main` as its production branch, so Cloudflare builds and deploys every push to `main` by itself.

**Optional GitHub Actions deploy:** `.github/workflows/ci.yml` can also deploy pushes to `main` that pass the checks. It needs two repository secrets (GitHub repo → Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN`: an Account API token with **Workers Scripts: Edit**, limited to the account that holds the `wonderlab-kids-science` Worker.
- `CLOUDFLARE_ACCOUNT_ID`: that account's ID.

Without them the deploy job skips itself and leaves a notice.

**By hand:**

```bash
npx cf auth login   # First time only
npm run deploy      # Builds, then uploads ./dist
```

---

## Adding New Science Segments

1. Create a new file in `src/data/segments/<topic>.ts`. The quickest route is `buildLesson` in `src/data/segments/build.ts` (see `space.ts`): write each lesson's scenes, its discovery lab, and 4 facts, and it builds the memory cards and quiz questions (write the correct answer first; choices are shuffled when shown). Or implement the `Segment` interface (`src/types/science.ts`) by hand, as `humanBody.ts` does.
2. Add a simulation in `src/components/visuals/sims/`: a `SimDef` with the lesson's id, a title, an intro, three missions, and a `useSim` hook that returns the picture (SVG, 640 x 360), controls, caption, and mission checks. Put formulas in `sims/science.ts` so they can be tested, animate only with `useClock` and `usePlayback` (they respect reduced motion and pause when hidden), and add its winning steps to `src/__tests__/simulations.test.tsx`. Other lab components go in `src/components/visuals/` with their own `labId`.
3. Register the live segment in `src/data/segments/index.ts`.
4. Add two more questions per fact in `src/data/variants/` and a step for each scene in `src/data/lessonSteps.ts`. Every prompt has to make sense before any choices appear.
