/**
 * Generates curriculum TypeScript modules with curated early-communication content.
 * Run: node scripts/generate-curriculum.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'src', 'data', 'curriculum')

function ensureDir(d) {
  fs.mkdirSync(d, { recursive: true })
}

const foundationsThemes = [
  {
    title: 'Copy Me — Imitation',
    theme: 'Imitation Games',
    summary:
      'Build on clapping together. Practice copying big body movements, faces, and simple actions — the bridge to gestures and words.',
    skills: ['imitation', 'jointAttention'],
    days: [
      ['Clap Together', 'Use his strength: clap with him, then pause and wait for his clap.'],
      ['Big Body Copy', 'Copy stomps, waves, and arm raises face-to-face.'],
      ['Mirror Faces', 'Silly faces in a mirror — you go, then wait.'],
      ['Toy Actions', 'Bang a drum, push a car — model once, wait for a try.'],
      ['Pause & Clap', 'Song with freeze: clap only when music stops.'],
      ['Give & Take', 'Hand him a block, open palm for him to give it back.'],
      ['Celebration Day', 'Replay favorites and celebrate every tiny try.'],
    ],
    projects: [
      {
        title: 'Clap Copy Chain',
        materials: ['Your hands', 'Optional: drum or pot lid'],
        why: 'Turns the one skill he already does into turn-taking.',
      },
      {
        title: 'Follow-the-Leader Walk',
        materials: ['Hallway or living room space'],
        why: 'Body imitation builds joint attention without pressure to talk.',
      },
    ],
  },
  {
    title: 'Look With Me',
    theme: 'Joint Attention',
    summary:
      'Practice sharing attention on the same thing — pointing with eyes and fingers before words.',
    skills: ['jointAttention', 'gestures'],
    days: [
      ['Eye Check-In', 'Hold a favorite toy near your eyes; wait for a glance.'],
      ['Point & Look', 'Point to a light or picture; look back at him, then at it.'],
      ['Book Point', 'Board book: point to one picture, wait, then name it.'],
      ['Window Watch', 'Point at cars/birds outside; narrate simply.'],
      ['Where Is It?', 'Hide a toy partly under a cloth; point and wait.'],
      ['Two Choices Look', 'Hold up two toys far apart; wait for eye/reach.'],
      ['Shared Giggle', 'Funny sound when he looks with you at something.'],
    ],
    projects: [
      {
        title: 'Flashlight Hunt',
        materials: ['Flashlight', 'Darkish room'],
        why: 'Shared gaze on a moving light builds joint attention playfully.',
      },
      {
        title: 'Picture Walk',
        materials: ['Family photo or simple picture book'],
        why: 'Pointing at photos practices look-and-share without demand.',
      },
    ],
  },
  {
    title: 'Reach To Ask',
    theme: 'Requesting With Reach',
    summary:
      'Teach that reaching (and eventually pointing) gets results — communication without words yet.',
    skills: ['requesting', 'gestures'],
    days: [
      ['Held Just Away', 'Hold snack slightly out of reach; wait for reach.'],
      ['Bubble Reach', 'Blow bubbles, pause with wand up; wait for reach/lean.'],
      ['Toy On Shelf', 'Desired toy visible but not handed; wait for reach.'],
      ['Open Hand Cue', 'Offer open palm under his hand to encourage give/reach.'],
      ['More Motions', 'Stop a fun tickle; wait for reach or lean for more.'],
      ['Choice Reach', 'Two snacks: he reaches toward one; you give that one.'],
      ['Celebrate Reach', 'Every reach gets an instant, happy response.'],
    ],
    projects: [
      {
        title: 'Bubble Request Lab',
        materials: ['Bubble wand and solution'],
        why: 'Bubbles are highly motivating for reach and eye contact.',
      },
      {
        title: 'Snack Just Out Of Reach',
        materials: ['Favorite snack in clear container'],
        why: 'Natural requesting moment at snack time.',
      },
    ],
  },
  {
    title: 'Point Power',
    theme: 'Pointing Gestures',
    summary:
      'Shape pointing from reach: index finger, directed to what he wants or notices.',
    skills: ['gestures', 'requesting', 'jointAttention'],
    days: [
      ['Finger Touch', 'Help his index finger touch a picture, then celebrate.'],
      ['Point To Want', 'Model point to desired item before giving it.'],
      ['Point & Get', 'He points (or approximate); you immediately give.'],
      ['Point At Sound', 'Point toward doorbell/phone; look expectant.'],
      ['Choice Point', 'Two pictures: wait for point or reach toward one.'],
      ['Walk & Point', 'Stroll room pointing at familiar objects; invite copy.'],
      ['Point Party', 'Celebrate every point-like try with big joy.'],
    ],
    projects: [
      {
        title: 'Sticker Point Board',
        materials: ['Large paper', 'Stickers of favorite things'],
        why: 'Clear targets make pointing practice concrete.',
      },
      {
        title: 'Remote Control Point',
        materials: ['TV remote (adult controls)', 'Favorite show paused'],
        why: 'Point to play = powerful cause-effect requesting.',
      },
    ],
  },
  {
    title: 'Wave Hello',
    theme: 'Social Gestures',
    summary:
      'Wave, high-five, and blow kisses — social gestures that often come before first words.',
    skills: ['gestures', 'imitation', 'play'],
    days: [
      ['Hello Wave', 'Wave when entering room; wait; model again slowly.'],
      ['Bye-Bye Practice', 'Wave at toys leaving in a bag; exaggerated bye.'],
      ['High Five', 'Offer hand; wait; gently complete if needed, then fade help.'],
      ['Blow A Kiss', 'Model kiss toward a photo of family; wait.'],
      ['Knock Knock', 'Knock on door together before opening.'],
      ['Quiet Hands Game', 'Hands up, then clap — gesture sequence play.'],
      ['Greeting Parade', 'Wave to stuffed animals lined up on the couch.'],
    ],
    projects: [
      {
        title: 'Doorway Hello Ritual',
        materials: ['Doorbell or knock', 'Family member'],
        why: 'Real arrivals make waving meaningful.',
      },
      {
        title: 'Bye-Bye Basket',
        materials: ['Basket', '3–5 small toys'],
        why: 'Toys “leave” so bye-bye has a clear meaning.',
      },
    ],
  },
  {
    title: 'Give Me Please',
    theme: 'Give / Show Gestures',
    summary:
      'Practice giving objects into your open hand and showing you interesting things.',
    skills: ['gestures', 'requesting', 'jointAttention'],
    days: [
      ['Open Palm', 'Palm up: “Give me.” Wait. Help hand-over-hand if needed.'],
      ['Trade Game', 'He gives block, you give a better toy immediately.'],
      ['Show Me', 'Model holding up a toy to show; wait for him to show.'],
      ['Clean-Up Give', 'Put toys in bin via give-to-you-first.'],
      ['Letter Delivery', 'Carry a soft “mail” item to you as give practice.'],
      ['Snack Share', 'He places cracker in your hand (or approximate).'],
      ['Show & Cheer', 'Anything he shows gets excited labeling.'],
    ],
    projects: [
      {
        title: 'Mailbox Delivery',
        materials: ['Shoebox with slot', 'Index cards or soft toys'],
        why: 'Giving into a box + to you builds purposeful handovers.',
      },
      {
        title: 'Trade Station',
        materials: ['Two favorite toys'],
        why: 'Fair trades make giving feel rewarding.',
      },
    ],
  },
  {
    title: 'Cause And Effect',
    theme: 'Play & Control',
    summary:
      'Buttons, lids, and switches teach “I do something → world changes” — fuel for intentional communication.',
    skills: ['play', 'requesting', 'imitation'],
    days: [
      ['Button Fun', 'Push a light-up toy; pause; wait for him to push.'],
      ['Lid Pop', 'Pop lid off container for a toy; wait for him to try.'],
      ['Switch Light', 'Click lamp/flashlight; offer his turn.'],
      ['Music On/Off', 'Start music, stop; wait for reach/gesture for more.'],
      ['Ball Drop', 'Drop ball into tube; celebrate the sound; invite turn.'],
      ['Busy Board', 'One latch or knob; model, wait, celebrate any try.'],
      ['Choose The Effect', 'Two buttons: he activates one for the fun result.'],
    ],
    projects: [
      {
        title: 'Tube Drop Experiment',
        materials: ['Cardboard tube', 'Small balls or cars'],
        why: 'Clear cause-effect with an exciting sound/result.',
      },
      {
        title: 'Music Remote Turns',
        materials: ['Phone or speaker with easy play/pause'],
        why: 'Requesting “more music” via reach/gesture.',
      },
    ],
  },
  {
    title: 'Sounds First',
    theme: 'Early Sounds',
    summary:
      'Play with animal sounds, vehicle noises, and playful voice — no pressure for real words yet.',
    skills: ['sounds', 'imitation', 'play'],
    days: [
      ['Animal Moos', 'Cow toy: “moo.” Wait. Accept any vocal try.'],
      ['Car Vroom', 'Push car: “vroom.” Pause for his sound.'],
      ['Pop Sounds', 'Bubble pop or cheek pop; invite copy.'],
      ['Song Yah', 'Familiar song; leave a blank for him to fill with sound.'],
      ['Whisper Loud', 'Alternate whisper and loud playful sounds.'],
      ['Name Sound', 'Exaggerate first sound of his name playfully.'],
      ['Sound Party', 'Replay favorites; celebrate any vocalization.'],
    ],
    projects: [
      {
        title: 'Animal Sound Safari',
        materials: ['3 animal toys or pictures'],
        why: 'Sound play is lower pressure than words.',
      },
      {
        title: 'Microphone Moment',
        materials: ['Toy mic or empty paper tube'],
        why: 'Makes voice play feel special and fun.',
      },
    ],
  },
  {
    title: 'More And Stop',
    theme: 'Requesting More / All Done',
    summary:
      'Simple signs/gestures for “more” and “all done” give him power to control activities.',
    skills: ['requesting', 'gestures', 'listening'],
    days: [
      ['More Fingers', 'Fingertips together for “more”; then give more snack.'],
      ['More Tickles', 'Stop tickles; model more; wait; resume.'],
      ['All Done Hands', 'Hands out/shake for finished; then clean up together.'],
      ['Song More', 'Pause song; wait for more gesture or reach.'],
      ['Snack More', 'One piece at a time; wait for more cue.'],
      ['Done With Toy', 'Model all-done then put toy away cheerfully.'],
      ['Choice Control', 'He picks more vs done with two gesture models.'],
    ],
    projects: [
      {
        title: 'More Snack Protocol',
        materials: ['Favorite snack', 'Small pieces'],
        why: 'High motivation makes “more” meaningful fast.',
      },
      {
        title: 'Swing Or Bounce More',
        materials: ['Swing, lap bounce, or blanket swing'],
        why: 'Movement + pause is classic for requesting practice.',
      },
    ],
  },
  {
    title: 'Listen And Do',
    theme: 'Simple Listening',
    summary:
      'One-step fun directions with big cues — listening without testing.',
    skills: ['listening', 'play', 'imitation'],
    days: [
      ['Come Here Fun', 'Open arms: “Come here!” Celebrate approach.'],
      ['Give Ball', '“Give ball” with open palm and eye contact.'],
      ['Sit With Me', 'Pat cushion: “Sit.” Join for a tiny book.'],
      ['Clap Hands Cue', '“Clap hands” — he already can; pair with words.'],
      ['Find Shoes', 'Point to shoes: “Find shoes.” Help search together.'],
      ['Wave Bye Cue', '“Wave bye” at end of play.'],
      ['One Step Party', 'Mix easy directions with silly celebrations.'],
    ],
    projects: [
      {
        title: 'Obstacle Listen Path',
        materials: ['Pillows', 'Tape line on floor'],
        why: 'Moving while listening keeps it playful.',
      },
      {
        title: 'Treasure Hand-Me',
        materials: ['Basket', 'Familiar objects'],
        why: '“Give me ___” with the object in sight.',
      },
    ],
  },
  {
    title: 'People Play',
    theme: 'Social Play Routines',
    summary:
      'Peekaboo, row-your-boat, and chase — routines with roles he can join.',
    skills: ['play', 'imitation', 'jointAttention'],
    days: [
      ['Peekaboo Classic', 'Hide face; pause before “boo”; wait for cue.'],
      ['Row Boat', 'Hold hands, rock; pause mid-song for him to move.'],
      ['Chase Me', 'Slow chase; stop; wait for him to come/reach.'],
      ['Tickle Expect', 'Build anticipation with “I’m gonna…” then wait.'],
      ['Blanket Swing', 'Two adults if possible; pause for more gesture.'],
      ['Ring Around', 'Circle dance; fall down together; restart on cue.'],
      ['Routine Remix', 'Let him start the peekaboo by covering your face.'],
    ],
    projects: [
      {
        title: 'Peekaboo Fort',
        materials: ['Blanket', 'Couch cushions'],
        why: 'Hiding games strengthen joint attention and turn-taking.',
      },
      {
        title: 'Lap Song Medley',
        materials: ['None — just your lap'],
        why: 'Predictable songs teach him to anticipate and request.',
      },
    ],
  },
  {
    title: 'Put It Together',
    theme: 'Foundations Review',
    summary:
      'Combine imitation, gestures, requesting, and sounds — celebrate how far you’ve come.',
    skills: ['imitation', 'gestures', 'requesting', 'sounds'],
    days: [
      ['Imitation Medley', 'Clap, stomp, face — his choice of which to copy.'],
      ['Point & Reach Day', 'Practice both; accept either as communication.'],
      ['Wave & Give', 'Hello wave then give a toy into your hand.'],
      ['More Bubbles', 'Bubbles with more/reach/point — any works.'],
      ['Sound + Gesture', 'Pair “moo” with pointing at cow picture.'],
      ['Listen + Play', 'One easy direction inside a favorite game.'],
      ['Family Showcase', 'Show a relative his best gesture or clap game.'],
    ],
    projects: [
      {
        title: 'Communication Treasure Hunt',
        materials: ['3 hidden motivating items'],
        why: 'He uses reach/point/give to get help finding them.',
      },
      {
        title: 'Week Highlight Reel',
        materials: ['Phone notes or notebook'],
        why: 'Write what worked; replay those games next month.',
      },
    ],
  },
]

const earlyWordsThemes = [
  {
    title: 'First Word Targets',
    theme: 'Power Words',
    summary:
      'Focus on useful early words: mama/dada, more, up, go, ball — modeled in real moments.',
    skills: ['words', 'requesting', 'listening'],
    days: [
      ['More Word', 'Model “more” with gesture every snack pause.'],
      ['Up Word', 'Arms up: “Up!” before lifting.'],
      ['Go Word', 'Car at edge: “Go!” then roll.'],
      ['Ball Word', 'Hold ball: “Ball.” Wait. Give after any try.'],
      ['Mama/Dada', 'Person appears: clear “Mama!” or “Dada!”'],
      ['Open Word', 'Door/container: “Open.” Wait for sound/gesture.'],
      ['Word Party', 'Replay the week’s best word moments.'],
    ],
    projects: [
      {
        title: 'Power Word Wall',
        materials: ['Paper', 'Photos of mama, ball, snack'],
        why: 'Visual targets for the words you model most.',
      },
      {
        title: 'Up Elevator',
        materials: ['Couch cushions or adult arms'],
        why: '“Up” becomes meaningful with lift as the payoff.',
      },
    ],
  },
  {
    title: 'Choice Words',
    theme: 'This Or That',
    summary:
      'Offer two clear choices and model the word for what he picks.',
    skills: ['words', 'requesting', 'listening'],
    days: [
      ['Snack Choice', '“Apple or cracker?” Hold both; model his pick.'],
      ['Toy Choice', 'Two toys: name both; give the one he indicates.'],
      ['Book Choice', 'Two books; read the chosen one right away.'],
      ['Song Choice', 'Hum two songs; start the one he leans toward.'],
      ['Clothes Choice', 'Two shirts; narrate “Blue!” when chosen.'],
      ['Park Or Home', 'Simple outing choice with pictures if helpful.'],
      ['Celebrate Choice', 'Emphasize he decided — then name it.'],
    ],
    projects: [
      {
        title: 'Choice Board Cards',
        materials: ['2–4 photo cards of favorites'],
        why: 'Points/reaches at cards become words over time.',
      },
      {
        title: 'Snack Menu',
        materials: ['Two clear snack options'],
        why: 'Daily mealtime is perfect for choice language.',
      },
    ],
  },
  {
    title: 'Name The Thing',
    theme: 'Labels In Play',
    summary:
      'Short labels during play — one word at a time, right when he notices.',
    skills: ['words', 'jointAttention', 'play'],
    days: [
      ['Toy Labels', 'As he grabs: one clear word, then play.'],
      ['Body Parts', 'Wash hands: “Hand.” Touch and name.'],
      ['Food Names', 'At bites: “Banana.” No quiz — just model.'],
      ['Clothes On', '“Shoe” as it goes on; pause for any sound.'],
      ['Outside Labels', '“Tree,” “dog,” “car” when he looks.'],
      ['Bath Words', '“Water,” “wash,” “duck” in the tub.'],
      ['Label Replay', 'Revisit 5 words from the week in play.'],
    ],
    projects: [
      {
        title: 'Label Basket',
        materials: ['Basket with 5 familiar objects'],
        why: 'Pull out, name once, play — keep it light.',
      },
      {
        title: 'Photo Hunt Labels',
        materials: ['Phone photos of home objects'],
        why: 'Match photo to real object and name it.',
      },
    ],
  },
  {
    title: 'People Words',
    theme: 'Names & Greetings',
    summary:
      'Names of family, pets, and hello/bye with words plus gestures.',
    skills: ['words', 'gestures', 'listening'],
    days: [
      ['Name Game', 'Photo of family: clear name + point.'],
      ['Hello Word', 'Wave + “Hi!” when someone enters.'],
      ['Bye Word', 'Wave + “Bye!” when leaving rooms.'],
      ['Pet Name', 'If pet/toy pet: name each time he notices.'],
      ['Who Is It?', 'Knock; open; say the person’s name excitedly.'],
      ['Video Call Name', 'Brief call: wave, name, bye.'],
      ['Name Parade', 'Stuffed friends each get a name + hi.'],
    ],
    projects: [
      {
        title: 'Family Photo Book',
        materials: ['Printed photos in a small album'],
        why: 'Names stick when faces are familiar and loved.',
      },
      {
        title: 'Hello Door Practice',
        materials: ['Doorbell', 'Willing family member'],
        why: 'Real greetings pair gesture + word.',
      },
    ],
  },
  {
    title: 'Action Words',
    theme: 'Verbs In Motion',
    summary:
      'Go, stop, eat, sleep, wash — action words tied to big movements.',
    skills: ['words', 'listening', 'play'],
    days: [
      ['Go Stop', 'Run/walk: “Go!” … “Stop!” with your body.'],
      ['Eat Word', 'Pretend feed doll: “Eat.” Offer him a turn.'],
      ['Sleep Word', 'Blanket on teddy: “Sleep.” Shh and wait.'],
      ['Wash Word', 'Wash toy car: “Wash.” Splash gently.'],
      ['Open Close', 'Boxes: “Open.” “Close.” Big drama.'],
      ['Push Pull', 'Wagon/toy: “Push!” Model then wait.'],
      ['Action Day', 'Mix go/stop/eat in a silly obstacle path.'],
    ],
    projects: [
      {
        title: 'Teddy Care Routine',
        materials: ['Teddy', 'Blanket', 'Spoon', 'Cloth'],
        why: 'Care routines naturally teach action words.',
      },
      {
        title: 'Go Stop Road',
        materials: ['Tape road on floor', 'Toy car'],
        why: 'Clear go/stop moments with cars.',
      },
    ],
  },
  {
    title: 'Follow One Step',
    theme: 'Directions With Words',
    summary:
      'Simple spoken directions with gesture support fading over the week.',
    skills: ['listening', 'words', 'play'],
    days: [
      ['Bring Me', '“Bring shoes” with point; celebrate carry.'],
      ['Put In', '“Put in” block into bucket — model first.'],
      ['Sit Down', 'Pat spot: “Sit down” then start a song.'],
      ['Throw Ball', '“Throw ball” outdoors or soft indoor.'],
      ['Come Help', '“Come help” to push a laundry basket.'],
      ['Find ____', '“Find ball” when ball is half-visible.'],
      ['Direction Mix', 'Two easy directions in a fun circuit.'],
    ],
    projects: [
      {
        title: 'Helper Mission',
        materials: ['Laundry basket or recycling bin'],
        why: 'Real helping makes directions meaningful.',
      },
      {
        title: 'Put-In Station',
        materials: ['Container', '5 soft blocks'],
        why: 'Repetition of “put in” with instant success.',
      },
    ],
  },
  {
    title: 'Word + Gesture',
    theme: 'Pairing Signals',
    summary:
      'Always pair the word with the gesture he knows — then slowly let the word lead.',
    skills: ['words', 'gestures', 'requesting'],
    days: [
      ['More Pair', 'Say “more” + more gesture every time.'],
      ['All Done Pair', '“All done” + finished hands.'],
      ['Up Pair', '“Up” + lift arms.'],
      ['Bye Pair', '“Bye” + wave.'],
      ['Want Point', '“Want” + point to item.'],
      ['Help Pair', '“Help” + reach toward stuck toy.'],
      ['Fade Gesture', 'Say word first; add gesture only if needed.'],
    ],
    projects: [
      {
        title: 'Gesture-Word Cards',
        materials: ['Cards showing more/bye/up icons'],
        why: 'Visual reminder for caregivers to stay consistent.',
      },
      {
        title: 'Help Me Box',
        materials: ['Clear jar that’s hard to open', 'Favorite toy inside'],
        why: 'Natural “help” moment with word + reach.',
      },
    ],
  },
  {
    title: 'Words In Routines',
    theme: 'Daily Life Language',
    summary:
      'Bake language into meals, diaper, bath, and goodbye — the words he’ll hear most.',
    skills: ['words', 'listening', 'play'],
    days: [
      ['Meal Words', 'Same 3 words each meal: eat, more, all done.'],
      ['Diaper Script', 'Short consistent phrases; pause for participation.'],
      ['Bath Script', 'Water, wash, duck — same order daily.'],
      ['Out The Door', 'Shoes, coat, bye — ritual language.'],
      ['Bedtime Words', 'Book, sleep, love you — calm and consistent.'],
      ['Outside Walk', 'One word per interesting sight.'],
      ['Routine Review', 'Pick the strongest routine and double practice.'],
    ],
    projects: [
      {
        title: 'Routine Script Card',
        materials: ['Index card on fridge'],
        why: 'Whole family uses the same short phrases.',
      },
      {
        title: 'Bath Toy Story',
        materials: ['2 bath toys'],
        why: 'Tiny predictable story builds word expectation.',
      },
    ],
  },
]

function buildSteps(dayTitle, dayHint, skills, track) {
  const skill = skills[0]
  const isFoundations = track === 'foundations'
  return [
    {
      do: `Prepare a calm space. Sit face-to-face at his level for “${dayTitle}”. Keep the session short and playful.`,
      say: isFoundations
        ? 'Keep language simple — short phrases, warm tone.'
        : `Model the target word clearly once, then play.`,
      wait: 'Pause 5–10 seconds after you model. Silence is part of teaching.',
      success: 'Any look, reach, gesture, sound, or attempt counts.',
    },
    {
      do: dayHint,
      say: isFoundations
        ? 'Narrate what you see: “You’re looking!” “You reached!”'
        : 'Say the key word right when he notices or requests.',
      wait: 'After modeling, wait with an expectant look. Count slowly to 5.',
      celebrate: 'Big smile, clap, or gentle cheer — match his energy.',
      success: 'Approximation is success. Do not require a perfect copy.',
    },
    {
      do: 'Repeat the same tiny routine 3–5 times. Stop while he is still interested.',
      say: isFoundations
        ? 'Same words/gestures each repetition so the pattern is clear.'
        : 'Same target word each repetition.',
      wait: 'Lengthen your wait slightly on later turns.',
      celebrate: 'Celebrate the try, then give the payoff immediately.',
      success: 'Shorter engaged tries beat long frustrated sessions.',
    },
    {
      do: `Wrap up with something he already enjoys (clap game is great). Note one thing that worked for “${dayTitle}”.`,
      say: 'All done! with a clear finished gesture.',
      celebrate: 'End happy — even if today’s try was tiny.',
      success: 'You practiced. That is the win.',
    },
  ]
}

function buildProjectSteps(title, why) {
  return [
    {
      do: `Gather materials for “${title}”. Choose a time he is fed, rested, and curious.`,
      say: 'Keep setup playful — this is an experiment, not a test.',
    },
    {
      do: why,
      wait: 'Build in pauses so he can initiate reach, look, gesture, or sound.',
      celebrate: 'Respond instantly to communication attempts.',
      success: 'Engagement and any communicative try = success.',
    },
    {
      do: 'Run 2–4 short rounds. If he loses interest, switch to a favorite clap/imitation game.',
      say: 'All done when finished — model the gesture/word.',
      success: 'Stop on a high note.',
    },
  ]
}

function toWeek(theme, track, weekNumber, ageBand) {
  const id = `${track}-w${String(weekNumber).padStart(2, '0')}`
  const days = theme.days.map(([title, hint], i) => ({
    id: `${id}-d${i + 1}`,
    dayIndex: i + 1,
    title,
    durationMin: 5 + ((i + weekNumber) % 4),
    skills: theme.skills,
    goal: hint,
    steps: buildSteps(title, hint, theme.skills, track),
  }))
  const projects = theme.projects.map((p, i) => ({
    id: `${id}-p${i + 1}`,
    title: p.title,
    durationMin: 10 + i * 2,
    skills: theme.skills,
    materials: p.materials,
    why: p.why,
    steps: buildProjectSteps(p.title, p.why),
  }))
  return {
    id,
    track,
    weekNumber,
    title: theme.title,
    theme: theme.theme,
    ageBand,
    summary: theme.summary,
    days,
    projects,
  }
}

function emitModule(filename, exportName, weeks, trackComment) {
  const header = `import type { WeekPlan } from '../../types/curriculum'\n\n/** ${trackComment} */\nexport const ${exportName}: WeekPlan[] = `
  const body = JSON.stringify(weeks, null, 2)
  // Convert JSON to TS-ish: quote keys already fine; skills need no change
  fs.writeFileSync(path.join(outDir, filename), `${header}${body}\n`, 'utf8')
}

ensureDir(outDir)

const foundations = foundationsThemes.map((t, i) =>
  toWeek(t, 'foundations', i + 1, '18-24'),
)
const earlyWords = earlyWordsThemes.map((t, i) =>
  toWeek(t, 'early-words', i + 1, '24-30'),
)

// Building language + expanding stubs (placeholder weeks so library shows tracks)
const buildingThemes = [
  {
    title: 'Two-Word Sparks',
    theme: 'Combining Words',
    summary: 'Start combining words: more milk, go car, bye dada.',
    skills: ['words', 'play'],
    days: [
      ['More + Noun', 'Model “more crackers” as one short phrase.'],
      ['Go + Noun', '“Go car” before rolling.'],
      ['Bye + Name', '“Bye Grandma” with wave.'],
      ['My + Toy', '“My ball” during gentle claim play.'],
      ['Big Soft', 'Opposite pairs with toys: big/small.'],
      ['Help Me', '“Help open” when stuck.'],
      ['Phrase Party', 'Replay best two-word models.'],
    ],
    projects: [
      {
        title: 'Phrase Picture Pairs',
        materials: ['Paper', 'Markers or photos'],
        why: 'Visual pairs support two-word combinations.',
      },
      {
        title: 'Snack Phrase Bar',
        materials: ['Two snack options'],
        why: '“More ___” is a natural combo.',
      },
    ],
  },
  {
    title: 'Pretend Talk',
    theme: 'Pretend Play Language',
    summary: 'Feed dolls, drive cars, cook — language inside pretend.',
    skills: ['play', 'words'],
    days: [
      ['Feed Baby', '“Eat” while feeding doll; offer turn.'],
      ['Cook Stir', 'Bowl + spoon: “Cook.” “Hot!”'],
      ['Car Trip', '“Go!” “Stop!” on a tape road.'],
      ['Doctor Soft', 'Teddy checkup: “Ow.” “All better.”'],
      ['Store Play', 'Put items in bag: “Buy apple.”'],
      ['Bedtime Teddy', '“Sleep” routine with blanket.'],
      ['Pretend Showcase', 'Invite a family member into the scene.'],
    ],
    projects: [
      {
        title: 'Kitchen Band',
        materials: ['Bowl', 'Spoon', 'Cup'],
        why: 'Everyday pretend invites rich modeling.',
      },
      {
        title: 'Teddy Clinic',
        materials: ['Teddy', 'Cloth bandage'],
        why: 'Care play builds empathy words and actions.',
      },
    ],
  },
]

const expandingThemes = [
  {
    title: 'Story Time Talk',
    theme: 'Books & Stories',
    summary: 'Short stories with questions and retell play.',
    skills: ['words', 'listening', 'play'],
    days: [
      ['Picture Talk', 'Ask “What’s that?” then answer yourself if needed.'],
      ['What Happened', 'After a page: “Oh no!” narrate simply.'],
      ['Act It Out', 'Act one page with toys.'],
      ['Feeling Words', 'Happy/sad faces in the story.'],
      ['Predict', '“What’s next?” with a pause.'],
      ['Retell Play', 'Retell with 2 props.'],
      ['Favorite Book', 'Same book — let him lead page turns.'],
    ],
    projects: [
      {
        title: 'Story Prop Box',
        materials: ['Favorite book', '2 related toys'],
        why: 'Props make stories interactive.',
      },
      {
        title: 'Make A Mini Book',
        materials: ['Paper', 'Family photos'],
        why: 'Personal stories boost engagement.',
      },
    ],
  },
  {
    title: 'Questions & Categories',
    theme: 'Thinking Words',
    summary: 'Simple who/what and sorting games.',
    skills: ['words', 'listening', 'play'],
    days: [
      ['What Is It', 'Name objects in a mystery bag.'],
      ['Who Is It', 'Family photo questions.'],
      ['Food Or Toy', 'Sort into two piles with labels.'],
      ['Where Games', '“Where’s shoe?” search together.'],
      ['Same Different', 'Two spoons vs spoon+car.'],
      ['Why Softly', 'Simple why with your own answer modeled.'],
      ['Category Party', 'Animals vs vehicles sort.'],
    ],
    projects: [
      {
        title: 'Sort Mat',
        materials: ['Two hoops or tape squares', 'Mixed toys'],
        why: 'Categories build flexible language.',
      },
      {
        title: 'Mystery Bag',
        materials: ['Opaque bag', 'Familiar objects'],
        why: 'Touch + name without pressure.',
      },
    ],
  },
]

const building = buildingThemes.map((t, i) =>
  toWeek(t, 'building-language', i + 1, '30-36'),
)
const expanding = expandingThemes.map((t, i) =>
  toWeek(t, 'expanding', i + 1, '36-48'),
)

emitModule(
  'foundations.ts',
  'foundationsWeeks',
  foundations,
  'Foundations track: 12 weeks (18–24 months focus)',
)
emitModule(
  'earlyWords.ts',
  'earlyWordsWeeks',
  earlyWords,
  'Early Words track: 8 weeks (24–30 months)',
)
emitModule(
  'buildingLanguage.ts',
  'buildingLanguageWeeks',
  building,
  'Building Language starter weeks (30–36 months)',
)
emitModule(
  'expanding.ts',
  'expandingWeeks',
  expanding,
  'Expanding starter weeks (3–4 years)',
)

const index = `import type { WeekPlan, TrackId } from '../../types/curriculum'
import { foundationsWeeks } from './foundations'
import { earlyWordsWeeks } from './earlyWords'
import { buildingLanguageWeeks } from './buildingLanguage'
import { expandingWeeks } from './expanding'

