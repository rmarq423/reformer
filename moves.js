/*
  moves.js: everything you'd want to edit lives here. No app logic.

  SPRINGS are always PAETA colors: Y = yellow (light), G = green (medium), R = red (heavy).
  They come from the "Reformer Spring Cheat Sheet". Do not copy colors from a
  Club Pilates video: red is medium there but heavy on this machine.

  CUES and SETUP text are drafts and have not been reviewed by an instructor.

  To add a video to a move, add:  video: { id: 'YOUTUBE_ID', start: 42, end: 60 }
  The id is the part after v= in the YouTube address. start and end are seconds.
  A move without a video shows its drawing.

  Fields
    level   1 = Easy, 2 = only shown when "All moves" is picked
    box     true = needs the long box
    bar     'up' or 'down'
    sides   true = the timer splits in half and says to switch
    careful short warning shown under the cue
    sketch  the drawing (see drawing notes at the bottom of app.js)
*/
window.REFORMER = {
  profiles: [
    { id: 'p1', name: 'Ryan' },
    { id: 'p2', name: 'My wife' }
  ],
  weeklyGoal: 3,

  // Lightest to heaviest. "Lighter" and "Heavier" step along this list.
  springSteps: ['Y', 'G', 'GY', 'GG', 'GGY', 'GGR'],

  // Workout order. Moves with the same springs are done together.
  springOrder: ['GGY', 'GGR', 'GY', 'GG', 'G', 'Y'],

  moves: [
    /* ---------- Lower body ---------- */
    { id: 'footwork', name: 'Footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Lie on your back, shoulders against the rests, balls of your feet on the bar.',
      cue: 'Press out, then take twice as long coming back.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0,  hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 12, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    { id: 'pilates-v', name: 'Pilates V', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Same position. Heels together, toes apart on the bar.',
      cue: 'Keep your heels glued together the whole way.',
      sketch: { view: 'top', secs: 4, frames: [
        { c: 0,  arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 1, 1], [74, -1.5, -1, 1]], ll: 8 },
        { c: 11, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 1, 1], [74, -1.5, -1, 1]], ll: 11.6 } ] } },

    { id: 'wide', name: 'Wide stance', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Same position. Feet at the outer ends of the bar.',
      cue: 'Point your knees the same way as your toes.',
      sketch: { view: 'top', secs: 4, frames: [
        { c: 0,  arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 11, 1, 1], [74, -11, -1, 1]], ll: 8.4 },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 11, 1, 1], [74, -11, -1, 1]], ll: 12 } ] } },

    { id: 'calf-raises', name: 'Calf raises', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Same position, balls of your feet on the bar, legs long.',
      cue: 'Legs stay straight. Only your ankles move.',
      video: { id: '-2kU3cN2PP0', start: 0, end: 49 },   // Complete Pilates, played by YouTube's own player
      sketch: { view: 'side', secs: 2.6, frames: [
        { c: 10.6, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[74, 32.5, 1, 1, -75]] },
        { c: 13.6, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[71.4, 30.4, 1, 1, -28]] } ] } },

    { id: 'running', name: 'Running', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Same position, legs long, balls of your feet on the bar.',
      cue: 'One heel drops as the other knee bends. Keep the carriage still.',
      sketch: { view: 'side', secs: 1.5, frames: [
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[74, 32.5, 1, 1, -75], [70, 29.5, 1, 1, -20]] },
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[70, 29.5, 1, 1, -20], [74, 32.5, 1, 1, -75]] } ] } },

    { id: 'bridge', name: 'Bridge', group: 'legs', level: 1, springs: 'GGY', bar: 'up',
      setup: 'Headrest FLAT. On your back, feet on the bar, hip width apart.',
      cue: 'Peel your back up one bone at a time. The carriage stays home.',
      sketch: { view: 'side', secs: 5, frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 0, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    { id: 'single-leg', name: 'Single-leg footwork', group: 'legs', level: 1, springs: 'GY', bar: 'up', sides: true,
      setup: 'On your back, one foot on the bar, other knee bent in the air.',
      cue: 'Keep your hips level. Push through the whole foot.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0,  hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65], [68, 26, 1, 0, 0]] },
        { c: 12, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65], [68, 26, 1, 0, 0]] } ] } },

    { id: 'bridge-press', name: 'Bridge with press', group: 'legs', level: 2, springs: 'GY', bar: 'up',
      setup: 'Headrest FLAT. Lift into a bridge with your feet on the bar.',
      cue: 'Stay lifted. Press the carriage out a little and pull it back.',
      careful: 'Light springs: small range, go slow.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 9, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    /* ---------- Feet in straps ---------- */
    { id: 'frogs', name: 'Frogs', group: 'legs', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, feet in the straps, heels together, knees open.',
      cue: 'Press your legs out low, then bend. Tailbone stays heavy.',
      sketch: { view: 'top', secs: 4, strap: 'foot', frames: [
        { c: 0,  arms: [[62, 7, 0], [62, -7, 0]], legs: [[72, 1.5, 1], [72, -1.5, -1]], ll: 8 },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[84, 1.5, 1], [84, -1.5, -1]], ll: 11.2 } ] } },

    { id: 'leg-circles', name: 'Leg circles', group: 'legs', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, feet in the straps, legs long.',
      cue: 'Open, circle down, together, up. Keep your hips still.',
      sketch: { view: 'top', secs: 5, strap: 'foot', cycle: true, frames: [
        { c: 3,  arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 0], [74, -1.5, 0]] },
        { c: 5,  arms: [[62, 7, 0], [62, -7, 0]], legs: [[78, 11, 0], [78, -11, 0]] },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[84, 9, 0], [84, -9, 0]] },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[86, 1.5, 0], [86, -1.5, 0]] } ] } },

    { id: 'leg-lowers', name: 'Leg lifts and lowers', group: 'legs', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, feet in the straps, legs straight up.',
      cue: 'Lower only until your back wants to arch, then lift.',
      sketch: { view: 'side', secs: 5, strap: 'foot', frames: [
        { c: 2,  hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[65, 15.6, 1, 0, -80]] },
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[82, 25, 1, 0, -35]] } ] } },

    { id: 'openings', name: 'Leg openings', group: 'legs', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, feet in the straps, legs long.',
      cue: 'Open to a V you can control, then squeeze together.',
      sketch: { view: 'top', secs: 4.5, strap: 'foot', frames: [
        { c: 8, arms: [[62, 7, 0], [62, -7, 0]], legs: [[85, 1.5, 0], [85, -1.5, 0]] },
        { c: 6, arms: [[62, 7, 0], [62, -7, 0]], legs: [[79, 15, 0], [79, -15, 0]] } ] } },

    { id: 'scissors', name: 'Walking / scissors', group: 'legs', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, feet in the straps, legs long.',
      cue: 'Small, even switches. Keep the carriage as still as you can.',
      sketch: { view: 'side', secs: 2.4, strap: 'foot', frames: [
        { c: 7, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[69, 16.4, 1, 0, -75], [81, 24, 1, 0, -40]] },
        { c: 7, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[81, 24, 1, 0, -40], [69, 16.4, 1, 0, -75]] } ] } },

    { id: 'hamstring', name: 'Hamstring stretch', group: 'legs', level: 1, springs: 'GY', bar: 'up', late: true,
      setup: 'On your back, feet in the straps, legs straight up.',
      cue: 'Let the straps bring your legs toward you. Breathe and hold.',
      sketch: { view: 'side', secs: 8, strap: 'foot', frames: [
        { c: 4, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[69, 16.4, 1, 0, -75]] },
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[58, 16.2, 1, 0, -105]] } ] } },

    /* ---------- Upper body ---------- */
    { id: 'arm-press', name: 'Lying arm press', group: 'upper', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, knees bent in the air, a strap in each hand, arms up.',
      cue: 'Pull straight arms down to your sides. Slow on the way up.',
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[49, 23, 0]], legs: [[75, 27.5, 1, 0, 0]] },
        { c: 9, hip: [63, 39.5], sh: [48, 39.5], arms: [[64.5, 39, 0]], legs: [[75, 27.5, 1, 0, 0]] } ] } },

    { id: 'arm-circles', name: 'Lying arm circles', group: 'upper', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, knees bent in the air, a strap in each hand.',
      cue: 'Down to your sides, out to a T, back up. Ribs stay heavy.',
      sketch: { view: 'top', secs: 5, strap: 'hand', cycle: true, frames: [
        { c: 0, arms: [[51, 4, 0], [51, -4, 0]],   legs: [[72, 3, 0], [72, -3, 0]] },
        { c: 9, arms: [[64, 7, 0], [64, -7, 0]],   legs: [[72, 3, 0], [72, -3, 0]] },
        { c: 5, arms: [[49, 20, 0], [49, -20, 0]], legs: [[72, 3, 0], [72, -3, 0]] } ] } },

    { id: 'row', name: 'Seated row', group: 'upper', level: 1, springs: 'G', bar: 'up',
      setup: 'Sit facing the pulleys, away from the bar. A strap in each hand.',
      cue: 'Pull your elbows straight back. Sit tall, no leaning.',
      sketch: { view: 'side', secs: 3.6, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[42.5, 28, 1]], legs: [[36, 40, 0, 0, -90]] },
        { c: 8, hip: [59, 39.5], sh: [59, 24.5], arms: [[54, 31, 1]],   legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'chest-expansion', name: 'Chest expansion', group: 'upper', level: 1, springs: 'G', bar: 'up',
      setup: 'Sit facing the pulleys, arms straight out in front.',
      cue: 'Press straight arms down and back. Open your chest.',
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[43, 30, 0]], legs: [[36, 40, 0, 0, -90]] },
        { c: 8, hip: [59, 39.5], sh: [59, 24.5], arms: [[63, 40.5, 0]], legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'biceps', name: 'Seated biceps', group: 'upper', level: 1, springs: 'G', bar: 'up',
      setup: 'Sit facing the pulleys, arms out in front, palms up.',
      cue: 'Bend only at the elbow. Upper arms stay put.',
      sketch: { view: 'side', secs: 3.4, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[42.8, 28.5, 1]], legs: [[36, 40, 0, 0, -90]] },
        { c: 6, hip: [59, 39.5], sh: [59, 24.5], arms: [[51, 19.5, 1]], legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'hug-a-tree', name: 'Hug a tree', group: 'upper', level: 1, springs: 'Y', bar: 'up',
      setup: 'Sit facing the bar, back near the shoulder rests, arms wide.',
      cue: 'Sweep your arms together like hugging a big tree.',
      sketch: { view: 'front', secs: 4, frames: [
        { arms: [[65, 27, -1], [25, 27, 1]], al: 8.6 },
        { arms: [[47, 29, -1], [43, 29, 1]], al: 7 } ] } },

    { id: 'platter', name: 'Serving platter', group: 'upper', level: 1, springs: 'Y', bar: 'up',
      setup: 'Sit facing the bar, elbows at your ribs, palms up.',
      cue: 'Reach forward like you are handing over a tray.',
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [52, 39.5], sh: [52, 24.5], arms: [[60, 31.5, -1]], legs: [[74, 40, 0, 0, -90]] },
        { c: 7, hip: [52, 39.5], sh: [52, 24.5], arms: [[68.4, 26, -1]], legs: [[74, 40, 0, 0, -90]] } ] } },

    { id: 'side-rotation', name: 'Side-facing rotation', group: 'upper', level: 1, springs: 'Y', bar: 'up', sides: true,
      setup: 'Sit sideways. Hold one strap with the hand farthest from the pulleys.',
      cue: 'Elbow stays pinned to your side. Swing the hand outward.',
      sketch: { view: 'front', secs: 3.6, strap: 'hand', frames: [
        { arms: [[43, 33.5, -1], [38, 39, 1]], al: 8.2 },
        { arms: [[59, 32.5, 1], [38, 39, 1]], al: 8.2, flat: true } ] } },

    { id: 'pulling-straps', name: 'Pulling straps', group: 'upper', level: 2, springs: 'G', bar: 'down', box: true,
      setup: 'Lie face down on the long box, chest at the front edge, facing the pulleys.',
      cue: 'Pull straight arms back to your hips and let your chest float.',
      careful: 'Skip this one if your back complains.',
      sketch: { view: 'side', secs: 4.4, strap: 'hand', box: true, frames: [
        { c: 0,  hip: [62, 31.5], sh: [47, 31],   head: [41, 30.5], arms: [[34, 41, 0]], legs: [[86, 31.5, 0, 0, 0]] },
        { c: 10, hip: [62, 31.5], sh: [47.6, 28], head: [42, 25],   arms: [[64, 30, 0]], legs: [[86, 31.5, 0, 0, 0]] } ] } },

    { id: 't-pulls', name: 'T-pulls', group: 'upper', level: 2, springs: 'Y', bar: 'down', box: true,
      setup: 'Lie face down on the long box, arms out to a T, facing the pulleys.',
      cue: 'Sweep your arms back to your hips. Keep your neck long.',
      careful: 'Skip this one if your back complains.',
      sketch: { view: 'top', secs: 4.4, strap: 'hand', box: true, frames: [
        { c: 0, arms: [[47, 20, 0], [47, -20, 0]], legs: [[85, 2.5, 0], [85, -2.5, 0]] },
        { c: 9, arms: [[64, 6, 0], [64, -6, 0]],   legs: [[85, 2.5, 0], [85, -2.5, 0]] } ] } },

    /* ---------- Core and full body ---------- */
    { id: 'hundred', name: 'The Hundred', group: 'core', level: 1, springs: 'GY', bar: 'up',
      setup: 'On your back, knees bent in the air, a strap in each hand.',
      cue: 'Curl up, pump your arms. In for 5, out for 5.',
      careful: 'Neck sore? Keep your head down.',
      sketch: { view: 'side', secs: 0.8, strap: 'hand', frames: [
        { c: 8, hip: [63, 39.5], sh: [48.6, 36], head: [45, 30.5], arms: [[65, 35, 0]], legs: [[75, 27.5, 1, 0, 0]] },
        { c: 8, hip: [63, 39.5], sh: [48.6, 36], head: [45, 30.5], arms: [[65, 39, 0]], legs: [[75, 27.5, 1, 0, 0]] } ] } },

    { id: 'elephant', name: 'Elephant', group: 'core', level: 1, springs: 'GY', bar: 'up',
      setup: 'Stand on the carriage, heels at the shoulder rests, hands on the bar.',
      cue: 'Round your back, press the carriage away with your heels, pull it in with your abs.',
      careful: 'Hold the bar before you step on, and until you are off.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [50, 16.5], sh: [61, 26],   head: [66, 31.5], arms: [[75, 28.5, 0, 1]], legs: [[48.5, 39.5, 0, 0, 0]] },
        { c: 7, hip: [55, 17],   sh: [66.5, 26.5], head: [71.5, 32], arms: [[75, 28.5, 0, 1]], legs: [[48.5, 39.5, 0, 0, 0]] } ] } },

    { id: 'knee-stretches', name: 'Knee stretches', group: 'core', level: 1, springs: 'GG', bar: 'up',
      setup: 'Kneel with your feet against the shoulder rests, hands on the bar.',
      cue: 'Round your back. Push the carriage out with your legs, pull it in with your abs.',
      careful: 'Hold the bar the whole time.',
      sketch: { view: 'side', secs: 2.8, frames: [
        { c: 0, hip: [50.5, 31], sh: [62, 22],   head: [67.5, 20], arms: [[75, 28.5, 0, 1]], legs: [[47.5, 40.5, 1, 0, 180]] },
        { c: 8, hip: [58, 29.5], sh: [70, 20.5], head: [75.5, 18.5], arms: [[75, 28.5, 0, 1]], legs: [[47.5, 40.5, 1, 0, 180]] } ] } },

    { id: 'scooter', name: 'Scooter', group: 'core', level: 1, springs: 'G', bar: 'up', sides: true,
      setup: 'One foot on the FLOOR beside the machine, other foot against a shoulder rest, hands on the bar.',
      cue: 'Push the carriage back with your leg. Standing knee stays soft.',
      careful: 'Hold the bar. Light spring, so go slow.',
      sketch: { view: 'side', secs: 3.6, frames: [
        { c: 0, hip: [61, 30.5, 1], sh: [68.5, 17.5, 1], head: [72.5, 12.5, 1], arms: [[75, 28.5, -1, 1]], legs: [[48, 39.5, 1, 0, 40], [60, 52.6, 1, 1, 0]] },
        { c: 9, hip: [61, 30.5, 1], sh: [68.5, 17.5, 1], head: [72.5, 12.5, 1], arms: [[75, 28.5, -1, 1]], legs: [[48, 39.5, 1, 0, 40], [60, 52.6, 1, 1, 0]] } ] } },

    { id: 'plank', name: 'Plank / long stretch', group: 'core', level: 2, springs: 'GY', bar: 'up',
      setup: 'Hands on the bar, toes on the carriage against the shoulder rests, body in one line.',
      cue: 'Glide the whole plank back a few inches, then pull it in.',
      careful: 'This is an advanced move. Drop to your knees any time.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [62.8, 21.5], sh: [73, 11.5], head: [77.5, 7.5], arms: [[75, 28.5, 0, 1]], legs: [[47, 39, 0, 0, 45]] },
        { c: 6, hip: [62.6, 22],   sh: [73, 12.5], head: [77.5, 8.5], arms: [[75, 28.5, 0, 1]], legs: [[47, 39, 0, 0, 45]] } ] } },

    { id: 'mermaid', name: 'Mermaid stretch', group: 'core', level: 1, springs: 'G', bar: 'up', sides: true, late: true,
      setup: 'Sit sideways, legs folded, one hand on the bar, other arm up.',
      cue: 'Push the bar away and lean over it. Reach long, not down.',
      sketch: { view: 'side', secs: 6, frames: [
        { c: 0, hip: [57, 39.5], sh: [57.5, 25], head: [58, 18.5], arms: [[75, 28.5, 0, 1], [54, 8.5, 0]], legs: [[50, 41, -1, 0, 180], [64, 41, 1, 0, 180]], ll: 6 },
        { c: 9, hip: [57, 39.5], sh: [67.5, 29], head: [72.5, 24.5], arms: [[75, 28.5, 0, 1], [80, 17, 0]], legs: [[50, 41, -1, 0, 180], [64, 41, 1, 0, 180]], ll: 6 } ] } }
  ]
};
