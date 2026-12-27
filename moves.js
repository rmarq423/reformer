/*
  moves.js: everything you'd want to edit lives here. No app logic.

  SPRINGS are always PAETA colors: Y = yellow (light), G = green (medium), R = red (heavy).
  They come from the "Reformer Spring Cheat Sheet". Do not copy colors from a
  Club Pilates video: red is medium there but heavy on this machine.

  The words are drafts and have not been reviewed by an instructor. They are both
  shown on screen and read out loud, so keep them short and write them as speech.

  Fields
    stage   which part of class it belongs to (see stages below)
    level   1 = Beginner, 2 = Advanced
    bar     'up' = the usual setting, 'down' = lowered (long box only)
    gear    'bar' feet or hands on the bar, 'foot' strap loops on your feet, 'hand' strap loops in your hands, 'none' straps hung up
    pose    which way you are, so the app gives you time to turn around
    setup   how to get into position
    how     the move itself
    how2    said at halfway when you reverse direction (needs reverse: true)
    form    three reminders, said one at a time
    easier  what to do instead
    sides   true = the timer splits in half and says to switch sides
    own     true = not on the spring chart; the carriage stays still for it
    sketch  the drawing (see drawing notes at the bottom of app.js)

  TODO: YouTube clips are off because an ad got stuck on the TV. To try again, set
  useVideos to true. A move with a video looks like:
    video: { id: 'YOUTUBE_ID', start: 42, end: 60 }
*/
window.REFORMER = {
  profiles: [
    { id: 'p1', name: 'Ryan' },
    { id: 'p2', name: 'Sarah' }
  ],
  weeklyGoal: 3,
  useVideos: false,

  // The footbar stays here for the whole workout, except on the long box.
  barUp: 'One notch past upright, leaning away from the carriage',
  barDown: 'Flat, pointing away from the carriage',

  // Lightest to heaviest. "Lighter" and "Heavier" step along this list.
  springSteps: ['Y', 'G', 'GY', 'GG', 'GGY', 'GGR'],

  // Class order. Within a stage, moves with the same springs go together, in springOrder.
  stages: [
    { id: 'footwork', name: 'Footwork', note: 'On your back, feet on the bar' },
    { id: 'bridges', name: 'Bridges and single leg', note: 'On your back, feet on the bar' },
    { id: 'straps', name: 'Feet in straps', note: 'On your back, straps on your feet' },
    { id: 'lying', name: 'Lying arms and abs', note: 'On your back' },
    { id: 'seated', name: 'Seated arms', note: 'Sitting up' },
    { id: 'kneeling', name: 'Kneeling and standing', note: 'Advanced' },
    { id: 'box', name: 'Long box', note: 'Advanced' }
  ],
  springOrder: ['GGY', 'GGR', 'GY', 'GG', 'G', 'Y'],

  moves: [
    /* ---------- Footwork ---------- */
    { id: 'footwork', name: 'Footwork', stage: 'footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Lie on your back, shoulders snug against the rests. Balls of your feet on the bar, hip width apart.',
      how: 'Breathe out and press the carriage away until your legs are long. Breathe in and come back slowly.',
      form: ['Low back heavy, ribs soft.', 'Knees track over your second toes.', 'Resist on the way in. No banging.'],
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 12, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    { id: 'pilates-v', name: 'Pilates V', stage: 'footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Same position. Bring your heels together and toes apart, in a small V on the bar.',
      how: 'Press out and squeeze your inner thighs together. Slowly bend and come back in.',
      form: ['Heels stay glued together.', 'Knees open only as wide as your shoulders.', 'Shoulders relaxed, neck long.'],
      sketch: { view: 'top', secs: 4, frames: [
        { c: 0, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 1, 1], [74, -1.5, -1, 1]], ll: 8 },
        { c: 11, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 1, 1], [74, -1.5, -1, 1]], ll: 11.6 } ] } },

    { id: 'wide', name: 'Wide stance', stage: 'footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Same position. Move your feet to the outer ends of the bar, toes turned out a little.',
      how: 'Press out through your heels. Come back in with control.',
      form: ['Knees point the same way as your toes.', 'Tailbone stays down.', 'Breathe out as you press.'],
      sketch: { view: 'top', secs: 4, frames: [
        { c: 0, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 11, 1, 1], [74, -11, -1, 1]], ll: 8.4 },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 11, 1, 1], [74, -11, -1, 1]], ll: 12 } ] } },

    { id: 'calf-raises', name: 'Calf raises', stage: 'footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Balls of your feet on the bar, hip width. Press out until your legs are long.',
      how: 'Lower your heels under the bar, then press up high onto your toes.',
      form: ['Legs stay straight, knees not locked.', 'Even weight across all ten toes.', 'Go slow. Use the full stretch.'],
      video: { id: '-2kU3cN2PP0', start: 0, end: 49 },   // Complete Pilates
      sketch: { view: 'side', secs: 2.6, frames: [
        { c: 10.6, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[74, 32.5, 1, 1, -75]] },
        { c: 13.6, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[71.4, 30.4, 1, 1, -28]] } ] } },

    { id: 'running', name: 'Running', stage: 'footwork', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Stay pressed out, legs long, balls of your feet on the bar.',
      how: 'Bend one knee as the other heel drops under the bar. Switch, like walking in place.',
      form: ['Hips stay level. No rocking.', 'Keep the carriage still.', 'Stretch the calf of the straight leg.'],
      sketch: { view: 'side', secs: 1.5, frames: [
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[74, 32.5, 1, 1, -75], [70, 29.5, 1, 1, -20]] },
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[70, 29.5, 1, 1, -20], [74, 32.5, 1, 1, -75]] } ] } },

    /* ---------- Bridges and single leg ---------- */
    { id: 'bridge', name: 'Bridge', stage: 'bridges', group: 'legs', level: 1, springs: 'GGY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Check that your headrest is flat. Feet on the bar, hip width, arms long by your sides.',
      how: 'Breathe out and peel your back up one bone at a time. Breathe in at the top. Roll down slowly.',
      form: ['The carriage stays home.', 'Squeeze your glutes at the top.', 'Ribs down. Don\'t arch your back.'],
      sketch: { view: 'side', secs: 5, frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 0, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    { id: 'single-leg', name: 'Single-leg footwork', stage: 'bridges', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'bar', pose: 'lying', sides: true,
      setup: 'One foot on the middle of the bar. Lift the other leg, knee bent over your hip.',
      how: 'Press out with one leg. Come back in slowly.',
      form: ['Hips stay level.', 'Push through your whole foot.', 'The lifted leg stays still.'],
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65], [68, 26, 1, 0, 0]] },
        { c: 12, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65], [68, 26, 1, 0, 0]] } ] } },

    { id: 'bridge-press', name: 'Bridge with press', stage: 'bridges', group: 'legs', level: 2, springs: 'GY', bar: 'up', gear: 'bar', pose: 'lying',
      setup: 'Headrest flat. Feet on the bar, then roll up into a bridge.',
      how: 'Stay lifted. Press the carriage out a few inches, then pull it back with your hamstrings.',
      form: ['Hips stay the same height.', 'Small range. Go slow.', 'Ribs down, neck soft.'],
      easier: 'Regular bridge, carriage still.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] },
        { c: 9, hip: [61, 32], sh: [48, 39.5], head: [42, 38.8], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65]] } ] } },

    /* ---------- Feet in straps ---------- */
    { id: 'frogs', name: 'Frogs', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying',
      setup: 'One foot in each strap loop. Heels together, toes apart, knees open.',
      how: 'Breathe out and press your legs long on a low diagonal. Bend and come back in.',
      form: ['Heels stay together.', 'Tailbone stays heavy.', 'Stop before your back arches.'],
      sketch: { view: 'top', secs: 4, strap: 'foot', frames: [
        { c: 0, arms: [[62, 7, 0], [62, -7, 0]], legs: [[72, 1.5, 1], [72, -1.5, -1]], ll: 8 },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[84, 1.5, 1], [84, -1.5, -1]], ll: 11.2 } ] } },

    { id: 'leg-lowers', name: 'Leg lifts and lowers', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying',
      setup: 'Feet in the straps, legs long and reaching up, heels together.',
      how: 'Breathe in and lower your legs slowly. Breathe out and lift them back up.',
      form: ['Lower only until your back wants to arch.', 'Tailbone stays heavy.', 'Keep the straps tight.'],
      sketch: { view: 'side', secs: 5, strap: 'foot', frames: [
        { c: 2, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[65, 15.6, 1, 0, -80]] },
        { c: 11, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[82, 25, 1, 0, -35]] } ] } },

    { id: 'leg-circles', name: 'Leg circles', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying', reverse: true,
      setup: 'Feet in the straps, legs long and reaching up.',
      how: 'Open your legs, circle down, squeeze together, and float back up.',
      how2: 'Now reverse. Down the middle first, then open, around, and up.',
      form: ['Hips stay still. Only your legs move.', 'Make them smaller if your back arches.', 'Keep the straps tight.'],
      sketch: { view: 'top', secs: 5, strap: 'foot', cycle: true, frames: [
        { c: 3, arms: [[62, 7, 0], [62, -7, 0]], legs: [[74, 1.5, 0], [74, -1.5, 0]] },
        { c: 5, arms: [[62, 7, 0], [62, -7, 0]], legs: [[78, 11, 0], [78, -11, 0]] },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[84, 9, 0], [84, -9, 0]] },
        { c: 10, arms: [[62, 7, 0], [62, -7, 0]], legs: [[86, 1.5, 0], [86, -1.5, 0]] } ] } },

    { id: 'openings', name: 'Leg openings', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying',
      setup: 'Feet in the straps, legs long on a diagonal.',
      how: 'Open to a V you can control. Breathe out and squeeze your legs together.',
      form: ['Inner thighs do the work.', 'Stay out of a deep stretch.', 'Low back stays quiet.'],
      sketch: { view: 'top', secs: 4.5, strap: 'foot', frames: [
        { c: 8, arms: [[62, 7, 0], [62, -7, 0]], legs: [[85, 1.5, 0], [85, -1.5, 0]] },
        { c: 6, arms: [[62, 7, 0], [62, -7, 0]], legs: [[79, 15, 0], [79, -15, 0]] } ] } },

    { id: 'scissors', name: 'Walking / scissors', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying',
      setup: 'Feet in the straps, legs long on a diagonal.',
      how: 'Lift one leg as the other lowers. Small, even switches.',
      form: ['Keep the carriage as still as you can.', 'Hips stay square.', 'Reach out through both heels.'],
      sketch: { view: 'side', secs: 2.4, strap: 'foot', frames: [
        { c: 7, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[69, 16.4, 1, 0, -75], [81, 24, 1, 0, -40]] },
        { c: 7, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[81, 24, 1, 0, -40], [69, 16.4, 1, 0, -75]] } ] } },

    { id: 'hamstring', name: 'Hamstring stretch', stage: 'straps', group: 'legs', level: 1, springs: 'GY', bar: 'up', gear: 'foot', pose: 'lying', late: true,
      setup: 'Feet in the straps, legs long and reaching up. This is your stretch.',
      how: 'Let the straps gently bring your legs toward you. Hold there and breathe.',
      form: ['Tailbone stays down.', 'Soften your knees if it pulls behind them.', 'Shoulders and jaw relaxed.'],
      sketch: { view: 'side', secs: 8, strap: 'foot', frames: [
        { c: 4, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[69, 16.4, 1, 0, -75]] },
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[58, 16.2, 1, 0, -105]] } ] } },

    /* ---------- Lying arms and abs ---------- */
    { id: 'arm-press', name: 'Lying arm press', stage: 'lying', group: 'upper', level: 1, springs: 'GY', bar: 'up', gear: 'hand', pose: 'lying',
      setup: 'A strap loop in each hand. Knees bent in the air over your hips, arms reaching up.',
      how: 'Breathe out and press straight arms down to your sides. Slowly float them back up.',
      form: ['Shoulders away from your ears.', 'Ribs stay heavy.', 'Wrists straight.'],
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[49, 23, 0]], legs: [[75, 27.5, 1, 0, 0]] },
        { c: 9, hip: [63, 39.5], sh: [48, 39.5], arms: [[64.5, 39, 0]], legs: [[75, 27.5, 1, 0, 0]] } ] } },

    { id: 'arm-circles', name: 'Lying arm circles', stage: 'lying', group: 'upper', level: 1, springs: 'GY', bar: 'up', gear: 'hand', pose: 'lying', reverse: true,
      setup: 'A strap in each hand, knees bent in the air, arms reaching up.',
      how: 'Press down to your sides, sweep out to a T, and back up.',
      how2: 'Now go the other way. Out to a T, down to your sides, and up.',
      form: ['Ribs stay heavy.', 'Shoulders stay down on the carriage.', 'Smooth and even. No jerking.'],
      sketch: { view: 'top', secs: 5, strap: 'hand', cycle: true, frames: [
        { c: 0, arms: [[51, 4, 0], [51, -4, 0]], legs: [[72, 3, 0], [72, -3, 0]] },
        { c: 9, arms: [[64, 7, 0], [64, -7, 0]], legs: [[72, 3, 0], [72, -3, 0]] },
        { c: 5, arms: [[49, 20, 0], [49, -20, 0]], legs: [[72, 3, 0], [72, -3, 0]] } ] } },

    { id: 'hundred', name: 'The Hundred', stage: 'lying', group: 'core', level: 1, springs: 'GY', bar: 'up', gear: 'hand', pose: 'lying',
      setup: 'A strap in each hand, knees bent in the air, arms long by your sides.',
      how: 'Curl your head and shoulders up. Pump your arms. Breathe in for five, out for five.',
      form: ['Belly pulls in as you breathe out.', 'Look at your thighs, not the ceiling.', 'Neck sore? Put your head down and keep pumping.'],
      sketch: { view: 'side', secs: 0.8, strap: 'hand', frames: [
        { c: 8, hip: [63, 39.5], sh: [48.6, 36], head: [45, 30.5], arms: [[65, 35, 0]], legs: [[75, 27.5, 1, 0, 0]] },
        { c: 8, hip: [63, 39.5], sh: [48.6, 36], head: [45, 30.5], arms: [[65, 39, 0]], legs: [[75, 27.5, 1, 0, 0]] } ] } },

    { id: 'knee-lifts', name: 'Knee lifts', stage: 'lying', group: 'core', level: 1, springs: 'GY', bar: 'up', gear: 'none', pose: 'lying', own: true,
      setup: 'Hang up the straps. Feet on the bar, knees bent, hands on your hip bones.',
      how: 'Breathe out and float one knee up over your hip. Set it down softly. Switch.',
      form: ['Hips don\'t rock. Feel for it with your hands.', 'Belly pulls in before the leg lifts.', 'The carriage stays still.'],
      sketch: { view: 'side', secs: 4.4, frames: [
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[73, 31, 1, 1, -65], [69, 25.5, 1, 0, 0]] },
        { c: 0, hip: [63, 39.5], sh: [48, 39.5], arms: [[63, 41, 0]], legs: [[69, 25.5, 1, 0, 0], [73, 31, 1, 1, -65]] } ] } },

    /* ---------- Seated arms ---------- */
    { id: 'row', name: 'Seated row', stage: 'seated', group: 'upper', level: 1, springs: 'G', bar: 'up', gear: 'hand', pose: 'facing the pulleys',
      setup: 'Sit tall facing the pulleys, away from the bar. A strap loop in each hand, legs long or crossed.',
      how: 'Breathe out and pull your elbows straight back. Squeeze your shoulder blades. Release slowly.',
      form: ['Sit tall. Don\'t lean back.', 'Elbows brush your sides.', 'Shoulders down.'],
      sketch: { view: 'side', secs: 3.6, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[42.5, 28, 1]], legs: [[36, 40, 0, 0, -90]] },
        { c: 8, hip: [59, 39.5], sh: [59, 24.5], arms: [[54, 31, 1]], legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'chest-expansion', name: 'Chest expansion', stage: 'seated', group: 'upper', level: 1, springs: 'G', bar: 'up', gear: 'hand', pose: 'facing the pulleys',
      setup: 'Still facing the pulleys, arms straight out in front of you.',
      how: 'Press straight arms down and back past your hips. Open your chest, then slowly release.',
      form: ['Ribs stay in.', 'Crown of your head lifts up.', 'Arms stay straight, elbows soft.'],
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[43, 30, 0]], legs: [[36, 40, 0, 0, -90]] },
        { c: 8, hip: [59, 39.5], sh: [59, 24.5], arms: [[63, 40.5, 0]], legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'biceps', name: 'Seated biceps', stage: 'seated', group: 'upper', level: 1, springs: 'G', bar: 'up', gear: 'hand', pose: 'facing the pulleys',
      setup: 'Still facing the pulleys, arms out in front, palms up.',
      how: 'Curl your hands toward your shoulders. Lower twice as slowly.',
      form: ['Only your elbows bend.', 'Upper arms stay still.', 'Wrists straight.'],
      sketch: { view: 'side', secs: 3.4, strap: 'hand', frames: [
        { c: 0, hip: [59, 39.5], sh: [59, 24.5], arms: [[42.8, 28.5, 1]], legs: [[36, 40, 0, 0, -90]] },
        { c: 6, hip: [59, 39.5], sh: [59, 24.5], arms: [[51, 19.5, 1]], legs: [[36, 40, 0, 0, -90]] } ] } },

    { id: 'hug-a-tree', name: 'Hug a tree', stage: 'seated', group: 'upper', level: 1, springs: 'Y', bar: 'up', gear: 'hand', pose: 'facing the bar',
      setup: 'Turn around to face the bar, straps coming from behind you. Arms open wide at shoulder height, palms facing forward.',
      how: 'Breathe out and sweep both arms forward until your fingertips meet, like hugging a big tree. Open slowly.',
      form: ['Elbows stay a little bent and lifted.', 'Keep your hands where you can see them.', 'Sit tall. Don\'t get pulled back.'],
      sketch: { view: 'top', secs: 4.4, strap: 'hand', sit: 'bar', frames: [
        { c: 0, arms: [[53, 20, 0.3], [53, -20, -0.3]], al: 8.7 },
        { c: 5, arms: [[66, 1.8, -1], [66, -1.8, 1]], al: 8.7 } ] } },

    { id: 'platter', name: 'Serving platter', stage: 'seated', group: 'upper', level: 1, springs: 'Y', bar: 'up', gear: 'hand', pose: 'facing the bar',
      setup: 'Still facing the bar. Elbows at your ribs, palms up, like you\'re holding a tray.',
      how: 'Reach the tray forward, then bring it back to your ribs.',
      form: ['Palms stay up.', 'Shoulders down.', 'Sit tall. Don\'t lean into it.'],
      sketch: { view: 'side', secs: 4, strap: 'hand', frames: [
        { c: 0, hip: [52, 39.5], sh: [52, 24.5], arms: [[60, 31.5, -1]], legs: [[74, 40, 0, 0, -90]] },
        { c: 7, hip: [52, 39.5], sh: [52, 24.5], arms: [[68.4, 26, -1]], legs: [[74, 40, 0, 0, -90]] } ] } },

    { id: 'side-rotation', name: 'Side-facing rotation', stage: 'seated', group: 'upper', level: 1, springs: 'Y', bar: 'up', gear: 'hand', pose: 'sideways', sides: true,
      setup: 'Sit sideways. Hold one strap with the hand farthest from the pulleys, elbow bent at your side.',
      how: 'Swing your hand outward like opening a door. Slowly let it back in.',
      form: ['Elbow stays pinned to your ribs.', 'Wrist straight.', 'Chest faces forward. Don\'t twist.'],
      sketch: { view: 'top', secs: 3.8, strap: 'one', sit: 'side', frames: [
        { c: 0, arms: [[50.5, 9.5, 0]] },
        { c: 3, arms: [[66, 8.5, 0]] } ] } },

    { id: 'side-stretch', name: 'Seated side stretch', stage: 'seated', group: 'core', level: 1, springs: 'Y', bar: 'up', gear: 'none', pose: 'sideways', sides: true, own: true,
      setup: 'Hang up the straps. Sit sideways, legs crossed, one hand on the carriage beside you.',
      how: 'Reach your other arm up and over in a long curve. Breathe into your side, then come back up.',
      form: ['Both hips stay heavy.', 'Reach long, not down.', 'The carriage doesn\'t move on this one.'],
      sketch: { view: 'side', secs: 6, frames: [
        { c: 0, hip: [56, 39.5], sh: [56.5, 25], head: [57, 18.5], arms: [[65, 41, 0], [53, 8.5, 0]], legs: [[49, 41, -1, 0, 180], [63, 41, 1, 0, 180]], ll: 6 },
        { c: 0, hip: [56, 39.5], sh: [61.5, 26], head: [65.5, 20.8], arms: [[66, 41, -1], [74, 13.5, 0]], legs: [[49, 41, -1, 0, 180], [63, 41, 1, 0, 180]], ll: 6 } ] } },

    /* ---------- Kneeling and standing ---------- */
    { id: 'knee-stretches', name: 'Knee stretches', stage: 'kneeling', group: 'core', level: 2, springs: 'GG', bar: 'up', gear: 'bar', pose: 'kneeling',
      setup: 'Hold the bar first. Kneel with your feet against the shoulder rests, hands on the bar, back rounded.',
      how: 'Push the carriage back with your legs. Breathe out and pull it in with your abs.',
      form: ['Back stays round the whole time.', 'Shoulders stay still over your hands.', 'Hold the bar the whole time.'],
      easier: 'Knee lifts.',
      sketch: { view: 'side', secs: 2.8, frames: [
        { c: 0, hip: [50.5, 31], sh: [62, 22], head: [67.5, 20], arms: [[75, 28.5, 0, 1]], legs: [[47.5, 40.5, 1, 0, 180]] },
        { c: 8, hip: [58, 29.5], sh: [70, 20.5], head: [75.5, 18.5], arms: [[75, 28.5, 0, 1]], legs: [[47.5, 40.5, 1, 0, 180]] } ] } },

    { id: 'elephant', name: 'Elephant', stage: 'kneeling', group: 'core', level: 2, springs: 'GY', bar: 'up', gear: 'bar', pose: 'standing',
      setup: 'Hold the bar, then step up one foot at a time. Heels down against the shoulder rests, hips high, back round.',
      how: 'Press the carriage back a few inches with your heels. Pull it in with your abs, not your arms.',
      form: ['Heels stay down, toes light.', 'Head hangs between your arms.', 'Small range. Bend your knees if your hamstrings are tight.'],
      easier: 'Hamstring stretch in the straps.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [50, 16.5], sh: [61, 26], head: [66, 31.5], arms: [[75, 28.5, 0, 1]], legs: [[48.5, 39.5, 0, 0, 0]] },
        { c: 7, hip: [55, 17], sh: [66.5, 26.5], head: [71.5, 32], arms: [[75, 28.5, 0, 1]], legs: [[48.5, 39.5, 0, 0, 0]] } ] } },

    { id: 'scooter', name: 'Scooter', stage: 'kneeling', group: 'core', level: 2, springs: 'G', bar: 'up', gear: 'bar', pose: 'standing', sides: true,
      setup: 'One foot on the floor beside the machine, other foot against a shoulder rest. Both hands on the bar.',
      how: 'Push the carriage back until that leg is long. Return slowly.',
      form: ['Standing knee stays soft.', 'Back flat, hips square.', 'Only the back leg moves.'],
      easier: 'Single-leg footwork.',
      sketch: { view: 'side', secs: 3.6, frames: [
        { c: 0, hip: [61, 30.5, 1], sh: [68.5, 17.5, 1], head: [72.5, 12.5, 1], arms: [[75, 28.5, -1, 1]], legs: [[48, 39.5, 1, 0, 40], [60, 52.6, 1, 1, 0]] },
        { c: 9, hip: [61, 30.5, 1], sh: [68.5, 17.5, 1], head: [72.5, 12.5, 1], arms: [[75, 28.5, -1, 1]], legs: [[48, 39.5, 1, 0, 40], [60, 52.6, 1, 1, 0]] } ] } },

    { id: 'plank', name: 'Plank / long stretch', stage: 'kneeling', group: 'core', level: 2, springs: 'GY', bar: 'up', gear: 'bar', pose: 'standing',
      setup: 'Hands on the bar. Step your toes back to the shoulder rests, one at a time. Body in one long line.',
      how: 'Glide the whole plank back a few inches, then pull it in.',
      form: ['Hips level with your shoulders.', 'Belly pulled up.', 'Drop to your knees any time.'],
      easier: 'The Hundred, head down.',
      sketch: { view: 'side', secs: 4, frames: [
        { c: 0, hip: [62.8, 21.5], sh: [73, 11.5], head: [77.5, 7.5], arms: [[75, 28.5, 0, 1]], legs: [[47, 39, 0, 0, 45]] },
        { c: 6, hip: [62.6, 22], sh: [73, 12.5], head: [77.5, 8.5], arms: [[75, 28.5, 0, 1]], legs: [[47, 39, 0, 0, 45]] } ] } },

    { id: 'mermaid', name: 'Mermaid stretch', stage: 'kneeling', group: 'core', level: 2, springs: 'G', bar: 'up', gear: 'bar', pose: 'sideways', sides: true, late: true,
      setup: 'Sit sideways, legs folded to one side. One hand on the bar, other arm reaching up.',
      how: 'Straighten your arm to push the carriage away. Then reach your top arm over in one long curve. Come up first, then slide in.',
      form: ['Both hips stay heavy.', 'Reach long, not down.', 'Chest faces the side. Don\'t roll forward.'],
      easier: 'Seated side stretch.',
      sketch: { view: 'side', secs: 6, frames: [
        { c: 0, hip: [57, 39.5], sh: [57.5, 25], head: [58, 18.5], arms: [[75, 28.5, 0, 1], [54, 8.5, 0]], legs: [[50, 41, -1, 0, 180], [64, 41, 1, 0, 180]], ll: 6 },
        { c: 9, hip: [57, 39.5], sh: [67.5, 29], head: [72.5, 24.5], arms: [[75, 28.5, 0, 1], [80, 17, 0]], legs: [[50, 41, -1, 0, 180], [64, 41, 1, 0, 180]], ll: 6 } ] } },

    /* ---------- Long box ---------- */
    { id: 'pulling-straps', name: 'Pulling straps', stage: 'box', group: 'upper', level: 2, springs: 'G', bar: 'down', gear: 'hand', pose: 'face down on the box', box: true,
      setup: 'Put the long box on. Lie face down, chest at the front edge, facing the pulleys. Hold the ropes, arms reaching down.',
      how: 'Pull straight arms back to your hips and let your chest float up. Lower slowly.',
      form: ['Reach your chest forward, not up.', 'Legs long and glued together.', 'Look at the floor. Neck long.'],
      easier: 'Chest expansion.',
      sketch: { view: 'side', secs: 4.4, strap: 'hand', box: true, frames: [
        { c: 0, hip: [62, 31.5], sh: [47, 31], head: [41, 30.5], arms: [[34, 41, 0]], legs: [[86, 31.5, 0, 0, 0]] },
        { c: 10, hip: [62, 31.5], sh: [47.6, 28], head: [42, 25], arms: [[64, 30, 0]], legs: [[86, 31.5, 0, 0, 0]] } ] } },

    { id: 't-pulls', name: 'T-pulls', stage: 'box', group: 'upper', level: 2, springs: 'Y', bar: 'down', gear: 'hand', pose: 'face down on the box', box: true,
      setup: 'Face down on the long box, arms out to a T, palms down.',
      how: 'Sweep your arms back to your hips and let your chest float. Return slowly.',
      form: ['Arms stay at carriage height.', 'Neck long.', 'Pull your belly button up, away from the box.'],
      easier: 'Seated row.',
      sketch: { view: 'top', secs: 4.4, strap: 'hand', box: true, frames: [
        { c: 0, arms: [[47, 20, 0], [47, -20, 0]], legs: [[85, 2.5, 0], [85, -2.5, 0]] },
        { c: 9, arms: [[64, 6, 0], [64, -6, 0]], legs: [[85, 2.5, 0], [85, -2.5, 0]] } ] } }
  ]
};