export const allWeeks: WeekPlan[] = [
  ...foundationsWeeks,
  ...earlyWordsWeeks,
  ...buildingLanguageWeeks,
  ...expandingWeeks,
]

export function getWeeksForTrack(track: TrackId): WeekPlan[] {
  return allWeeks.filter((w) => w.track === track)
}

export function getWeekById(id: string): WeekPlan | undefined {
  return allWeeks.find((w) => w.id === id)
}

export function getDayById(dayId: string) {
  for (const week of allWeeks) {
    const found = week.days.find((d) => d.id === dayId)
    if (found) return { week, day: found }
  }
  return undefined
}

export function getProjectById(projectId: string) {
  for (const week of allWeeks) {
    const found = week.projects.find((p) => p.id === projectId)
    if (found) return { week, project: found }
  }
  return undefined
}

export function getNextWeek(currentWeekId: string): WeekPlan | undefined {
  const current = getWeekById(currentWeekId)
  if (!current) return undefined
  const trackWeeks = getWeeksForTrack(current.track)
  const idx = trackWeeks.findIndex((w) => w.id === currentWeekId)
  if (idx < 0 || idx >= trackWeeks.length - 1) return undefined
  return trackWeeks[idx + 1]
}

export function getFirstWeekForTrack(track: TrackId): WeekPlan | undefined {
  return getWeeksForTrack(track)[0]
}
`

fs.writeFileSync(path.join(outDir, 'index.ts'), index, 'utf8')

console.log(
  `Wrote ${foundations.length} foundations, ${earlyWords.length} early-words, ${building.length} building, ${expanding.length} expanding weeks.`,
)
