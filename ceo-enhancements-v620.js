/* Nikoleta Wellness CEO v620 — Έξυπνη γραμματέας + Εκτύπωση παντού
   Μόνο εμφάνιση/βοήθεια από πάνω. Δεν αλλάζει login, Supabase, δεδομένα, συγχρονισμό ή ήχους.
   - Κέντρο «Σήμερα» στην αρχική: προτεραιότητες, εκκρεμότητες, γρήγορες διαδρομές.
   - Κουμπί εκτύπωσης σταθερό σε ΚΑΘΕ σελίδα + μικρό κουμπί σε κάθε κάρτα/ενότητα/λίστα.
   - Εκτύπωση A4 πράσινο-χρυσό, χωρίς μενού. */
(function () {
  'use strict';
  if (window.__nwceoV620) return;
  window.__nwceoV620 = true;

  var STYLE_ID = 'nwceo-v620-style';
  var PRINT_ID = 'nwceo-print-area';
  var FAB_ID = 'nwceo-print-fab';
  var SECRETARY_ID = 'nwceo-secretary-today';

  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function todayLabel() {
    try {
      return new Date().toLocaleDateString('el-GR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return todayKey(); }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function route() {
    return (location.hash || '').replace('#', '').split('/')[0] || 'home';
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + FAB_ID + '{position:fixed;right:14px;bottom:92px;z-index:9998;background:linear-gradient(135deg,#1d4d26,#2e7d3b);color:#fff;border:2px solid #c8a45b;border-radius:999px;padding:12px 18px;font-size:1rem;font-weight:700;box-shadow:0 8px 24px rgba(20,60,30,.35);cursor:pointer}',
      '#' + FAB_ID + ':active{transform:scale(.97)}',
      '.nwceo-print-mini{margin:6px 0 6px auto;display:inline-flex;align-items:center;gap:6px;background:#fff8ea;color:#1d4d26;border:1.5px solid #c8a45b;border-radius:999px;padding:7px 14px;font-size:.92rem;font-weight:700;cursor:pointer}',
      '#' + SECRETARY_ID + '{background:linear-gradient(160deg,#fffdf6,#f3f8ee);border:1.5px solid #d9c58f;border-top:5px solid #c8a45b;border-radius:20px;padding:18px;margin:14px 0;box-shadow:0 6px 20px rgba(20,60,30,.10)}',
      '#' + SECRETARY_ID + ' h3{margin:0 0 4px;color:#153f20;font-size:1.25rem}',
      '#' + SECRETARY_ID + ' .nwceo-sec-sub{color:#6b7a6e;margin:0 0 12px;font-size:.95rem;text-transform:capitalize}',
      '#' + SECRETARY_ID + ' ul{margin:0 0 12px;padding-left:20px;color:#24382a;line-height:1.55}',
      '#' + SECRETARY_ID + ' .nwceo-sec-actions{display:flex;flex-wrap:wrap;gap:8px}',
      '#' + SECRETARY_ID + ' .nwceo-sec-actions button{background:#1d4d26;color:#fff;border:1.5px solid #c8a45b;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer}',
      '#' + SECRETARY_ID + ' .nwceo-sec-actions button.nwceo-sec-print{background:#fff8ea;color:#1d4d26}',
      '#' + PRINT_ID + '{display:none}',
      '@media print{',
      '  @page{size:A4;margin:14mm}',
      '  body>*{display:none!important}',
      '  #' + PRINT_ID + '{display:block!important;color:#1c2b20;font-family:Georgia,"Times New Roman",serif;font-size:12pt;line-height:1.5}',
      '  #' + PRINT_ID + ' .nwceo-print-head{border-bottom:3px solid #c8a45b;padding-bottom:10px;margin-bottom:16px;text-align:center}',
      '  #' + PRINT_ID + ' .nwceo-print-head .nwceo-print-brand{color:#1d4d26;font-size:20pt;font-weight:700;letter-spacing:2px}',
      '  #' + PRINT_ID + ' .nwceo-print-head .nwceo-print-sub{color:#8a6d2f;font-size:10pt;letter-spacing:3px;text-transform:uppercase}',
      '  #' + PRINT_ID + ' .nwceo-print-head .nwceo-print-date{color:#555;font-size:10pt;margin-top:6px;text-transform:capitalize}',
      '  #' + PRINT_ID + ' h1,#' + PRINT_ID + ' h2,#' + PRINT_ID + ' h3{color:#153f20}',
      '  #' + PRINT_ID + ' .item,#' + PRINT_ID + ' .card,#' + PRINT_ID + ' section{border:1px solid #d9c58f;border-radius:10px;padding:12px 14px;margin:0 0 10px;page-break-inside:avoid;background:#fff}',
      '  #' + PRINT_ID + ' button,#' + PRINT_ID + ' .nwceo-print-mini,#' + PRINT_ID + ' input[type=file]{display:none!important}',
      '  #' + PRINT_ID + ' input,#' + PRINT_ID + ' select,#' + PRINT_ID + ' textarea{border:none;border-bottom:1px dotted #999;font:inherit;color:inherit;background:transparent;width:auto}',
      '  #' + PRINT_ID + ' .nwceo-print-foot{border-top:2px solid #c8a45b;margin-top:18px;padding-top:8px;text-align:center;color:#8a6d2f;font-size:9.5pt}',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- Εκτύπωση ---------- */
  function cleanClone(node) {
    var clone = node.cloneNode(true);
    clone.querySelectorAll('button,.nwceo-print-mini,#' + FAB_ID + ',.bottom,.drawer,.top,script,style').forEach(function (el) { el.remove(); });
    // Τιμές πεδίων ως κείμενο, για να φαίνονται στο χαρτί
    var origFields = node.querySelectorAll('input,select,textarea');
    var cloneFields = clone.querySelectorAll('input,select,textarea');
    origFields.forEach(function (f, i) {
      var cf = cloneFields[i];
      if (!cf) return;
      var val = '';
      if (f.type === 'checkbox') val = f.checked ? '☑' : '☐';
      else if (f.tagName === 'SELECT') val = f.options[f.selectedIndex] ? f.options[f.selectedIndex].text : '';
      else val = f.value || f.placeholder || '';
      var span = document.createElement('span');
      span.textContent = val;
      cf.replaceWith(span);
    });
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    return clone;
  }

  function printNode(node, title) {
    if (!node) node = document.querySelector('.page') || document.getElementById('app');
    if (!node) return;
    var area = document.getElementById(PRINT_ID);
    if (!area) {
      area = document.createElement('div');
      area.id = PRINT_ID;
      document.body.appendChild(area);
    }
    area.innerHTML =
      '<div class="nwceo-print-head">' +
      '<div class="nwceo-print-brand">🌿 HEALTHY LIFE</div>' +
      '<div class="nwceo-print-sub">Nutrition • Balance • Wellness</div>' +
      '<div class="nwceo-print-date">' + esc(todayLabel()) + (title ? ' — ' + esc(title) : '') + '</div>' +
      '</div>';
    area.appendChild(cleanClone(node));
    var foot = document.createElement('div');
    foot.className = 'nwceo-print-foot';
    foot.textContent = 'Healthy Life by Nikoleta • Nikoleta Wellness CEO';
    area.appendChild(foot);
    setTimeout(function () { window.print(); }, 60);
  }

  function pageTitle() {
    var h = document.querySelector('.page h1,.page h2,.hero h1');
    if (h && h.textContent.trim()) return h.textContent.trim().slice(0, 80);
    var names = { home: 'Αρχική', appointments: 'Ραντεβού', clients: 'Πελάτες', partners: 'Συνεργάτες', followups: 'Follow-ups', planner: 'Planner', tanita: 'Tanita / Μετρήσεις', orders: 'Παραγγελίες', 'message-library': 'Έτοιμα Μηνύματα' };
    return names[route()] || 'Nikoleta Wellness CEO';
  }

  function ensureFab() {
    if (document.getElementById(FAB_ID)) return;
    var b = document.createElement('button');
    b.id = FAB_ID;
    b.type = 'button';
    b.textContent = '🖨️ Εκτύπωση';
    b.setAttribute('aria-label', 'Εκτύπωση αυτής της σελίδας');
    b.addEventListener('click', function () {
      printNode(document.querySelector('.page') || document.getElementById('app'), pageTitle());
    });
    document.body.appendChild(b);
  }

  /* Μικρό κουμπί εκτύπωσης σε κάθε κάρτα / ενότητα / λίστα */
  function addMiniButtons() {
    var targets = document.querySelectorAll('.page .item,.page .card,.page section,.page .dashboard-panel,.page .list');
    targets.forEach(function (el) {
      if (el.dataset.nwceoPrint === '1') return;
      if (el.closest('#' + SECRETARY_ID)) return;
      if ((el.textContent || '').trim().length < 3) return;
      el.dataset.nwceoPrint = '1';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'nwceo-print-mini';
      b.textContent = '🖨️ Εκτύπωση';
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var h = el.querySelector('h1,h2,h3,b');
        printNode(el, h ? h.textContent.trim().slice(0, 80) : pageTitle());
      });
      el.insertBefore(b, el.firstChild);
    });
  }

  /* ---------- Έξυπνη γραμματέας: «Σήμερα» ---------- */
  function loadPriorities() {
    try {
      var raw = localStorage.getItem('nwceo_priorities_' + todayKey());
      if (raw) return JSON.parse(raw) || [];
    } catch (e) {}
    return [];
  }

  function secretaryLines() {
    var lines = [];
    var pri = loadPriorities().filter(function (p) { return p && (p.text || '').trim(); });
    if (pri.length) {
      pri.forEach(function (p) {
        lines.push((p.done ? '✅ ' : '⭐ ') + esc(p.text) + (p.time ? ' — ώρα ' + esc(p.time) : ''));
      });
    } else {
      lines.push('⭐ Δεν έχεις γράψει ακόμα τις 3 προτεραιότητες της ημέρας.');
    }
    // Αριθμοί από τις κάρτες της αρχικής, όπως φαίνονται στην οθόνη
    document.querySelectorAll('.dashboard-mini-stat,.card').forEach(function (c) {
      var t = (c.textContent || '').replace(/\s+/g, ' ').trim();
      if (/Ραντεβού|Πελάτες|Tanita|Παραγγελίες/.test(t) && /\d/.test(t) && t.length < 90) {
        lines.push('📌 ' + esc(t));
      }
    });
    lines.push('📞 Έλεγξε τα Follow-ups σου για όποιον περιμένει απάντηση.');
    lines.push('🎂 Αν κάποιος πελάτης έχει γενέθλια/γιορτή, στείλε ευχές από τα Έτοιμα Μηνύματα.');
    lines.push('🛒 Αν κάποιος πλησιάζει να τελειώσει προϊόν, θύμισέ του την επαναπαραγγελία.');
    return lines;
  }

  function ensureSecretary() {
    if (route() !== 'home') return;
    var page = document.querySelector('.page');
    if (!page || document.getElementById(SECRETARY_ID)) return;
    var box = document.createElement('section');
    box.id = SECRETARY_ID;
    box.innerHTML =
      '<h3>🗓️ Η γραμματέας σου — Σήμερα</h3>' +
      '<p class="nwceo-sec-sub">' + esc(todayLabel()) + '</p>' +
      '<ul>' + secretaryLines().map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
      '<div class="nwceo-sec-actions">' +
      '<button type="button" data-go="appointments">📅 Ραντεβού</button>' +
      '<button type="button" data-go="followups">📞 Follow-ups</button>' +
      '<button type="button" data-go="clients">👥 Πελάτες</button>' +
      '<button type="button" data-go="orders">🛒 Παραγγελίες</button>' +
      '<button type="button" data-go="message-library">✉️ Μηνύματα</button>' +
      '<button type="button" class="nwceo-sec-print">🖨️ Εκτύπωση ημέρας</button>' +
      '</div>';
    box.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#' + b.dataset.go; });
    });
    box.querySelector('.nwceo-sec-print').addEventListener('click', function () {
      printNode(box, 'Σήμερα — ' + todayLabel());
    });
    var anchor = page.querySelector('.dashboard-greeting') || page.firstChild;
    if (anchor && anchor.parentNode === page) page.insertBefore(box, anchor.nextSibling);
    else page.insertBefore(box, page.firstChild);
  }

  /* ---------- Εγκατάσταση χωρίς τρεμόπαιγμα ---------- */
  var scheduled = false;
  var observer = null;
  function install() {
    scheduled = false;
    if (observer) observer.disconnect();
    try {
      injectStyle();
      ensureFab();
      ensureSecretary();
      addMiniButtons();
    } catch (e) {}
    if (observer) {
      var app = document.getElementById('app') || document.body;
      observer.observe(app, { childList: true, subtree: true });
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(install, 250);
  }

  function start() {
    observer = new MutationObserver(schedule);
    install();
    window.addEventListener('hashchange', schedule);
    // Ανανέωση γραμματέα κάθε 5 λεπτά, αν είναι στην αρχική
    setInterval(function () {
      var old = document.getElementById(SECRETARY_ID);
      if (old && route() === 'home') { old.remove(); schedule(); }
    }, 5 * 60 * 1000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
