/* Nikoleta Wellness CEO v631 — συγχρονισμός με επιβεβαίωση + ήχος που ακούγεται.
   Προσθετικό στρώμα: δεν αλλάζει login/δεδομένα. */
(function () {
  'use strict';
  if (window.__nwceo631) return; window.__nwceo631 = true;
  var SUPABASE_URL = 'https://vbkuvexyqehmpeeejqbh.supabase.co';
  var SUPABASE_KEY = 'sb_publishable__nczNPWr3do_hqi6MCS0AQ_fjYCXhGk';

  var style = document.createElement('style');
  style.textContent = [
    '#nwceo631-pill{position:fixed;left:10px;bottom:92px;z-index:9998;background:rgba(6,42,26,.94);color:#ffe9a8;',
    'border:1.5px solid #ffd84d;border-radius:999px;padding:8px 12px;font-weight:800;font-size:.82rem;',
    'box-shadow:0 4px 18px rgba(0,0,0,.45);display:flex;gap:8px;align-items:center;max-width:78vw}',
    '#nwceo631-pill button{background:#ffd84d;color:#06301d;border:0;border-radius:999px;padding:5px 10px;font-weight:900;cursor:pointer}',
    '#nwceo631-help{position:fixed;left:10px;bottom:140px;z-index:9998;background:rgba(6,42,26,.97);color:#fff3cf;',
    'border:1.5px solid #ffd84d;border-radius:16px;padding:14px;max-width:min(92vw,360px);font-size:.92rem;line-height:1.5;display:none}',
    '@media print{#nwceo631-pill,#nwceo631-help{display:none!important}}'
  ].join('');
  document.head.appendChild(style);

  var pill = document.createElement('div'); pill.id = 'nwceo631-pill';
  pill.innerHTML = '<span id="nwceo631-msg">☁️ Έλεγχος συγχρονισμού…</span>' +
    '<button type="button" id="nwceo631-test" title="Δοκιμή ήχου">🔊</button>' +
    '<button type="button" id="nwceo631-info" title="Βοήθεια">?</button>';
  var help = document.createElement('div'); help.id = 'nwceo631-help';
  help.innerHTML = '<b>🔔 Για να ακούγεται πάντα ο ήχος:</b><br>' +
    '1) Πάτα το 🔊 εδώ και επίτρεψε τις ειδοποιήσεις.<br>' +
    '2) Στο κινητό: Ρυθμίσεις → Ειδοποιήσεις → Chrome (ή CEO) → Ενεργές, με ήχο.<br>' +
    '3) Κλείσε το «Μην ενοχλείτε» και βγάλε το κινητό από αθόρυβο.<br>' +
    '4) Κράτα την εφαρμογή ανοιχτή ή στο παρασκήνιο για τον δικό σου ήχο. ' +
    'Με κλειδωμένη οθόνη ακούγεται ο ήχος ειδοποίησης του Android. ' +
    'Αν κλείσεις εντελώς εφαρμογή και browser, κανένα site δεν εγγυάται ξυπνητήρι — γι’ αυτό κράτα την εγκατεστημένη στην αρχική οθόνη.';
  function mount() { if (!document.body) return; document.body.appendChild(pill); document.body.appendChild(help); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  function msg(t) { var el = document.getElementById('nwceo631-msg'); if (el) el.textContent = t; }
  function athensTime() {
    try { return new Intl.DateTimeFormat('el-GR', { timeZone: 'Europe/Athens', hour: '2-digit', minute: '2-digit' }).format(new Date()); }
    catch (e) { return ''; }
  }
  function synced() { msg('☁️ Συγχρονισμένο ✓ ' + athensTime()); }
  if (navigator.onLine) synced(); else msg('⚠️ Χωρίς ίντερνετ — θα συγχρονιστεί μόλις ξανασυνδεθείς');
  window.addEventListener('offline', function () { msg('⚠️ Χωρίς ίντερνετ — ό,τι γράψεις τώρα δεν έχει φύγει ακόμα'); });
  window.addEventListener('online', function () { msg('☁️ Ξανασυνδέθηκες — συγχρονισμός…'); setTimeout(synced, 2500); });

  /* Επιβεβαίωση σε ΚΑΘΕ αποθήκευση προς Supabase (πελάτες, ραντεβού, μηνύματα, όλα) */
  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = '', method = 'GET';
    try {
      url = typeof input === 'string' ? input : (input && input.url) || '';
      method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    } catch (e) {}
    var isWrite = url.indexOf(SUPABASE_URL) === 0 && url.indexOf('/rest/v1/') !== -1 &&
      ['POST', 'PATCH', 'PUT', 'DELETE'].indexOf(method) !== -1;
    if (isWrite) msg('☁️ Αποθήκευση…');
    var p = origFetch.apply(this, arguments);
    if (isWrite) {
      p.then(function (r) {
        if (r && r.ok) synced();
        else msg('⚠️ Δεν συγχρονίστηκε — έλεγξε ίντερνετ και ξαναπάτα Αποθήκευση');
      }).catch(function () { msg('⚠️ Δεν συγχρονίστηκε — χωρίς σύνδεση αυτή τη στιγμή'); });
    }
    return p;
  };

  /* Δυνατός ήχος, 3 φορές + δόνηση */
  var audioCtx = null;
  function tone(freq, at, dur) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.65, audioCtx.currentTime + at);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + at + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(audioCtx.currentTime + at); o.stop(audioCtx.currentTime + at + dur + 0.05);
    } catch (e) {}
  }
  function loudSound() {
    [0, 1.8, 3.6].forEach(function (base) {
      tone(880, base, 0.35); tone(880, base + 0.45, 0.35); tone(1174, base + 0.9, 0.5);
    });
    if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 500]);
  }
  ['click', 'touchstart', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      try { var Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx && !audioCtx) audioCtx = new Ctx();
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) {}
    }, { capture: true, passive: true });
  });

  function loudNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var opts = { body: body, icon: './icons/icon-192.svg', badge: './icons/icon-192.svg',
      silent: false, renotify: true, requireInteraction: true,
      vibrate: [300, 120, 300, 120, 500], tag: 'nwceo631-' + Date.now(), data: { url: './v605.html' } };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(function (reg) { return reg.showNotification(title, opts); })
        .catch(function () { try { new Notification(title, opts); } catch (e) {} });
    } else { try { new Notification(title, opts); } catch (e) {} }
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'nwceo631-info') {
      help.style.display = help.style.display === 'block' ? 'none' : 'block';
    }
    if (e.target && e.target.id === 'nwceo631-test') {
      loudSound();
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(function (p) {
          if (p === 'granted') loudNotification('🔊 Nikoleta Wellness CEO', 'Αν άκουσες ήχο και είδες αυτή την ειδοποίηση, είσαι έτοιμη!');
          else { help.style.display = 'block'; msg('⚠️ Οι ειδοποιήσεις είναι κλειστές — δες το ?'); }
        });
      } else if ('Notification' in window && Notification.permission === 'granted') {
        loudNotification('🔊 Nikoleta Wellness CEO', 'Αν άκουσες ήχο και είδες αυτή την ειδοποίηση, είσαι έτοιμη!');
      } else { help.style.display = 'block'; }
    }
  });

  /* Εφεδρικός έλεγχος: αν μια προγραμματισμένη υπενθύμιση (ραντεβού/follow-up/
     προτεραιότητα) πέρασε >45 δευτ. και δεν στάλθηκε, χτύπα εδώ με ήχο. */
  var sb = null, sbUser = null;
  function firedIds() { try { return JSON.parse(localStorage.getItem('nwceo631_fired') || '[]'); } catch (e) { return []; } }
  function markFired(id) {
    var a = firedIds(); a.push(id);
    try { localStorage.setItem('nwceo631_fired', JSON.stringify(a.slice(-200))); } catch (e) {}
  }
  function checkDue() {
    if (!sb || !sbUser || !navigator.onLine) return;
    var now = Date.now();
    sb.from('scheduled_notifications').select('id,title,body,notify_at,sent')
      .eq('user_id', sbUser.id).eq('sent', false)
      .lte('notify_at', new Date(now - 45000).toISOString())
      .gte('notify_at', new Date(now - 15 * 60000).toISOString())
      .then(function (r) {
        if (r.error || !r.data) return;
        var fired = firedIds();
        r.data.forEach(function (row) {
          if (fired.indexOf(row.id) !== -1) return;
          markFired(row.id);
          loudSound();
          loudNotification(row.title || '🔔 Υπενθύμιση', row.body || 'Έχεις μια υπενθύμιση, Νικολέτα!');
        });
      }).catch(function () {});
  }
  import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.0/+esm').then(function (m) {
    sb = m.createClient(SUPABASE_URL, SUPABASE_KEY);
    return sb.auth.getUser();
  }).then(function (r) {
    sbUser = r && r.data ? r.data.user : null;
    if (sbUser) { synced(); checkDue(); setInterval(checkDue, 20000); }
    else msg('☁️ Συνδέσου για συγχρονισμό σε όλες τις συσκευές');
  }).catch(function () {});
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') { checkDue(); if (navigator.onLine && sbUser) synced(); }
  });
})();
