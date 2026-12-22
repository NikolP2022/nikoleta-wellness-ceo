/* Nikoleta Wellness CEO — βελτιώσεις v606 (2026-12-22)
   Ξεχωριστό αρχείο: δεν αγγίζει login, Supabase ή αποθήκευση δεδομένων.
   Για επιστροφή, αφαίρεσε τη γραμμή ceo-enhancements-v606.js από το v605.html. */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent = [
    '.dashboard-goals{display:grid!important;grid-template-columns:repeat(4,1fr);gap:12px}',
    '.dashboard-goal{min-height:122px;padding:16px 10px!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}',
    '.dashboard-goal i{font-size:1.5rem}',
    '.dashboard-goal b{font-size:1.05rem!important;line-height:1.2}',
    '.dashboard-goal small{font-size:1.65rem!important;font-weight:800;color:#245b2b;line-height:1.1}',
    '.dashboard-goal em{font-size:.85rem}',
    '.dashboard-mini-stat{padding:14px 6px!important;font-size:1.02rem}',
    '.dashboard-mini-stat strong{font-size:1.5rem!important}',
    '.bottom small{font-size:.8rem!important}',
    '@media(max-width:600px){.dashboard-goals{grid-template-columns:repeat(2,1fr)}.dashboard-goal{min-height:112px}}',
    '#nwceo-priorities{background:#fff;border:1px solid #e8e2d7;border-top:4px solid #c8a45b;border-radius:20px;padding:18px;margin:14px 0;box-shadow:0 8px 22px #1e39200d}',
    '#nwceo-priorities h3{margin:0 0 4px;font-size:1.15rem;color:#153f20}',
    '#nwceo-priorities .nwceo-sub{color:#6b7a6e;font-size:.92rem;margin-bottom:12px}',
    '.nwceo-prio-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #f0eadd}',
    '.nwceo-prio-row input[type=checkbox]{width:28px;height:28px;accent-color:#245b2b;flex:0 0 auto}',
    '.nwceo-prio-row input[type=text]{flex:1;border:1px solid #e8e2d7;border-radius:12px;padding:12px;font-size:1.02rem;background:#fbfaf6;color:#25362c;min-width:0}',
    '.nwceo-prio-row.done input[type=text]{text-decoration:line-through;color:#8a978c}',
    '#nwceo-follow-banner{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;text-align:left;background:#fdf6e3;border:1px solid #c8a45b;border-radius:16px;padding:16px 18px;margin:0 0 14px;font-size:1.05rem;color:#5c4a1f;cursor:pointer}',
    '#nwceo-streak{display:inline-block;margin-top:6px;background:#eaf1e8;color:#245b2b;border:1px solid #c8a45b;border-radius:999px;padding:4px 12px;font-size:.92rem;font-weight:700}'
  ].join('\n');
  document.head.appendChild(style);

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function greetingText() {
    var h = new Date().getHours();
    if (h >= 5 && h < 12) return 'Καλημέρα, Νικολέτα! ☀️';
    if (h >= 12 && h < 18) return 'Καλό μεσημέρι, Νικολέτα! ☀️';
    if (h >= 18 && h < 22) return 'Καλησπέρα, Νικολέτα! 🌙';
    return 'Καλό βράδυ, Νικολέτα! 🌙';
  }

  function fixLabels() {
    var map = { 'Dashboard': 'Αρχική', 'Clients': 'Πελάτες', 'More': 'Περισσότερα' };
    document.querySelectorAll('.bottom small').forEach(function (el) {
      if (map[el.textContent.trim()]) el.textContent = map[el.textContent.trim()];
    });
    document.querySelectorAll('h3').forEach(function (el) {
      if (el.textContent.indexOf('DAILY SUCCESS') === 0) {
        el.childNodes[0].textContent = 'ΗΜΕΡΗΣΙΑ ΕΠΙΤΥΧΙΑ ';
      }
      if (el.textContent.trim() === 'BUSINESS' || el.textContent.indexOf('BUSINESS ') === 0) {
        el.childNodes[0].textContent = 'ΕΠΙΧΕΙΡΗΣΗ ';
      }
    });
    var g = document.querySelector('.dashboard-greeting h2');
    if (g && g.textContent !== greetingText()) g.textContent = greetingText();
  }

  function loadPriorities() {
    try {
      var raw = localStorage.getItem('nwceo_priorities_' + todayKey());
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      { text: '', done: false },
      { text: '', done: false },
      { text: '', done: false }
    ];
  }

  function savePriorities(list) {
    try { localStorage.setItem('nwceo_priorities_' + todayKey(), JSON.stringify(list)); } catch (e) {}
  }

  function markActiveDay() {
    try {
      var days = JSON.parse(localStorage.getItem('nwceo_active_days') || '[]');
      if (days.indexOf(todayKey()) === -1) {
        days.push(todayKey());
        localStorage.setItem('nwceo_active_days', JSON.stringify(days.slice(-400)));
      }
      return days;
    } catch (e) { return []; }
  }

  function streakDays() {
    var days;
    try { days = JSON.parse(localStorage.getItem('nwceo_active_days') || '[]'); } catch (e) { days = []; }
    var set = {};
    days.forEach(function (d) { set[d] = true; });
    var count = 0;
    var cursor = new Date();
    if (!set[todayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (set[todayKey(cursor)]) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function completedTasksToday() {
    var caption = document.querySelector('.dashboard-ring-caption');
    if (caption) {
      var m = caption.textContent.match(/(\d+)\s+από\s+(\d+)/);
      if (m) return parseInt(m[1], 10);
    }
    return 0;
  }

  function followUpsToday() {
    var found = 0;
    document.querySelectorAll('.dashboard-mini-stat').forEach(function (el) {
      if (el.textContent.indexOf('Follow-up σήμερα') !== -1) {
        var strong = el.querySelector('strong');
        if (strong) found = parseInt(strong.textContent, 10) || 0;
      }
    });
    return found;
  }

  function enhance() {
    fixLabels();
    var quote = document.querySelector('.dashboard-quote');
    if (!quote) return;

    var priorities = loadPriorities();
    var doneCount = priorities.filter(function (p) { return p.done; }).length;
    if (doneCount > 0 || completedTasksToday() > 0) markActiveDay();

    if (!document.getElementById('nwceo-streak')) {
      var greetBox = document.querySelector('.dashboard-greeting > div:nth-child(2)') ||
                     document.querySelector('.dashboard-greeting');
      if (greetBox) {
        var badge = document.createElement('span');
        badge.id = 'nwceo-streak';
        var s = streakDays();
        badge.textContent = '🔥 Σερί συνέπειας: ' + s + (s === 1 ? ' ημέρα' : ' ημέρες');
        greetBox.appendChild(badge);
      }
    }

    if (!document.getElementById('nwceo-priorities')) {
      var placeholders = [
        'Προτεραιότητα για μένα…',
        'Προτεραιότητα για μάθηση…',
        'Προτεραιότητα για τη δουλειά…'
      ];
      var section = document.createElement('section');
      section.id = 'nwceo-priorities';
      section.innerHTML =
        '<h3>⭐ Οι 3 προτεραιότητές μου σήμερα <span id="nwceo-prio-progress">(' + doneCount + '/3)</span></h3>' +
        '<div class="nwceo-sub">Γράψε τες, τσέκαρέ τες με ένα πάτημα. Αύριο ξεκινάμε φρέσκα.</div>' +
        priorities.map(function (p, i) {
          return '<div class="nwceo-prio-row' + (p.done ? ' done' : '') + '">' +
            '<input type="checkbox" data-prio-check="' + i + '"' + (p.done ? ' checked' : '') + ' aria-label="Ολοκληρώθηκε">' +
            '<input type="text" data-prio-text="' + i + '" placeholder="' + placeholders[i] + '" value="">' +
            '</div>';
        }).join('');
      quote.insertAdjacentElement('afterend', section);

      section.querySelectorAll('[data-prio-text]').forEach(function (input) {
        var i = parseInt(input.getAttribute('data-prio-text'), 10);
        input.value = priorities[i].text || '';
        input.addEventListener('input', function () {
          var list = loadPriorities();
          list[i].text = input.value;
          savePriorities(list);
        });
        input.addEventListener('click', function (e) { e.stopPropagation(); });
      });
      section.querySelectorAll('[data-prio-check]').forEach(function (box) {
        box.addEventListener('change', function () {
          var i = parseInt(box.getAttribute('data-prio-check'), 10);
          var list = loadPriorities();
          list[i].done = box.checked;
          savePriorities(list);
          box.closest('.nwceo-prio-row').classList.toggle('done', box.checked);
          var done = list.filter(function (p) { return p.done; }).length;
          var prog = document.getElementById('nwceo-prio-progress');
          if (prog) prog.textContent = '(' + done + '/3)';
          if (done > 0) {
            markActiveDay();
            var badge = document.getElementById('nwceo-streak');
            if (badge) {
              var s = streakDays();
              badge.textContent = '🔥 Σερί συνέπειας: ' + s + (s === 1 ? ' ημέρα' : ' ημέρες');
            }
          }
        });
      });
    }

    var follow = followUpsToday();
    if (follow > 0 && !document.getElementById('nwceo-follow-banner')) {
      var banner = document.createElement('button');
      banner.type = 'button';
      banner.id = 'nwceo-follow-banner';
      banner.innerHTML = '<span>🔔 Υπενθύμιση: <b>' + follow + ' follow-up</b> για σήμερα</span><b>Δες τώρα →</b>';
      banner.addEventListener('click', function () { location.hash = '#followups'; });
      var prio = document.getElementById('nwceo-priorities');
      if (prio) prio.insertAdjacentElement('afterend', banner);
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () { scheduled = false; enhance(); }, 120);
  }

  new MutationObserver(schedule).observe(document.getElementById('app') || document.body, {
    childList: true, subtree: true
  });
  setInterval(fixLabels, 30000);
  schedule();
})();
