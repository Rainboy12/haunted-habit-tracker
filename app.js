/* Haunted Habit Tracker — static app, localStorage only, no backend.
   Built spec-first with Kiro (see .kiro/specs/haunted-habit-tracker/). */

(function () {
  'use strict';

  var STORAGE_KEY = 'hht-state-v1';
  var DAY_MS = 24 * 60 * 60 * 1000;

  var COSTUMES = [
    { id: 'pumpkin', emoji: '🎃', name: 'Pumpkin' },
    { id: 'ghost', emoji: '👻', name: 'Ghost' },
    { id: 'vampire', emoji: '🧛', name: 'Vampire' },
    { id: 'witch', emoji: '🧙', name: 'Witch' },
    { id: 'zombie', emoji: '🧟', name: 'Zombie' },
    { id: 'skeleton', emoji: '💀', name: 'Skeleton' }
  ];

  // Level thresholds: [minStreak, levelName]
  var LEVELS = [
    [0, 'Sprout'],
    [3, 'Spooky'],
    [7, 'Haunted'],
    [14, 'Cursed'],
    [30, 'Legendary']
  ];

  var TRICKS = [
    'missed a day — the spirits reset this streak to zero!',
    'skipped a day — a trickster ghost stole the streak!',
    'vanished for a day — the costume crumbled back to rags!',
    'broke the chain — the pumpkin patch claims another streak!'
  ];

  function $(id) { return document.getElementById(id); }

  function todayStr(offsetDays) {
    var d = new Date();
    if (offsetDays) d = new Date(d.getTime() + offsetDays * DAY_MS);
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { habits: [], totalTreats: 0, totalTricks: 0 };
      var s = JSON.parse(raw);
      if (!s || !Array.isArray(s.habits)) return { habits: [], totalTreats: 0, totalTricks: 0 };
      return s;
    } catch (e) {
      return { habits: [], totalTreats: 0, totalTricks: 0 };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  var state = loadState();
  var selectedCostume = 'pumpkin';
  var currentCardHabitId = null;

  /* ---------- streak logic ---------- */

  // Current streak: consecutive checked days ending today or yesterday.
  function currentStreak(habit) {
    var streak = 0;
    var cursor = todayStr(0);
    if (!habit.checkins[cursor]) cursor = todayStr(-1); // streak alive if checked yesterday
    while (habit.checkins[cursor]) {
      streak++;
      cursor = shiftDate(cursor, -1);
    }
    return streak;
  }

  function bestStreak(habit) {
    var dates = Object.keys(habit.checkins).sort();
    var best = 0, run = 0, prev = null;
    dates.forEach(function (d) {
      if (prev && shiftDate(prev, 1) === d) { run++; }
      else { run = 1; }
      if (run > best) best = run;
      prev = d;
    });
    return best;
  }

  function shiftDate(iso, delta) {
    var parts = iso.split('-').map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + delta);
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function levelFor(streak) {
    var level = LEVELS[0];
    LEVELS.forEach(function (l) { if (streak >= l[0]) level = l; });
    return level;
  }

  // Trick detection: a habit with a live streak yesterday that was NOT
  // checked yesterday gets its streak broken once (fires a single trick).
  function applyTricks() {
    var yesterday = todayStr(-1);
    var newTricks = [];
    state.habits.forEach(function (h) {
      if (h.trickAppliedFor === yesterday) return;
      var last = lastCheckin(h);
      if (!last) return;
      if (last < yesterday && !h.checkins[yesterday]) {
        // Gap of 2+ days since last check-in: streak is broken.
        if (bestStreak(h) > 0) {
          state.totalTricks++;
          newTricks.push(h);
          h.trickAppliedFor = yesterday;
        }
      }
    });
    if (newTricks.length) {
      saveState();
      showTrickBanner(newTricks);
    }
  }

  function lastCheckin(habit) {
    var dates = Object.keys(habit.checkins).sort();
    return dates.length ? dates[dates.length - 1] : null;
  }

  /* ---------- rendering ---------- */

  function costumeById(id) {
    for (var i = 0; i < COSTUMES.length; i++) {
      if (COSTUMES[i].id === id) return COSTUMES[i];
    }
    return COSTUMES[0];
  }

  function renderCostumePicker() {
    var wrap = $('costumeOptions');
    wrap.innerHTML = '';
    COSTUMES.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'costume' + (c.id === selectedCostume ? ' selected' : '');
      b.innerHTML = '<span class="c-emoji">' + c.emoji + '</span><span class="c-name">' + c.name + '</span>';
      b.addEventListener('click', function () {
        selectedCostume = c.id;
        renderCostumePicker();
      });
      wrap.appendChild(b);
    });
  }

  function renderStats() {
    var best = 0;
    state.habits.forEach(function (h) {
      var b = bestStreak(h);
      if (b > best) best = b;
    });
    $('statHabits').textContent = state.habits.length;
    $('statStreak').textContent = best;
    $('statTreats').textContent = state.totalTreats;
    $('statTricks').textContent = state.totalTricks;
  }

  function renderHabits() {
    var list = $('habitList');
    list.innerHTML = '';
    $('emptyState').style.display = state.habits.length ? 'none' : 'block';

    var today = todayStr(0);
    state.habits.forEach(function (h) {
      var streak = currentStreak(h);
      var level = levelFor(streak);
      var doneToday = !!h.checkins[today];
      var c = costumeById(h.costume);

      var card = document.createElement('article');
      card.className = 'habit' + (doneToday ? ' done-today' : '');

      var emojiDiv = document.createElement('div');
      emojiDiv.className = 'habit-emoji';
      emojiDiv.textContent = c.emoji;
      card.appendChild(emojiDiv);

      var body = document.createElement('div');
      var name = document.createElement('p');
      name.className = 'habit-name';
      name.textContent = h.name;
      body.appendChild(name);

      var meta = document.createElement('p');
      meta.className = 'habit-meta';
      meta.textContent = c.name + ' costume · since ' + h.createdAt;
      body.appendChild(meta);

      var badge = document.createElement('span');
      badge.className = 'level-badge' + (level[1] === 'Legendary' ? ' legendary' : '');
      badge.textContent = 'Lv ' + (LEVELS.indexOf(level) + 1) + ' · ' + level[1] + ' ' + c.name;
      body.appendChild(badge);

      var streakLine = document.createElement('p');
      streakLine.className = 'streak-line';
      streakLine.innerHTML = '🔥 <strong>' + streak + '-day streak</strong> · best ' + bestStreak(h) +
        ' · 🍬 ' + h.treats + ' treats';
      body.appendChild(streakLine);

      var dots = document.createElement('div');
      dots.className = 'week-dots';
      for (var i = 6; i >= 0; i--) {
        var d = todayStr(-i);
        var dot = document.createElement('span');
        dot.className = 'dot' + (h.checkins[d] ? ' hit' : '') + (i === 0 ? ' today' : '');
        dot.textContent = h.checkins[d] ? '✓' : new Date(d + 'T12:00:00').getDate();
        dots.appendChild(dot);
      }
      body.appendChild(dots);

      var dotLabel = document.createElement('p');
      dotLabel.className = 'dot-label';
      dotLabel.textContent = 'Last 7 days — today is outlined in gold.';
      body.appendChild(dotLabel);

      card.appendChild(body);

      var actions = document.createElement('div');
      actions.className = 'habit-actions';
      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'btn check-btn';
      checkBtn.textContent = doneToday ? '✓ Checked in!' : '🎃 Check in today';
      checkBtn.disabled = doneToday;
      checkBtn.addEventListener('click', function () { checkIn(h.id); });
      actions.appendChild(checkBtn);

      var mini = document.createElement('div');
      mini.className = 'mini-row';
      var shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'mini-btn';
      shareBtn.textContent = '🃏 Card';
      shareBtn.addEventListener('click', function () { openCard(h.id); });
      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-btn danger';
      delBtn.textContent = 'Banish';
      delBtn.addEventListener('click', function () { deleteHabit(h.id); });
      mini.appendChild(shareBtn);
      mini.appendChild(delBtn);
      actions.appendChild(mini);

      card.appendChild(actions);
      list.appendChild(card);
    });
  }

  function render() {
    renderStats();
    renderHabits();
  }

  /* ---------- actions ---------- */

  function checkIn(id) {
    var habit = state.habits.find(function (h) { return h.id === id; });
    if (!habit) return;
    var today = todayStr(0);
    if (habit.checkins[today]) return;
    habit.checkins[today] = true;
    var treats = 1 + Math.floor(Math.random() * 3); // 1–3 treats
    habit.treats += treats;
    state.totalTreats += treats;
    saveState();
    render();
    showToast('🍬 +' + treats + ' treats! ' + costumeById(habit.costume).name + ' approves.');
  }

  function deleteHabit(id) {
    var habit = state.habits.find(function (h) { return h.id === id; });
    if (!habit) return;
    if (!window.confirm('Banish "' + habit.name + '" forever? Its streak and treats go with it.')) return;
    state.habits = state.habits.filter(function (h) { return h.id !== id; });
    saveState();
    render();
  }

  function addHabit(name, costumeId) {
    var habit = {
      id: 'h' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36),
      name: name.trim(),
      costume: costumeId,
      createdAt: todayStr(0),
      checkins: {},
      treats: 0
    };
    state.habits.push(habit);
    saveState();
    render();
    showToast('🕯️ "' + habit.name + '" has risen as a ' + costumeById(costumeId).name + '!');
    return habit;
  }

  function loadDemoHabits() {
    if (state.habits.length) {
      if (!window.confirm('Demo habits will be added alongside your current habits. Continue?')) return;
    }
    var demo = [
      { name: 'Read 10 pages before bed', costume: 'pumpkin', back: 5 },
      { name: 'Drink 2L of water', costume: 'ghost', back: 12 },
      { name: 'No sugar after 8pm', costume: 'witch', back: 2 }
    ];
    var today = todayStr(0);
    demo.forEach(function (d) {
      var h = addHabit(d.name, d.costume);
      // Backfill consecutive check-ins so the demo shows real streaks.
      for (var i = d.back; i >= 0; i--) {
        h.checkins[todayStr(-i)] = true;
      }
      h.treats = (d.back + 1) * 2;
      state.totalTreats += h.treats;
    });
    saveState();
    render();
    showToast('👻 Demo habits summoned — check-ins backfilled for the last days.');
  }

  /* ---------- trick banner + toast ---------- */

  function showTrickBanner(habits) {
    var banner = $('trickBanner');
    var trick = TRICKS[Math.floor(Math.random() * TRICKS.length)];
    $('trickText').textContent = 'Trick! ' + habits.map(function (h) { return '"' + h.name + '"'; }).join(', ') + ' ' + trick;
    banner.hidden = false;
  }

  var toastTimer = null;
  function showToast(msg, isTrick) {
    var t = $('toast');
    t.textContent = msg;
    t.className = 'toast' + (isTrick ? ' trick' : '');
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3500);
  }

  /* ---------- costume card (canvas PNG) ---------- */

  function drawCard(habit) {
    var canvas = $('cardCanvas');
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var c = costumeById(habit.costume);
    var streak = currentStreak(habit);
    var level = levelFor(streak);

    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1a0b2e');
    grad.addColorStop(1, '#0d0618');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Border
    ctx.strokeStyle = '#ff7a1a';
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Moon
    ctx.fillStyle = '#f5d76e';
    ctx.beginPath();
    ctx.arc(W - 190, 190, 80, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff9d2e';
    ctx.font = 'bold 54px Inter, sans-serif';
    ctx.fillText('HAUNTED HABIT TRACKER', W / 2, 150);

    ctx.font = '220px serif';
    ctx.fillText(c.emoji, W / 2, 420);

    ctx.fillStyle = '#f5efff';
    ctx.font = 'bold 64px Inter, sans-serif';
    wrapText(ctx, habit.name, W / 2, 540, W - 200, 72);

    ctx.fillStyle = '#b9a8d9';
    ctx.font = '44px Inter, sans-serif';
    ctx.fillText(c.name + ' Costume  ·  Level ' + (LEVELS.indexOf(level) + 1) + ' ' + level[1], W / 2, 660);

    ctx.fillStyle = '#ff9d2e';
    ctx.font = 'bold 110px Inter, sans-serif';
    ctx.fillText('🔥 ' + streak + '-DAY STREAK', W / 2, 800);

    ctx.fillStyle = '#f5efff';
    ctx.font = '48px Inter, sans-serif';
    ctx.fillText('🍬 ' + habit.treats + ' treats earned   ·   Best: ' + bestStreak(habit) + ' days', W / 2, 890);

    ctx.fillStyle = '#b9a8d9';
    ctx.font = '36px Inter, sans-serif';
    ctx.fillText('Kiroween 2026 · Costume Contest', W / 2, 990);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = text.split(' ');
    var line = '';
    var lines = [];
    words.forEach(function (word) {
      var test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    lines.push(line);
    var startY = y - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach(function (l, i) {
      ctx.fillText(l, x, startY + i * lineHeight);
    });
  }

  function openCard(id) {
    var habit = state.habits.find(function (h) { return h.id === id; });
    if (!habit) return;
    currentCardHabitId = id;
    $('cardTitle').textContent = 'Costume Card — ' + habit.name;
    drawCard(habit);
    $('cardModal').hidden = false;
  }

  function downloadCard() {
    var habit = state.habits.find(function (h) { return h.id === currentCardHabitId; });
    if (!habit) return;
    var canvas = $('cardCanvas');
    var a = document.createElement('a');
    a.download = 'haunted-habit-' + habit.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast('🃏 Costume card downloaded!');
  }

  function shareCard() {
    var habit = state.habits.find(function (h) { return h.id === currentCardHabitId; });
    if (!habit) return;
    var text = 'My "' + habit.name + '" habit is a ' + costumeById(habit.costume).name +
      ' on a 🔥 ' + currentStreak(habit) + '-day streak in Haunted Habit Tracker! #KiroweenHackathon26';
    if (navigator.share) {
      navigator.share({ title: 'Haunted Habit Tracker', text: text }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('📋 Card text copied — paste it anywhere!');
      });
    } else {
      showToast('Sharing is not supported in this browser — download the PNG instead.');
    }
  }

  /* ---------- wire up ---------- */

  function init() {
    var now = new Date();
    $('todayLabel').textContent = now.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    renderCostumePicker();

    $('addForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('habitName').value;
      if (!name.trim()) return;
      addHabit(name, selectedCostume);
      $('habitName').value = '';
      $('habitName').focus();
    });

    $('demoBtn').addEventListener('click', loadDemoHabits);
    $('trickDismiss').addEventListener('click', function () { $('trickBanner').hidden = true; });
    $('closeCard').addEventListener('click', function () { $('cardModal').hidden = true; });
    $('cardModal').addEventListener('click', function (e) {
      if (e.target === $('cardModal')) $('cardModal').hidden = true;
    });
    $('downloadCard').addEventListener('click', downloadCard);
    $('shareCard').addEventListener('click', shareCard);

    applyTricks();
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
