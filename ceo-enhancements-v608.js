/* Nikoleta Wellness CEO — βελτιώσεις v608 (2026-12-22)
   v606 + συγχρονισμός προτεραιοτήτων μέσω Supabase (planner_tasks)
   + υπενθυμίσεις με ήχο επιλογής (scheduled_notifications + τοπικός χρονοδιακόπτης).
   Ξεχωριστό αρχείο: δεν αγγίζει login ή υπάρχοντα δεδομένα.
   v608: διόρθωση ήχου υπενθυμίσεων (ξεκλείδωμα audio, επανάληψη ήχου,
   δοκιμή ήχου+ειδοποίησης, ήχος και για push όταν η σελίδα είναι ανοιχτή).
   Για επιστροφή, άλλαξε στο v605.html το v608 σε v607. */
(function () {
  'use strict';
  var SUPABASE_URL = 'https://vbkuvexyqehmpeeejqbh.supabase.co';
  var SUPABASE_KEY = 'sb_publishable__nczNPWr3do_hqi6MCS0AQ_fjYCXhGk';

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
    '.nwceo-prio-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #f0eadd}',
    '.nwceo-prio-row input[type=checkbox]{width:28px;height:28px;accent-color:#245b2b;flex:0 0 auto}',
    '.nwceo-prio-row input[type=text]{flex:1;border:1px solid #e8e2d7;border-radius:12px;padding:12px;font-size:1.02rem;background:#fbfaf6;color:#25362c;min-width:0}',
    '.nwceo-prio-row input[type=time]{border:1px solid #e8e2d7;border-radius:12px;padding:10px 6px;font-size:.98rem;background:#fdf6e3;color:#5c4a1f;flex:0 0 auto}',
    '.nwceo-prio-row.done input[type=text]{text-decoration:line-through;color:#8a978c}',
    '#nwceo-sync-status{font-size:.88rem;color:#6b7a6e;margin-top:10px}',
    '#nwceo-sound-box{border-top:1px solid #f0eadd;margin-top:12px;padding-top:12px;font-size:.95rem;color:#25362c}',
    '#nwceo-sound-box select,#nwceo-sound-box button{border:1px solid #c8a45b;border-radius:12px;padding:9px 12px;background:#fbfaf6;font-size:.95rem;margin:4px 4px 4px 0;color:#153f20}',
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
      if (el.textContent.indexOf('DAILY SUCCESS') === 0) el.childNodes[0].textContent = 'ΗΜΕΡΗΣΙΑ ΕΠΙΤΥΧΙΑ ';
      if (el.textContent.trim() === 'BUSINESS' || el.textContent.indexOf('BUSINESS ') === 0) el.childNodes[0].textContent = 'ΕΠΙΧΕΙΡΗΣΗ ';
    });
    var g = document.querySelector('.dashboard-greeting h2');
    if (g && g.textContent !== greetingText()) g.textContent = greetingText();
  }

  /* ---------- τοπική αποθήκευση ---------- */
  function blankList() {
    return [0, 1, 2].map(function () { return { text: '', done: false, time: '', remoteId: null, notifId: null }; });
  }
  function loadPriorities() {
    try {
      var raw = localStorage.getItem('nwceo_priorities_' + todayKey());
      if (raw) {
        var list = JSON.parse(raw);
        while (list.length < 3) list.push({ text: '', done: false, time: '' });
        return list.slice(0, 3).map(function (p) {
          return { text: p.text || '', done: !!p.done, time: p.time || '', remoteId: p.remoteId || null, notifId: p.notifId || null };
        });
      }
    } catch (e) {}
    return blankList();
  }
  function saveLocal(list) {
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
    var set = {}; days.forEach(function (d) { set[d] = true; });
    var count = 0, cursor = new Date();
    if (!set[todayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (set[todayKey(cursor)]) { count++; cursor.setDate(cursor.getDate() - 1); }
    return count;
  }
  function completedTasksToday() {
    var caption = document.querySelector('.dashboard-ring-caption');
    if (caption) { var m = caption.textContent.match(/(\d+)\s+από\s+(\d+)/); if (m) return parseInt(m[1], 10); }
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

  /* ---------- ήχος ---------- */
  function soundChoice() { return localStorage.getItem('nwceo_sound_choice') || 'bell'; }
  function setSoundChoice(v) { try { localStorage.setItem('nwceo_sound_choice', v); } catch (e) {} syncSoundChoice(v); }

  function idb() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open('nwceo-sounds', 1);
      req.onupgradeneeded = function () { req.result.createObjectStore('files'); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  function idbSet(key, val) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put(val, key);
        tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function idbGet(key) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var req = db.transaction('files').objectStore('files').get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }

  function playTone(freqs, gap, dur, type, vol) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = playTone._ctx || (playTone._ctx = new Ctx());
      if (ctx.state === 'suspended') ctx.resume();
      freqs.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        var t = ctx.currentTime + i * gap;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + dur + 0.05);
      });
    } catch (e) {}
  }
  var audioUnlocked = false, customSoundUrl = null;
  function unlockAudio() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        var ctx = playTone._ctx || (playTone._ctx = new Ctx());
        if (ctx.state === 'suspended') ctx.resume();
        /* αθόρυβος παλμός για ξεκλείδωμα στο Android */
        var o = ctx.createOscillator(), g = ctx.createGain();
        g.gain.value = 0.0001; o.connect(g); g.connect(ctx.destination);
        o.start(); o.stop(ctx.currentTime + 0.05);
      }
      audioUnlocked = true;
    } catch (e) {}
    if (!customSoundUrl) {
      idbGet('custom-sound').then(function (blob) {
        if (blob) { customSoundUrl = URL.createObjectURL(blob); var a = new Audio(customSoundUrl); a.preload = 'auto'; a.load(); }
      }).catch(function () {});
    }
  }
  ['click', 'touchstart', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, unlockAudio, { capture: true, passive: true });
  });

  function playSoundOnce() {
    var choice = soundChoice();
    if (choice === 'custom') {
      var playCustom = function (url) {
        var a = new Audio(url); a.volume = 1;
        a.play().catch(function () { playTone([880, 880, 880], 0.35, 0.3, 'sine', 0.6); });
      };
      if (customSoundUrl) playCustom(customSoundUrl);
      else idbGet('custom-sound').then(function (blob) {
        if (blob) { customSoundUrl = URL.createObjectURL(blob); playCustom(customSoundUrl); }
        else playTone([880, 880, 880], 0.35, 0.3, 'sine', 0.6);
      }).catch(function () { playTone([880, 880, 880], 0.35, 0.3, 'sine', 0.6); });
    } else if (choice === 'soft') {
      playTone([659, 784, 988, 1318], 0.28, 0.6, 'sine', 0.4);
    } else if (choice === 'strong') {
      playTone([1046, 1046, 1046, 1318, 1568], 0.3, 0.35, 'square', 0.4);
    } else {
      playTone([880, 880, 880, 1174], 0.35, 0.3, 'sine', 0.6);
    }
  }
  /* Ο ήχος παίζει 3 φορές, για να ακουστεί σίγουρα */
  function playSound() {
    unlockAudio();
    playSoundOnce();
    setTimeout(playSoundOnce, 1800);
    setTimeout(playSoundOnce, 3600);
    if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 500]);
  }

  /* Όταν έρχεται push από τον διακομιστή και η σελίδα είναι ανοιχτή/παρασκήνιο,
     ο service worker μας ειδοποιεί για να παίξουμε τον επιλεγμένο ήχο. */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'nwceo-play-sound') playSound();
    });
    /* Βεβαιώσου ότι τρέχει η τελευταία έκδοση του service worker */
    navigator.serviceWorker.register('./sw-v602.js', { updateViaCache: 'none' })
      .then(function (reg) { return reg.update(); }).catch(function () {});
  }

  function showLoudNotification(title, body, tag) {
    var opts = {
      body: body, icon: './icons/icon-192.svg', badge: './icons/icon-192.svg',
      silent: false, renotify: true, requireInteraction: true,
      vibrate: [300, 120, 300, 120, 500], tag: tag || ('nwceo-' + Date.now()),
      data: { url: './v605.html' }
    };
    if (!('Notification' in window) || Notification.permission !== 'granted') return Promise.resolve(false);
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      return navigator.serviceWorker.ready.then(function (reg) { return reg.showNotification(title, opts); })
        .then(function () { return true; })
        .catch(function () { try { new Notification(title, opts); return true; } catch (e) { return false; } });
    }
    try { new Notification(title, opts); return Promise.resolve(true); } catch (e) { return Promise.resolve(false); }
  }

  /* ---------- Supabase συγχρονισμός ---------- */
  var sb = null, sbUser = null, syncReady = false, syncError = '';
  function setStatus(msg) {
    var el = document.getElementById('nwceo-sync-status');
    if (el) el.textContent = msg;
  }
  function marker(i) { return 'nwceo-priority-' + i; }

  function initSupabase() {
    return import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.0/+esm').then(function (m) {
      sb = m.createClient(SUPABASE_URL, SUPABASE_KEY);
      return sb.auth.getUser();
    }).then(function (r) {
      sbUser = r && r.data ? r.data.user : null;
      if (!sbUser) { setStatus('☁️ Συνδέσου για να συγχρονίζονται οι προτεραιότητες σε κάθε συσκευή.'); return; }
      syncReady = true;
      return pullPriorities().then(function () {
        setStatus(syncError ? '⚠️ ' + syncError : '☁️ Συγχρονισμένο — ό,τι γράφεις εδώ φαίνεται σε κάθε συσκευή σου.');
        subscribeRealtime();
        pullSoundChoice();
      });
    }).catch(function () {
      setStatus('⚠️ Χωρίς σύνδεση τώρα — αποθηκεύονται σε αυτή τη συσκευή και θα συγχρονιστούν όταν ξανανοίξεις με ίντερνετ.');
    });
  }

  function pullPriorities() {
    if (!syncReady) return Promise.resolve();
    return sb.from('planner_tasks').select('*')
      .eq('user_id', sbUser.id).eq('task_date', todayKey())
      .then(function (r) {
        if (r.error) { syncError = 'Ο συγχρονισμός δεν είναι διαθέσιμος ακόμα (' + r.error.message + '). Αποθηκεύονται σε αυτή τη συσκευή.'; return; }
        syncError = '';
        var list = loadPriorities(), changed = false;
        (r.data || []).forEach(function (row) {
          var m = /^nwceo-priority-([0-2])$/.exec(row.description || '');
          if (!m) return;
          var i = parseInt(m[1], 10);
          var remote = {
            text: row.title || '',
            done: !!row.completed,
            time: row.start_time ? String(row.start_time).slice(0, 5) : '',
            remoteId: row.id,
            notifId: list[i].notifId
          };
          if (JSON.stringify(remote) !== JSON.stringify(list[i]) && document.activeElement !== document.querySelector('[data-prio-text="' + i + '"]')) {
            list[i] = remote; changed = true;
          } else if (!list[i].remoteId) { list[i].remoteId = row.id; changed = true; }
        });
        if (changed) { saveLocal(list); refreshRows(list); }
      }).catch(function () {});
  }

  var pushTimers = {};
  function pushPriority(i) {
    saveLocal(loadPriorities());
    if (!syncReady) return;
    clearTimeout(pushTimers[i]);
    pushTimers[i] = setTimeout(function () {
      var list = loadPriorities(), p = list[i];
      var row = {
        user_id: sbUser.id,
        title: p.text || '',
        description: marker(i),
        task_date: todayKey(),
        start_time: p.time || null,
        completed: !!p.done,
        priority: 'high'
      };
      var op = p.remoteId
        ? sb.from('planner_tasks').update(row).eq('id', p.remoteId).eq('user_id', sbUser.id).select('id')
        : sb.from('planner_tasks').insert(row).select('id');
      op.then(function (r) {
        if (r.error) {
          /* Δοκίμασε με τα ελάχιστα πεδία, αν κάποια στήλη δεν υπάρχει */
          var minimal = { user_id: sbUser.id, title: p.text || '', description: marker(i), task_date: todayKey() };
          var op2 = p.remoteId
            ? sb.from('planner_tasks').update(minimal).eq('id', p.remoteId).eq('user_id', sbUser.id).select('id')
            : sb.from('planner_tasks').insert(minimal).select('id');
          return op2.then(function (r2) {
            if (r2.error) { setStatus('⚠️ Δεν συγχρονίστηκε (' + r2.error.message + '). Αποθηκεύτηκε σε αυτή τη συσκευή.'); return; }
            afterPush(i, r2);
          });
        }
        afterPush(i, r);
      }).catch(function () {
        setStatus('⚠️ Χωρίς σύνδεση — θα συγχρονιστεί όταν ξανανοίξεις με ίντερνετ.');
      });
    }, 700);
  }
  function afterPush(i, r) {
    var list = loadPriorities();
    if (r.data && r.data[0] && r.data[0].id) { list[i].remoteId = r.data[0].id; saveLocal(list); }
    setStatus('☁️ Συγχρονισμένο — ό,τι γράφεις εδώ φαίνεται σε κάθε συσκευή σου.');
    scheduleReminder(i);
  }

  function scheduleReminder(i) {
    if (!syncReady) return;
    var list = loadPriorities(), p = list[i];
    var oldNotif = p.notifId;
    var when = null;
    if (p.time && p.text && !p.done) {
      var parts = p.time.split(':');
      when = new Date(); when.setHours(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 0);
      if (when.getTime() <= Date.now()) when = null;
    }
    var chain = Promise.resolve();
    if (oldNotif) chain = sb.from('scheduled_notifications').delete().eq('id', oldNotif).eq('user_id', sbUser.id).then(function () {}, function () {});
    chain.then(function () {
      if (!when) { var l = loadPriorities(); l[i].notifId = null; saveLocal(l); return; }
      return sb.from('scheduled_notifications').insert({
        user_id: sbUser.id,
        title: '⭐ ' + p.text,
        body: 'Υπενθύμιση από τις προτεραιότητές σου — Nikoleta Wellness CEO',
        notify_at: when.toISOString(),
        sent: false
      }).select('id').then(function (r) {
        if (!r.error && r.data && r.data[0]) { var l = loadPriorities(); l[i].notifId = r.data[0].id; saveLocal(l); }
      }, function () {});
    });
  }

  function subscribeRealtime() {
    try {
      sb.channel('nwceo-priorities-sync')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'planner_tasks', filter: 'user_id=eq.' + sbUser.id },
          function () { pullPriorities(); })
        .subscribe();
    } catch (e) {}
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') pullPriorities();
    });
    window.addEventListener('focus', pullPriorities);
  }

  function syncSoundChoice(v) {
    if (!syncReady || v === 'custom') return;
    sb.from('planner_tasks').select('id').eq('user_id', sbUser.id).eq('description', 'nwceo-settings').limit(1)
      .then(function (r) {
        if (r.error) return;
        if (r.data && r.data[0]) return sb.from('planner_tasks').update({ title: v }).eq('id', r.data[0].id);
        return sb.from('planner_tasks').insert({ user_id: sbUser.id, title: v, description: 'nwceo-settings', task_date: '2099-12-31' });
      }).then(function () {}, function () {});
  }
  function pullSoundChoice() {
    if (!syncReady) return;
    sb.from('planner_tasks').select('title').eq('user_id', sbUser.id).eq('description', 'nwceo-settings').limit(1)
      .then(function (r) {
        if (!r.error && r.data && r.data[0] && ['bell', 'soft', 'strong'].indexOf(r.data[0].title) !== -1 && soundChoice() !== 'custom') {
          try { localStorage.setItem('nwceo_sound_choice', r.data[0].title); } catch (e) {}
          var sel = document.getElementById('nwceo-sound-select');
          if (sel) sel.value = r.data[0].title;
        }
      }, function () {});
  }

  /* ---------- υπενθύμιση στην ώρα (τοπικά) ---------- */
  function fireReminder(p) {
    playSound();
    var title = '⭐ ' + (p.text || 'Προτεραιότητα');
    var body = 'Ώρα για την προτεραιότητά σου, Νικολέτα!';
    showLoudNotification(title, body, 'nwceo-priority-' + Date.now());
    var banner = document.createElement('button');
    banner.type = 'button'; banner.id = 'nwceo-follow-banner';
    banner.innerHTML = '<span>🔔 <b>' + title.replace(/</g, '&lt;') + '</b></span><b>Εντάξει ✓</b>';
    banner.addEventListener('click', function () { banner.remove(); });
    var prio = document.getElementById('nwceo-priorities');
    if (prio) prio.insertAdjacentElement('beforebegin', banner);
    setTimeout(function () { if (banner.parentNode) banner.remove(); }, 120000);
  }
  function checkReminders() {
    var list = loadPriorities(), now = new Date();
    list.forEach(function (p, i) {
      if (!p.time || !p.text || p.done) return;
      var parts = p.time.split(':');
      var when = new Date(); when.setHours(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 0);
      var diff = now.getTime() - when.getTime();
      if (diff < 0 || diff > 5 * 60 * 1000) return;
      var firedKey = 'nwceo_fired_' + todayKey() + '_' + i + '_' + p.time;
      try {
        if (localStorage.getItem(firedKey)) return;
        localStorage.setItem(firedKey, '1');
      } catch (e) {}
      fireReminder(p);
    });
  }
  setInterval(checkReminders, 15000);

  /* ---------- εμφάνιση ---------- */
  function refreshRows(list) {
    list.forEach(function (p, i) {
      var text = document.querySelector('[data-prio-text="' + i + '"]');
      var box = document.querySelector('[data-prio-check="' + i + '"]');
      var time = document.querySelector('[data-prio-time="' + i + '"]');
      if (text && document.activeElement !== text) text.value = p.text || '';
      if (box) { box.checked = !!p.done; box.closest('.nwceo-prio-row').classList.toggle('done', !!p.done); }
      if (time && document.activeElement !== time) time.value = p.time || '';
    });
    var done = list.filter(function (p) { return p.done; }).length;
    var prog = document.getElementById('nwceo-prio-progress');
    if (prog) prog.textContent = '(' + done + '/3)';
  }

  function enhance() {
    fixLabels();
    var quote = document.querySelector('.dashboard-quote');
    if (!quote) return;
    var priorities = loadPriorities();
    var doneCount = priorities.filter(function (p) { return p.done; }).length;
    if (doneCount > 0 || completedTasksToday() > 0) markActiveDay();

    if (!document.getElementById('nwceo-streak')) {
      var greetBox = document.querySelector('.dashboard-greeting > div:nth-child(2)') || document.querySelector('.dashboard-greeting');
      if (greetBox) {
        var badge = document.createElement('span');
        badge.id = 'nwceo-streak';
        var s = streakDays();
        badge.textContent = '🔥 Σερί συνέπειας: ' + s + (s === 1 ? ' ημέρα' : ' ημέρες');
        greetBox.appendChild(badge);
      }
    }

    if (!document.getElementById('nwceo-priorities')) {
      var placeholders = ['Προτεραιότητα για μένα…', 'Προτεραιότητα για μάθηση…', 'Προτεραιότητα για τη δουλειά…'];
      var section = document.createElement('section');
      section.id = 'nwceo-priorities';
      section.innerHTML =
        '<h3>⭐ Οι 3 προτεραιότητές μου σήμερα <span id="nwceo-prio-progress">(' + doneCount + '/3)</span></h3>' +
        '<div class="nwceo-sub">Γράψε τες και βάλε ώρα 🔔 για υπενθύμιση με τον ήχο σου. Συγχρονίζονται σε κάθε συσκευή.</div>' +
        priorities.map(function (p, i) {
          return '<div class="nwceo-prio-row' + (p.done ? ' done' : '') + '">' +
            '<input type="checkbox" data-prio-check="' + i + '"' + (p.done ? ' checked' : '') + ' aria-label="Ολοκληρώθηκε">' +
            '<input type="text" data-prio-text="' + i + '" placeholder="' + placeholders[i] + '" value="">' +
            '<input type="time" data-prio-time="' + i + '" aria-label="Ώρα υπενθύμισης" title="Ώρα υπενθύμισης">' +
            '</div>';
        }).join('') +
        '<div id="nwceo-sync-status">☁️ Έλεγχος συγχρονισμού…</div>' +
        '<div id="nwceo-sound-box">🎵 <b>Ήχος υπενθύμισης:</b><br>' +
        '<select id="nwceo-sound-select" aria-label="Επιλογή ήχου">' +
        '<option value="bell">🔔 Καμπάνα</option>' +
        '<option value="soft">🎶 Απαλός</option>' +
        '<option value="strong">📣 Δυνατός</option>' +
        '<option value="custom">🎤 Ο δικός μου ήχος</option>' +
        '</select>' +
        '<button type="button" id="nwceo-sound-test">▶ Δοκιμή</button>' +
        '<button type="button" id="nwceo-sound-upload">⬆ Ανέβασε δικό σου ήχο</button>' +
        '<input type="file" id="nwceo-sound-file" accept="audio/*" style="display:none">' +
        '<button type="button" id="nwceo-notif-perm">🔔 Άδεια ειδοποιήσεων</button>' +
        '<button type="button" id="nwceo-test-both" style="background:#245b2b;color:#fff;font-weight:700">🔊 Δοκιμή ήχου + ειδοποίησης</button>' +
        '<div style="font-size:.85rem;color:#6b7a6e;margin-top:6px">Ο δικός σου ήχος μένει σε αυτή τη συσκευή. Για να χτυπάει η υπενθύμιση, δώσε άδεια ειδοποιήσεων και βάλε την εφαρμογή στην αρχική οθόνη.</div>' +
        '</div>';
      quote.insertAdjacentElement('afterend', section);

      section.querySelectorAll('[data-prio-text]').forEach(function (input) {
        var i = parseInt(input.getAttribute('data-prio-text'), 10);
        input.value = priorities[i].text || '';
        input.addEventListener('input', function () {
          var list = loadPriorities(); list[i].text = input.value; saveLocal(list); pushPriority(i);
        });
        input.addEventListener('click', function (e) { e.stopPropagation(); });
      });
      section.querySelectorAll('[data-prio-time]').forEach(function (input) {
        var i = parseInt(input.getAttribute('data-prio-time'), 10);
        input.value = priorities[i].time || '';
        input.addEventListener('change', function () {
          var list = loadPriorities(); list[i].time = input.value; saveLocal(list); pushPriority(i);
          if (input.value && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission();
        });
        input.addEventListener('click', function (e) { e.stopPropagation(); });
      });
      section.querySelectorAll('[data-prio-check]').forEach(function (box) {
        box.addEventListener('change', function () {
          var i = parseInt(box.getAttribute('data-prio-check'), 10);
          var list = loadPriorities(); list[i].done = box.checked; saveLocal(list); pushPriority(i);
          box.closest('.nwceo-prio-row').classList.toggle('done', box.checked);
          var done = list.filter(function (p) { return p.done; }).length;
          var prog = document.getElementById('nwceo-prio-progress');
          if (prog) prog.textContent = '(' + done + '/3)';
          if (done > 0) {
            markActiveDay();
            var badge = document.getElementById('nwceo-streak');
            if (badge) { var s = streakDays(); badge.textContent = '🔥 Σερί συνέπειας: ' + s + (s === 1 ? ' ημέρα' : ' ημέρες'); }
          }
        });
      });

      var sel = document.getElementById('nwceo-sound-select');
      sel.value = soundChoice();
      sel.addEventListener('change', function () { setSoundChoice(sel.value); playSound(); });
      document.getElementById('nwceo-sound-test').addEventListener('click', playSound);
      var fileInput = document.getElementById('nwceo-sound-file');
      document.getElementById('nwceo-sound-upload').addEventListener('click', function () { fileInput.click(); });
      fileInput.addEventListener('change', function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        idbSet('custom-sound', f).then(function () {
          setSoundChoice('custom'); sel.value = 'custom'; customSoundUrl = null; unlockAudio(); playSound();
          setStatus('🎵 Ο ήχος σου αποθηκεύτηκε σε αυτή τη συσκευή.');
        }).catch(function () { setStatus('⚠️ Δεν αποθηκεύτηκε ο ήχος σε αυτή τη συσκευή.'); });
      });
      document.getElementById('nwceo-notif-perm').addEventListener('click', function () {
        if (!('Notification' in window)) { setStatus('⚠️ Αυτός ο browser δεν υποστηρίζει ειδοποιήσεις.'); return; }
        Notification.requestPermission().then(function (p) {
          setStatus(p === 'granted' ? '🔔 Οι ειδοποιήσεις είναι ενεργές σε αυτή τη συσκευή.' : '⚠️ Δεν δόθηκε άδεια ειδοποιήσεων. Άνοιξέ την από τις ρυθμίσεις του browser.');
          if (p === 'granted') { playSound(); showLoudNotification('🔔 Nikoleta Wellness CEO', 'Οι ειδοποιήσεις είναι ενεργές με ήχο σε αυτή τη συσκευή.', 'nwceo-perm-test-' + Date.now()); }
        });
      });
      document.getElementById('nwceo-test-both').addEventListener('click', function () {
        unlockAudio();
        var go = function () {
          playSound();
          showLoudNotification('🔊 Δοκιμή υπενθύμισης', 'Αν άκουσες τον ήχο σου και είδες αυτή την ειδοποίηση, όλα δουλεύουν!', 'nwceo-test-' + Date.now())
            .then(function (ok) {
              setStatus(ok ? '🔊 Στάλθηκε δοκιμαστική ειδοποίηση με τον ήχο σου. Αν δεν ακούστηκε, έλεγξε: ένταση ειδοποιήσεων, Μην ενοχλείτε/ύπνος, και ήχο ειδοποιήσεων για το CEO στις ρυθμίσεις του κινητού.'
                           : '⚠️ Πρώτα πάτα «🔔 Άδεια ειδοποιήσεων» και επίτρεψε, μετά ξαναδοκίμασε.');
            });
        };
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().then(go);
        } else go();
      });

      if (!initSupabase._done) { initSupabase._done = true; initSupabase(); }
      else if (syncReady) { pullPriorities(); }
      checkReminders();
    }

    var follow = followUpsToday();
    if (follow > 0 && !document.getElementById('nwceo-follow-banner')) {
      var banner = document.createElement('button');
      banner.type = 'button'; banner.id = 'nwceo-follow-banner';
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
  new MutationObserver(schedule).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  setInterval(fixLabels, 30000);
  schedule();
})();
