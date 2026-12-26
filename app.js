/*
  app.js: screens, remote control, timer, drawings.
  Move content lives in moves.js.

  Every button press goes through one function, window.remote(key):
    'up' 'down' 'left' 'right' 'select' 'back'
  The TV app calls it directly. In a browser the keyboard calls it.
  It returns true if the page used the key. When Back returns false, the TV app closes.
*/
(function () {
  'use strict';
  var D = window.REFORMER;
  var app = document.getElementById('app');
  var byId = {};
  D.moves.forEach(function (m) { byId[m.id] = m; });

  var COLOR = { Y: 'var(--yellow)', G: 'var(--green)', R: 'var(--red)' };
  var WORD = { Y: 'yellow', G: 'green', R: 'red' };
  var RACK = ['Y', 'G', 'R', 'R', 'G', 'Y'];   // order on the machine, from the photo

  /* ---------- Saved data (stays on this device) ---------- */
  var KEY = 'reformer.v1';
  var store = { last: null, people: {} };
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function person(id) {
    var p = store.people[id] || (store.people[id] = {});
    p.sessions = p.sessions || [];   // [{ day:'2026-12-26', mins:20 }]
    p.springs = p.springs || {};     // your own spring settings, by move id
    p.skip = p.skip || {};           // moves you turned off
    p.seen = p.seen || {};           // when you last did each move, for variety
    p.pick = p.pick || { mins: 10, focus: 'all', level: 1 };
    return p;
  }
  var who = null;   // current profile from moves.js
  var me = null;    // their saved data

  function springsFor(m) { return me.springs[m.id] || m.springs; }
  function springText(s) {
    var n = {};
    s.split('').forEach(function (k) { n[k] = (n[k] || 0) + 1; });
    return Object.keys(n).map(function (k) { return n[k] + ' ' + WORD[k]; }).join(' + ');
  }

  /* ---------- Weeks and streaks (weeks start Monday) ---------- */
  function dayKey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function monday(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); }
  function weekStats(p) {
    var count = {};
    p.sessions.forEach(function (s) {
      var a = s.day.split('-');
      var k = dayKey(monday(new Date(+a[0], a[1] - 1, +a[2])));
      count[k] = (count[k] || 0) + 1;
    });
    var w = monday(new Date()), now = count[dayKey(w)] || 0, run = now >= D.weeklyGoal ? 1 : 0;
    for (;;) {
      w = new Date(w.getFullYear(), w.getMonth(), w.getDate() - 7);
      if ((count[dayKey(w)] || 0) >= D.weeklyGoal) run++; else break;
    }
    return { now: now, run: run };
  }

  /* ---------- Build a workout ---------- */
  var FIRST = 45, CHANGE = 40, GAP = 12;   // seconds allowed for setup, spring change, between moves
  function build(pick) {
    var pool = D.moves.filter(function (m) {
      return !me.skip[m.id] && m.level <= pick.level &&
        (pick.focus === 'all' || (pick.focus === 'legs') === (m.group === 'legs'));
    });
    // Footwork is the warm-up for every workout unless you turned it off.
    var warm = byId.footwork;
    if (warm && !me.skip.footwork && pool.indexOf(warm) < 0) pool.push(warm);
    if (!pool.length) return null;

    var want = { 10: 9, 20: 17, 30: 25 }[pick.mins];
    var maxBlocks = { 10: 3, 20: 5, 30: 6 }[pick.mins];

    // Take the move you did longest ago from each group in turn.
    var groups = {};
    pool.forEach(function (m) { (groups[m.group] = groups[m.group] || []).push(m); });
    Object.keys(groups).forEach(function (g) {
      groups[g] = groups[g].map(function (m) { return { m: m, k: (me.seen[m.id] || 0) + Math.random() }; })
        .sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.m; });
    });
    var chosen = [], blocks = {};
    function take(m) {
      var s = setupKey(m);
      if (chosen.indexOf(m) >= 0) return false;
      if (!blocks[s] && Object.keys(blocks).length >= maxBlocks) return false;
      blocks[s] = true; chosen.push(m); return true;
    }
    if (warm && pool.indexOf(warm) >= 0) take(warm);
    var left = true;
    while (chosen.length < want && left) {
      left = false;
      Object.keys(groups).forEach(function (g) {
        while (groups[g].length && chosen.length < want) {
          left = true;
          if (take(groups[g].shift())) break;
        }
      });
    }

    // Same springs together, stretches last within their springs.
    var order = D.moves.map(function (m) { return m.id; });
    chosen.sort(function (a, b) {
      return D.springOrder.indexOf(springsFor(a)) - D.springOrder.indexOf(springsFor(b)) ||
        (a.box ? 1 : 0) - (b.box ? 1 : 0) || (a.late ? 1 : 0) - (b.late ? 1 : 0) ||
        order.indexOf(a.id) - order.indexOf(b.id);
    });

    // Too few moves for the time? Do a second round, block by block.
    var list = [], extra = Math.min(want - chosen.length, chosen.length), i = 0;
    while (i < chosen.length) {
      var j = i;
      while (j < chosen.length && setupKey(chosen[j]) === setupKey(chosen[i])) j++;
      var part = chosen.slice(i, j), again = part.slice(0, Math.max(0, extra));
      extra -= again.length;
      list = list.concat(part, again);
      i = j;
    }
    var changes = 0;
    for (i = 1; i < list.length; i++) if (setupKey(list[i]) !== setupKey(list[i - 1])) changes++;
    var gaps = FIRST + changes * CHANGE + (list.length - 1 - changes) * GAP;
    var work = Math.round((pick.mins * 60 - gaps) / list.length);
    work = Math.max(35, Math.min(60, work));
    return { list: list, work: work, mins: Math.max(1, Math.round((gaps + work * list.length) / 60)) };
  }
  function setupKey(m) { return springsFor(m) + '|' + m.bar + '|' + (m.box ? 'box' : ''); }

  /* ---------- Sound ---------- */
  var ac = null;
  function beep(freq, len, delay) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (delay || 0);
      o.frequency.value = freq; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.start(t); o.stop(t + len + 0.05);
    } catch (e) {}
  }

  /* ---------- Screens: rows of items you move around with the remote ---------- */
  var screen = null;   // { rows:[[{pick,...}]], r, i, onBack, onMove }
  function el(html) { app.innerHTML = html; }
  function item(r, i, html, cls) {
    return '<div class="item ' + (cls || '') + '" data-r="' + r + '" data-i="' + i + '">' + html + '</div>';
  }
  function paint() {
    app.querySelectorAll('.item').forEach(function (n) {
      n.classList.toggle('focus', +n.dataset.r === screen.r && +n.dataset.i === screen.i);
    });
    if (screen.onMove) screen.onMove();
  }
  function show(s) { stopPlayer(); screen = s; if (s.i === undefined) s.i = 0; s.r = s.r || 0; s.draw(); paint(); }
  app.addEventListener('click', function (e) {
    var n = e.target.closest('.item');
    if (n && screen) { screen.r = +n.dataset.r; screen.i = +n.dataset.i; paint(); window.remote('select'); }
    else if (P && !P.menu) window.remote('select');
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dots(n) {
    var h = '<span class="dots">';
    for (var i = 0; i < Math.max(D.weeklyGoal, Math.min(n, 7)); i++) h += '<span class="dot' + (i < n ? ' full' : '') + '"></span>';
    return h + '</span>';
  }

  function whoScreen() {
    who = me = null;
    var start = Math.max(0, D.profiles.findIndex(function (p) { return p.id === store.last; }));
    show({
      i: start,
      rows: [D.profiles.map(function (p) { return { pick: function () { choose(p); homeScreen(); } }; })],
      draw: function () {
        el('<div class="col"><div class="grow"></div><h1>Who\'s on the reformer?</h1><div class="row who" style="margin-top:calc(var(--u)*4)">' +
          D.profiles.map(function (p, i) {
            var s = weekStats(person(p.id));
            return item(0, i, '<b>' + esc(p.name) + '</b>' + s.now + ' of ' + D.weeklyGoal + ' this week');
          }).join('') + '</div><div class="grow"></div></div>');
      },
      onBack: function () { return false; }
    });
  }
  function choose(p) { who = p; me = person(p.id); store.last = p.id; save(); }

  function homeScreen() {
    var opts = [
      { label: 'Time', key: 'mins', vals: [[10, '10 min'], [20, '20 min'], [30, '30 min']] },
      { label: 'Focus', key: 'focus', vals: [['all', 'Full body'], ['legs', 'Legs'], ['upper', 'Upper + core']] },
      { label: 'Level', key: 'level', vals: [[1, 'Easy'], [2, 'All moves']] }
    ];
    function sel(o) { return Math.max(0, o.vals.findIndex(function (v) { return v[0] === me.pick[o.key]; })); }
    var s = {
      r: 0, i: 0,
      rows: [[{ pick: startWorkout }, { pick: libraryScreen }]].concat(opts.map(function (o) {
        return o.vals.map(function (v) { return { enter: function () { me.pick[o.key] = v[0]; save(); mark(); } }; });
      })),
      enterRow: function (r) { return r === 0 ? 0 : sel(opts[r - 1]); },
      draw: function () {
        var w = weekStats(me);
        el('<div class="col"><div class="row" style="justify-content:space-between"><h1>' + esc(who.name) + '</h1>' +
          '<div style="text-align:right">' + dots(w.now) + '<div class="soft">' + w.now + ' of ' + D.weeklyGoal + ' this week' +
          (w.run ? ', ' + w.run + (w.run === 1 ? ' week' : ' weeks') + ' in a row' : '') + '</div></div></div>' +
          '<div class="grow"></div><div class="row" style="margin-bottom:calc(var(--u)*4)">' +
          item(0, 0, 'Start', 'start') + item(0, 1, 'See all moves') + '</div>' +
          opts.map(function (o, k) {
            return '<div class="field"><span class="soft">' + o.label + '</span><div class="row">' +
              o.vals.map(function (v, i) { return item(k + 1, i, v[1]); }).join('') + '</div></div>';
          }).join('') + '<div class="grow"></div><div class="keys">Arrows move. Select chooses. Back switches person.</div></div>');
        mark();
      },
      onBack: function () { whoScreen(); return true; }
    };
    function mark() {
      opts.forEach(function (o, k) {
        app.querySelectorAll('[data-r="' + (k + 1) + '"]').forEach(function (n) { n.classList.toggle('on', +n.dataset.i === sel(o)); });
      });
    }
    show(s);
  }

  function startWorkout() {
    var w = build(me.pick);
    if (!w) { libraryScreen(); return; }
    show({
      rows: [[{ pick: function () { play(w); } }]],
      draw: function () {
        el('<div class="col"><div class="soft">' + w.list.length + ' moves, about ' + w.mins + ' minutes</div><h1>Before you get on</h1><div class="grow"></div>' +
          '<div class="cue" style="display:grid;gap:calc(var(--u)*2.2)">' +
          '<div>1. The carriage stopper is pushed all the way in.</div>' +
          '<div>2. At least one spring is hooked on. Never sit on it with none.</div>' +
          '<div>3. The footbar is locked in place.</div>' +
          '<div>4. The headrest is flat. You\'ll be lifting your hips.</div></div>' +
          '<div class="grow"></div><p class="soft" style="margin-bottom:calc(var(--u)*2)">Spring settings are starting points. Stop if anything hurts.</p><div class="row">' +
          item(0, 0, 'All set', 'start') + '</div></div>');
      },
      onBack: function () { homeScreen(); return true; }
    });
  }

  function libraryScreen(at) {
    var cols = 3, rows = [], cells = D.moves;
    for (var k = 0; k < cells.length; k += cols) rows.push(cells.slice(k, k + cols).map(function (m) {
      return { pick: function () { moveScreen(m); } };
    }));
    var idx = at ? cells.indexOf(at) : 0;
    show({
      rows: rows, r: Math.floor(idx / cols), i: idx % cols,
      draw: function () {
        el('<div class="col"><h1 style="margin-bottom:calc(var(--u)*2)">All moves</h1><div class="lib grow"><div class="grid">' +
          cells.map(function (m, n) {
            var s = springsFor(m);
            return item(Math.floor(n / cols), n % cols, '<b>' + m.name + '</b><small>' + pips(s) + ' ' + springText(s) + '</small>', me.skip[m.id] ? 'off' : '');
          }).join('') + '</div></div><div class="keys" style="padding-top:calc(var(--u)*1)">Crossed out means it never shows up in your workouts.</div></div>');
      },
      onMove: function () {
        var g = app.querySelector('.grid'), f = app.querySelector('.item.focus'), h = app.querySelector('.lib').clientHeight;
        var y = f ? f.offsetTop - g.offsetTop : 0;
        var max = Math.max(0, g.scrollHeight - h);
        g.style.transform = 'translateY(' + -Math.max(0, Math.min(max, y - h / 2 + (f ? f.offsetHeight / 2 : 0))) + 'px)';
      },
      onBack: function () { homeScreen(); return true; }
    });
  }
  function pips(s) { return '<span class="pips">' + s.split('').map(function (k) { return '<i style="background:' + COLOR[k] + '"></i>'; }).join('') + '</span>'; }

  function moveScreen(m, focus) {
    show({
      i: focus || 0,
      rows: [[
        { pick: function () { toggleSkip(m); moveScreen(m, 0); } },
        { pick: function () { step(m, -1); moveScreen(m, 1); } },
        { pick: function () { step(m, 1); moveScreen(m, 2); } }
      ]],
      draw: function () {
        el('<div class="col"><div class="play" style="height:auto"><div class="demo"></div><div class="col" style="gap:calc(var(--u)*1.1)"><h1>' + m.name + '</h1>' +
          '<div>' + rack(springsFor(m)) + '</div>' + springLine(m) + '<div>' + m.setup + '</div><div class="cue" style="font-size:calc(var(--u)*2.2)">' + m.cue + '</div>' +
          (m.careful ? '<div class="careful">' + m.careful + '</div>' : '') + '</div></div><div class="grow"></div><div class="row">' +
          item(0, 0, me.skip[m.id] ? 'Put back in my workouts' : 'Skip this move') + item(0, 1, 'Lighter springs') + item(0, 2, 'Heavier springs') + '</div></div>');
        demo(app.querySelector('.demo'), m);
      },
      onBack: function () { libraryScreen(m); return true; }
    });
  }
  function toggleSkip(m) { if (me.skip[m.id]) delete me.skip[m.id]; else me.skip[m.id] = 1; save(); }
  function step(m, by) {
    var a = D.springSteps, n = Math.max(0, Math.min(a.length - 1, a.indexOf(springsFor(m)) + by));
    if (a[n] === m.springs) delete me.springs[m.id]; else me.springs[m.id] = a[n];
    save();
  }
  function springLine(m) {
    var s = springsFor(m);
    return '<div class="spname">' + springText(s) + (s !== m.springs ? '<span class="soft" style="font-weight:500"> (chart says ' + springText(m.springs) + ')</span>' : '') + '</div>';
  }
  function rack(s) {
    var need = {};
    s.split('').forEach(function (k) { need[k] = (need[k] || 0) + 1; });
    return '<div class="springs">' + RACK.map(function (k) {
      var on = need[k] > 0; if (on) need[k]--;
      return '<div class="sp' + (on ? ' hook' : '') + '" style="--k:' + COLOR[k] + '"><s></s><em></em></div>';
    }).join('') + '</div>';
  }

  /* ---------- Player ---------- */
  var P = null;   // { w, n, phase:'setup'|'ready'|'work', left, total, paused, menu, done, worked }
  function stopPlayer() { P = null; stopDemo(); }
  function play(w) {
    stopPlayer();
    screen = null;
    P = { w: w, n: -1, done: 0, worked: 0, paused: false, menu: false, at: performance.now() };
    beep(660, 0.1);   // wakes the sound up while we have a button press
    go(0);
  }
  function cur() { return P.w.list[P.n]; }
  function go(n) {
    if (n >= P.w.list.length) { finish(); return; }
    n = Math.max(0, n);
    P.n = n; P.paused = false; P.menu = false; P.switched = false; P.tick = null; P.hurry = false;
    var key = setupKey(cur());
    if (P.hooked !== key) { P.phase = 'setup'; drawSetup(); beep(440, 0.25); }
    else ready();
  }
  function ready() { P.hooked = setupKey(cur()); P.phase = 'ready'; P.left = P.total = P.n === 0 ? 15 : GAP; P.tick = null; drawMove(); }
  function work() { P.phase = 'work'; P.left = P.total = P.w.work; P.tick = null; P.switched = false; drawMove(); beep(880, 0.35); }

  function drawSetup() {
    var m = cur(), s = springsFor(m), was = (P.hooked || '').split('|'), extra = [];
    if (m.box) extra.push('Put the long box on.'); else if (was[2]) extra.push('Take the box off.');
    if (P.hooked && was[1] !== m.bar) extra.push('Footbar ' + m.bar + '.');
    el('<div class="col"><div class="soft">Up next: ' + m.name + '</div><h1>' + (P.hooked && was[0] === s ? 'Change your setup' : 'Hook up ' + springText(s)) + '</h1>' +
      '<div class="grow"></div><div class="play" style="height:auto;align-items:center"><div class="big">' + rack(s) + '</div><div class="cue">' +
      (extra.length ? '<p style="margin-bottom:calc(var(--u)*2)">' + extra.join(' ') + '</p>' : '') + m.setup + '</div></div><div class="grow"></div>' +
      '<div class="row"><div class="item focus start">Ready</div><span class="keys">No rush. The timer waits for you.</span></div></div>');
  }
  function drawMove() {
    var m = cur(), next = P.w.list[P.n + 1];
    el('<div class="play"><div class="col"><div class="demo"></div><div class="cue" style="margin-top:calc(var(--u)*1.8)" id="cue"></div>' +
      (m.careful ? '<div class="careful" style="margin-top:calc(var(--u)*.8)">' + m.careful + '</div>' : '') + '<div class="grow"></div>' +
      '<div class="keys">Select: pause and options. Left and right: change move. Up and down: 15 seconds.</div></div>' +
      '<div class="col"><div class="soft">' + (P.n + 1) + ' of ' + P.w.list.length + '</div><h1>' + m.name + '</h1><div class="grow"></div>' +
      '<div class="spname" id="phase"></div><div class="clock" id="clock"></div><div class="bar" style="margin:calc(var(--u)*1.4) 0 calc(var(--u)*2.4)"><i id="fill"></i></div>' +
      rack(springsFor(m)) + '<div style="margin-top:calc(var(--u)*.8)">' + springLine(m) + '</div><div class="grow"></div><div class="soft">Next: ' +
      (next ? next.name + (setupKey(next) !== setupKey(m) ? ' (spring or setup change)' : '') : 'done') + '</div></div></div>');
    demo(app.querySelector('.demo'), m);
    drawClock();
  }
  function drawClock() {
    var c = document.getElementById('clock'); if (!c) return;
    var m = cur(), s = Math.max(0, Math.ceil(P.left));
    var t = s >= 60 ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) : String(s);
    if (c.textContent !== t) c.textContent = t;
    document.getElementById('fill').style.transform = 'scaleX(' + Math.max(0, Math.min(1, P.left / P.total)) + ')';
    var ph = P.phase === 'ready' ? 'Get ready' : m.sides ? (P.switched ? 'Second side' : 'First side') : 'Go';
    var pe = document.getElementById('phase'); if (pe.textContent !== ph) pe.textContent = ph;
    var q = P.phase === 'ready' ? m.setup : m.cue, ce = document.getElementById('cue');
    if (ce.textContent !== q) ce.textContent = q;
  }
  function tick() {
    var now = performance.now(), dt = P ? Math.min(1, (now - P.at) / 1000) : 0;
    if (P) P.at = now;
    if (!P || P.paused || P.phase === 'setup') return;
    P.left -= dt;
    if (P.phase === 'work') P.worked += dt;
    var m = cur(), s = Math.ceil(P.left);
    if (P.phase === 'work' && m.sides && !P.switched && P.left <= P.total / 2) { P.switched = true; beep(600, 0.18); beep(600, 0.18, 0.28); }
    if (s <= 3 && s >= 1 && s !== P.tick) { P.tick = s; beep(520, 0.1); }
    if (P.left <= 0) {
      if (P.phase === 'ready') work();
      else {
        beep(700, 0.2); beep(500, 0.35, 0.22);
        P.done++; me.seen[m.id] = Date.now(); save();
        go(P.n + 1);
      }
      return;
    }
    drawClock();
  }
  setInterval(tick, 100);

  function openMenu(kind) {
    P.paused = true; P.menu = true;
    var m = cur();
    var opts = kind === 'quit'
      ? [['Keep going', closeMenu], ['End workout', finish]]
      : [['Resume', closeMenu], ['Lighter springs', function () { step(m, -1); go(P.n); }], ['Heavier springs', function () { step(m, 1); go(P.n); }],
         ['Never show this move', function () {
           me.skip[m.id] = 1; save();
           P.w.list = P.w.list.filter(function (x, k) { return k < P.n || x !== m; });
           go(P.n);
         }], ['End workout', finish]];
    var o = document.createElement('div');
    o.className = 'overlay';
    o.innerHTML = '<h1>' + (kind === 'quit' ? 'End the workout?' : 'Paused') + '</h1><div class="soft">' + m.name + ', ' + springText(springsFor(m)) + '</div><div class="row">' +
      opts.map(function (x, i) { return item(0, i, x[0]); }).join('') + '</div>' + (kind === 'quit' ? '' : '<div class="keys">Spring changes are saved for you on this move.</div>');
    app.appendChild(o);
    screen = { rows: [opts.map(function (x) { return { pick: x[1] }; })], r: 0, i: 0 };
    paint();
  }
  function closeMenu() {
    var o = app.querySelector('.overlay'); if (o) o.remove();
    P.menu = false; P.paused = false; P.at = performance.now(); screen = null;
  }
  function finish() {
    var done = P.done, mins = Math.round(P.worked / 60), counts = done >= P.w.list.length / 2;
    if (counts) me.sessions.push({ day: dayKey(new Date()), mins: mins });
    save();
    var w = weekStats(me);
    if (counts) { beep(523, 0.2); beep(659, 0.2, 0.2); beep(784, 0.5, 0.4); }
    var left = D.weeklyGoal - w.now;
    show({
      rows: [[{ pick: homeScreen }]],
      draw: function () {
        el('<div class="col"><div class="grow"></div><h1>' + (counts ? 'Nice work, ' + esc(who.name) : 'Stopped early') + '</h1><div class="cue" style="margin:calc(var(--u)*2) 0">' +
          done + (done === 1 ? ' move' : ' moves') + ' done.' + (counts ? '' : ' Finish at least half and it counts toward your week.') + '</div>' + dots(w.now) +
          '<div class="soft" style="margin-top:calc(var(--u)*1.4)">' + (left > 0 ? left + ' more this week to hit your goal.' : 'Weekly goal hit' + (w.run > 1 ? ', ' + w.run + ' weeks in a row.' : '.')) +
          '</div><div class="grow"></div><p class="soft" style="margin-bottom:calc(var(--u)*2)">Leave at least one spring hooked on when you walk away.</p><div class="row">' + item(0, 0, 'Done', 'start') + '</div></div>');
      },
      onBack: function () { homeScreen(); return true; }
    });
  }

  /* ---------- Remote ---------- */
  window.remote = function (k) {
    if (P && !P.menu) {
      if (k === 'back') openMenu('quit');
      else if (P.phase === 'setup') {
        if (k === 'select') ready();
        else if (k === 'left' && P.n > 0) go(P.n - 1);
        else if (k === 'right') go(P.n + 1);
      }
      else if (k === 'select') openMenu('pause');
      else if (k === 'right') go(P.n + 1);
      else if (k === 'left') go(P.phase === 'work' && P.total - P.left > 4 ? P.n : P.n - 1);
      else if (k === 'up') { P.left += 15; P.total = Math.max(P.total, P.left); P.tick = null; drawClock(); }
      else if (k === 'down') { P.left = Math.max(1, P.left - 15); drawClock(); }
      return true;
    }
    if (!screen) return true;
    var s = screen, row = s.rows[s.r];
    if (k === 'back') {
      if (P && P.menu) { closeMenu(); return true; }
      return s.onBack ? s.onBack() : false;
    }
    if (k === 'select') { var it = row[s.i]; if (it.pick) it.pick(); else if (it.enter) it.enter(); return true; }
    if (k === 'left' && s.i > 0) s.i--;
    else if (k === 'right' && s.i < row.length - 1) s.i++;
    else if ((k === 'up' && s.r > 0) || (k === 'down' && s.r < s.rows.length - 1)) {
      s.r += k === 'up' ? -1 : 1;
      s.i = s.enterRow ? s.enterRow(s.r) : Math.min(s.i, s.rows[s.r].length - 1);
    } else return true;
    var now = s.rows[s.r][s.i];
    if (now.enter) now.enter();
    paint();
    return true;
  };
  var KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'select', ' ': 'select', Escape: 'back', Backspace: 'back' };
  document.addEventListener('keydown', function (e) {
    var k = KEYS[e.key]; if (!k) return;
    e.preventDefault();
    if (e.repeat && (k === 'select' || k === 'back')) return;
    window.remote(k);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && P && !P.menu && P.phase !== 'setup') openMenu('pause');
  });

  /* ---------- Demo: YouTube clip if the move has one, otherwise the drawing ---------- */
  var anim = 0, yt = null;
  function stopDemo() { cancelAnimationFrame(anim); if (yt) { try { yt.destroy(); } catch (e) {} yt = null; } }
  function demo(box, m) {
    stopDemo();
    if (!m.video) { sketch(box, m.sketch); return; }
    var slot = document.createElement('div');
    box.appendChild(slot);
    ytReady(function () {
      if (!slot.isConnected) return;
      var v = m.video;
      yt = new YT.Player(slot, {
        videoId: v.id,
        playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, disablekb: 1, start: v.start || 0, end: v.end },
        events: {
          onReady: function (e) { e.target.mute(); e.target.playVideo(); },
          onStateChange: function (e) { if (e.data === 0) { e.target.seekTo(v.start || 0, true); e.target.playVideo(); } },
          onError: fallback
        }
      });
    }, fallback);
    function fallback() { if (!box.isConnected) return; stopDemo(); box.innerHTML = ''; sketch(box, m.sketch); }
  }
  var ytWait = null;
  function ytReady(ok, bad) {
    if (window.YT && YT.Player) { ok(); return; }
    if (!ytWait) {
      ytWait = [];
      window.onYouTubeIframeAPIReady = function () { var q = ytWait; ytWait = null; q.forEach(function (f) { f[0](); }); };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = function () { var q = ytWait || []; ytWait = null; q.forEach(function (f) { f[1](); }); };
      document.head.appendChild(s);
    }
    ytWait.push([ok, bad]);
  }

  /* ---------- Drawings ----------
     Two or more frames, blended back and forth (or around, with cycle:true).
     x runs from the pulleys (0) to the footbar (90). y runs down. c = how far the
     carriage has moved toward the pulleys. Points ride on the carriage unless marked fixed.
       hip, sh, head : [x, y, fixed]
       arms          : [x, y, bend, fixed]            hand position
       legs          : [x, y, bend, fixed, toeAngle]  ankle position
     bend is 1 or -1 for which way the elbow or knee points, 0 for straight.
     view 'side', 'top' (y is offset from the middle), or 'front'.
     ll / al = shortened leg / arm bone length when seen at an angle. */
  var LEG = 12, ARM = 8.4;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(a, b, t) {
    if (typeof a === 'number') return lerp(a, b === undefined ? a : b, t);
    if (Array.isArray(a)) return a.map(function (v, i) { return mix(v, b[i], t); });
    if (a && typeof a === 'object') { var o = {}; for (var k in a) o[k] = b[k] === undefined ? a[k] : mix(a[k], b[k], t); return o; }
    return a;
  }
  function joint(a, b, len, bend) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy) || 0.01;
    var h = Math.sqrt(Math.max(0, len * len - d * d / 4)) * bend;
    return [a[0] + dx / 2 + dy / d * h, a[1] + dy / 2 - dx / d * h];
  }
  function f(n) { return n.toFixed(2); }
  function line(pts, w, col, more) {
    return '<polyline points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (more || '') + '/>';
  }
  function rect(x, y, w, h, col, r) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (r || 0) + '" fill="' + col + '"/>'; }
  var WOOD = '#c99a5b', PAD = '#2b2f33', NEAR = '#1f5f74', FAR = '#7fa3ab', SKIN = '#b9734a', STEEL = '#8b9095', ROPE = '#6b5f52';

  function drawFrame(sk, q) {
    var c = q.c || 0, s = '';
    function P2(p) { return [p[0] - (p[2] ? 0 : c), p[1]]; }
    function L2(p) { return [p[0] - (p[3] > 0.5 ? 0 : c), p[1]]; }
    if (sk.view === 'side') {
      // machine
      s += rect(5, 46, 80, 3, WOOD, 1) + rect(9, 49, 3, 5, WOOD) + rect(78, 49, 3, 5, WOOD) + line([[2, 54.4], [88, 54.4]], 0.5, '#cfc4b0');
      s += line([[9, 46], [9, 28]], 1.4, STEEL);
      s += sk.box && sk.view === 'side' ? line([[80, 46], [87, 46]], 1.8, PAD) : line([[81, 46], [75, 30]], 1.4, PAD) + '<circle cx="75" cy="30" r="1.8" fill="' + PAD + '"/>';
      for (var x = 68 - c; x < 72; x += 1.1) s += line([[x, 44], [x + 0.5, 46]], 0.35, STEEL);
      s += rect(36 - c, 42, 32, 3, PAD, 1);
      if (sk.box) s += rect(44 - c, 33.5, 22, 8.5, '#454b50', 1);
      var hip = P2(q.hip), sh = P2(q.sh);
      var head = q.head ? P2(q.head) : [sh[0] + (sh[0] - hip[0]) * 0.4, sh[1] + (sh[1] - hip[1]) * 0.42];
      var limb = function (i, col) {
        var o = '', l = q.legs[i], e = L2(l), k = l[2] ? joint(hip, e, q.ll || LEG, l[2]) : [(hip[0] + e[0]) / 2, (hip[1] + e[1]) / 2];
        var a = (l[4] || 0) * Math.PI / 180;
        o += line([hip, k, e], 3.4, col) + line([e, [e[0] + Math.cos(a) * 3.2, e[1] + Math.sin(a) * 3.2]], 2.2, SKIN);
        return o;
      };
      var arm = function (i, col) {
        var a = q.arms[i], e = L2(a), k = a[2] ? joint(sh, e, ARM, a[2]) : [(sh[0] + e[0]) / 2, (sh[1] + e[1]) / 2];
        return line([sh, k, e], 2.4, col) + '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="1.5" fill="' + SKIN + '"/>';
      };
      if (sk.strap) (sk.strap === 'hand' ? [L2(q.arms[0])] : q.legs.map(L2)).forEach(function (e) { s += line([[9, 28], e], 0.5, ROPE); });
      if (q.legs[1]) s += limb(1, FAR);
      if (q.arms[1]) s += arm(1, FAR === SKIN ? FAR : '#c98d68');
      s += line([sh, head], 2.6, SKIN) + line([hip, sh], 5.4, NEAR) + limb(0, NEAR) + '<circle cx="' + f(head[0]) + '" cy="' + f(head[1]) + '" r="3.3" fill="' + SKIN + '"/>';
      s += rect(42.6 - c, 38, 2.4, 4.4, '#454b50', 0.8) + arm(0, SKIN);
    } else if (sk.view === 'top') {
      var M = 25, y = function (v) { return M + v; };
      s += rect(5, 8, 80, 2.6, WOOD, 1) + rect(5, 39.4, 80, 2.6, WOOD, 1) + rect(5, 8, 2.6, 34, WOOD, 1) + rect(82.4, 8, 2.6, 34, WOOD, 1);
      if (!sk.box) s += rect(74.4, 9, 2.4, 32, PAD, 1.2);
      s += rect(36 - c, 12, 32, 26, PAD, 1.5);
      if (sk.box) s += rect(44 - c, 14, 22, 22, '#454b50', 1.5);
      else s += rect(43 - c, 14.5, 2.4, 6, '#5a6167', 0.8) + rect(43 - c, 29.5, 2.4, 6, '#5a6167', 0.8);
      var pts = function (a) { return [a[0] - (a[3] > 0.5 ? 0 : c), y(a[1])]; };
      var sg = [1, -1];
      if (sk.strap) (sk.strap === 'hand' ? q.arms : q.legs).forEach(function (a, i) { s += line([[7, y(sg[i] * 15.5)], pts(a)], 0.5, ROPE); });
      q.legs.forEach(function (l, i) {
        var r = [62 - c, y(sg[i] * 2.4)], e = pts(l), k = l[2] ? joint(r, e, q.ll || LEG, -l[2]) : [(r[0] + e[0]) / 2, (r[1] + e[1]) / 2];
        s += line([r, k, e], 3.6, NEAR) + '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="1.9" fill="' + SKIN + '"/>';
      });
      s += '<path d="M' + f(48 - c) + ',' + y(-4) + ' L' + f(62 - c) + ',' + y(-2.6) + ' L' + f(62 - c) + ',' + y(2.6) + ' L' + f(48 - c) + ',' + y(4) + ' Z" fill="' + NEAR + '" stroke="' + NEAR + '" stroke-width="3" stroke-linejoin="round"/>';
      q.arms.forEach(function (a, i) { var e = pts(a); s += line([[48.4 - c, y(sg[i] * 4.6)], e], 2.5, SKIN); });
      s += '<circle cx="' + f(41.5 - c) + '" cy="' + M + '" r="3.5" fill="' + SKIN + '"/>';
    } else {
      s += rect(22, 46, 4, 8, WOOD) + rect(64, 46, 4, 8, WOOD) + rect(20, 45, 50, 3, WOOD, 1) + rect(26, 41.5, 38, 3.5, PAD, 1) + line([[8, 54.4], [82, 54.4]], 0.5, '#cfc4b0');
      if (sk.strap) s += line([[6, 28], q.arms[0]], 0.5, ROPE);
      s += line([[43, 39], [33, 38.5], [47, 41]], 3.4, FAR) + line([[47, 39], [57, 38.5], [43, 41]], 3.4, NEAR);
      s += '<path d="M40.5,25.5 L49.5,25.5 L48,38.5 L42,38.5 Z" fill="' + NEAR + '" stroke="' + NEAR + '" stroke-width="3" stroke-linejoin="round"/>';
      s += line([[45, 24], [45, 18]], 2.6, SKIN) + '<circle cx="45" cy="16.5" r="3.6" fill="' + SKIN + '"/>';
      q.arms.forEach(function (a, i) {
        var r = [i ? 40.2 : 49.8, 25.8], k;
        if (sk.strap && i === 0) k = [51.6, 33.6];                    // elbow pinned to the ribs
        else k = joint(r, a, q.al || ARM, a[2]);
        s += line([r, k, a], 2.5, SKIN) + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="1.6" fill="' + SKIN + '"/>';
      });
    }
    return s;
  }
  function sketchAt(sk, sec) {
    var n = sk.frames.length, t = (sec / sk.secs) % 1;
    if (sk.cycle) { var p = t * n, i = Math.floor(p), u = p - i; return mix(sk.frames[i], sk.frames[(i + 1) % n], u); }
    return mix(sk.frames[0], sk.frames[1], (1 - Math.cos(t * 2 * Math.PI)) / 2);
  }
  function sketch(box, sk) {
    box.innerHTML = '<svg viewBox="0 1 90 56" preserveAspectRatio="xMidYMid meet"></svg>';
    var g = box.firstChild, t0 = performance.now(), last = 0;
    (function loop(now) {
      if (!g.isConnected) return;
      if (!(P && P.paused) && now - last > 30) { last = now; g.innerHTML = drawFrame(sk, sketchAt(sk, Math.max(0, now - t0) / 1000)); }
      anim = requestAnimationFrame(loop);
    })(t0 + 31);
  }

  // Used by the tests only.
  window.REFORMER_TEST = { build: build, choose: choose, drawFrame: drawFrame, sketchAt: sketchAt, state: function () { return P; }, store: store, weekStats: weekStats, person: person };
  whoScreen();
})();
