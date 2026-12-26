/* CEO v630: τακτοποίηση μενού (εγκρίθηκε από τη Nikoleta 26/12/2026)
   - Κάτω μενού μόνο: Αρχική / Ραντεβού / Πελάτες / Περισσότερα
   - «Περισσότερα» (πλαϊνό μενού) με όλα, ομαδοποιημένα και με ίδια ονόματα παντού:
     Έτοιμα Μηνύματα, Παραγγελίες, Συνεργάτες, Στόχοι, Tanita / Μετρήσεις,
     Εκτυπώσεις, Planner, Follow-ups, Ταξίδια, Εκπαιδεύσεις (+ ό,τι ήδη υπήρχε)
   - Αρχική χωρίς διπλά κουμπιά: η γραμματέας κρατά μόνο «Εκτύπωση ημέρας»,
     μία καθαρή σειρά «Γρήγορες Ενέργειες» μένει.
   Μόνο πλοήγηση/εμφάνιση. Δεν αλλάζει login, Supabase, δεδομένα,
   συγχρονισμό, ήχους, εκτύπωση, background ή χρυσά. Καμία λειτουργία δεν χάνεται:
   τα υπάρχοντα κουμπιά του μενού μετακινούνται, δεν διαγράφονται. */
(function () {
  'use strict';
  if (window.__nwceoV630) return;
  window.__nwceoV630 = true;

  var HUBS = {
    'more-orders': {
      title: '🛒 Παραγγελίες',
      body: 'Οι παραγγελίες κάθε πελάτη βρίσκονται μέσα στον φάκελό του, στην ενότητα «🛒 Παραγγελίες», μαζί με όλο το ιστορικό του.',
      links: [['👥 Πελάτες', 'clients'], ['📅 Ραντεβού', 'appointments']]
    },
    'more-planner': {
      title: '🗓️ Planner',
      body: 'Το Planner σου είναι στην Αρχική: οι 3 προτεραιότητες της ημέρας και το ημερήσιο πρόγραμμα με όλες τις ώρες.',
      links: [['⌂ Αρχική', 'home'], ['📅 Ραντεβού', 'appointments']]
    },
    'more-goals': {
      title: '🎯 Στόχοι',
      body: 'Οι στόχοι της ημέρας είναι στην Αρχική. Οι στόχοι και η επόμενη βαθμίδα κάθε συνεργάτη είναι στον φάκελό του.',
      links: [['⌂ Αρχική', 'home'], ['🤝 Συνεργάτες', 'partners']]
    },
    'more-print': {
      title: '🖨️ Εκτυπώσεις',
      body: 'Σε κάθε σελίδα υπάρχει κουμπί «🖨️ Εκτύπωση» κάτω δεξιά, και μικρό κουμπί εκτύπωσης σε κάθε κάρτα. Πήγαινε στη σελίδα που θέλεις και πάτησέ το.',
      links: [['⌂ Αρχική', 'home'], ['👥 Πελάτες', 'clients'], ['📅 Ραντεβού', 'appointments'], ['💌 Έτοιμα Μηνύματα', 'message-library']]
    }
  };

  function route() {
    return (location.hash || '').replace('#', '').split('/')[0] || 'home';
  }

  /* ---------- Στυλ μόνο για τίτλους ομάδων στο μενού ---------- */
  function injectStyle() {
    if (document.getElementById('nwceo-v630-style')) return;
    var st = document.createElement('style');
    st.id = 'nwceo-v630-style';
    st.textContent =
      '.drawer .nwceo-menu-group{margin:16px 12px 4px;font-size:12px;font-weight:900;letter-spacing:1.5px;color:#ffd84d;text-transform:uppercase}' +
      '.bottom button.nwceo-active{color:#ffd84d!important;font-weight:900}';
    document.head.appendChild(st);
  }

  /* ---------- Κάτω μενού: μόνο 4, Ραντεβού = λίστα ραντεβού ---------- */
  function bottom() {
    var nav = document.querySelector('.bottom');
    if (!nav) return;
    var keep = [];
    nav.querySelectorAll('button').forEach(function (b) {
      var go = b.dataset.go || '';
      if (go === 'home' || go === 'clients' || b.id === 'quickAdd' || b.id === 'mo') keep.push(b);
      else b.style.display = 'none';
    });
    var order = { home: 1, quickAdd: 2, clients: 3, mo: 4 };
    keep.forEach(function (b) {
      b.style.display = '';
      b.style.order = order[b.id === 'quickAdd' || b.id === 'mo' ? b.id : b.dataset.go] || 9;
    });
    var q = document.getElementById('quickAdd');
    if (q) q.setAttribute('aria-label', 'Ραντεβού');
    if (!nav.dataset.nwceo630) {
      nav.dataset.nwceo630 = '1';
      nav.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('#quickAdd')) {
          e.preventDefault();
          e.stopPropagation();
          location.hash = '#appointments';
        }
      }, true);
    }
    var r = route();
    keep.forEach(function (b) {
      var mine = (b.dataset.go === r) || (b.id === 'quickAdd' && r === 'appointments');
      b.classList.toggle('nwceo-active', !!mine);
    });
  }

  /* ---------- «Περισσότερα»: όλα καθαρά, ομαδοποιημένα ---------- */
  var GROUPS = [
    ['Η δουλειά μου', [
      ['message-library', '💌 Έτοιμα Μηνύματα'],
      ['more-orders', '🛒 Παραγγελίες'],
      ['partners', '🤝 Συνεργάτες'],
      ['more-goals', '🎯 Στόχοι'],
      ['tanita', '⚖️ Tanita / Μετρήσεις']
    ]],
    ['Η μέρα μου', [
      ['more-planner', '🗓️ Planner'],
      ['followups', '📞 Follow-ups'],
      ['appointments', '📅 Ραντεβού'],
      ['clients', '👥 Πελάτες'],
      ['trips', '✈️ Ταξίδια'],
      ['training', '🎓 Εκπαιδεύσεις']
    ]],
    ['Εργαλεία', [
      ['more-print', '🖨️ Εκτυπώσεις'],
      ['home', '⌂ Αρχική']
    ]]
  ];

  function drawer() {
    var dr = document.getElementById('dr') || document.querySelector('.drawer');
    if (!dr || dr.dataset.nwceo630 === '1') return;
    var existing = {};
    dr.querySelectorAll('button[data-go]').forEach(function (b) {
      if (!existing[b.dataset.go]) existing[b.dataset.go] = b;
    });
    var close = dr.querySelector('.close');
    var title = dr.querySelector('h2');
    var used = {};
    var frag = document.createDocumentFragment();
    GROUPS.forEach(function (g) {
      var h = document.createElement('div');
      h.className = 'nwceo-menu-group';
      h.textContent = g[0];
      frag.appendChild(h);
      g[1].forEach(function (item) {
        var go = item[0], label = item[1];
        var b = existing[go];
        if (!b) {
          b = document.createElement('button');
          b.type = 'button';
          b.dataset.go = go;
          b.addEventListener('click', function () {
            location.hash = '#' + go;
            dr.classList.remove('open');
          });
        }
        b.textContent = label;
        used[go] = true;
        frag.appendChild(b);
      });
    });
    /* Ό,τι άλλο υπήρχε στο μενού μένει, κάτω από «Ρυθμίσεις» — τίποτα δεν χάνεται */
    var rest = [];
    dr.querySelectorAll('button').forEach(function (b) {
      if (b === close) return;
      if (b.dataset.go && used[b.dataset.go]) return;
      rest.push(b);
    });
    if (rest.length) {
      var h2 = document.createElement('div');
      h2.className = 'nwceo-menu-group';
      h2.textContent = 'Ρυθμίσεις';
      frag.appendChild(h2);
      rest.forEach(function (b) { frag.appendChild(b); });
    }
    if (title) title.after(frag);
    else dr.appendChild(frag);
    if (close) dr.appendChild(close);
    dr.dataset.nwceo630 = '1';
  }

  /* ---------- Αρχική: χωρίς διπλά κουμπιά ---------- */
  function homeDedupe() {
    if (route() !== 'home') return;
    var sec = document.getElementById('nwceo-secretary-today');
    if (sec) {
      sec.querySelectorAll('.nwceo-sec-actions button[data-go]').forEach(function (b) {
        b.remove();
      });
    }
  }

  /* ---------- Σελίδες-οδηγοί για Παραγγελίες / Planner / Στόχοι / Εκτυπώσεις ---------- */
  function hub() {
    var r = route();
    var hubDef = HUBS[r];
    if (!hubDef) return;
    var view = document.getElementById('view');
    if (!view || view.dataset.nwceo630hub === r) return;
    view.dataset.nwceo630hub = r;
    view.innerHTML =
      '<section class="page"><div class="dashboard-section-title"><b>' + hubDef.title + '</b></div>' +
      '<section class="dashboard-panel" style="padding:20px"><p style="font-size:1.05rem;line-height:1.6">' + hubDef.body + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">' +
      hubDef.links.map(function (l) {
        return '<button type="button" class="primary" data-hub-go="' + l[1] + '">' + l[0] + '</button>';
      }).join('') +
      '</div></section></section>';
    view.querySelectorAll('[data-hub-go]').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#' + b.dataset.hubGo; });
    });
  }

  function clearHubMark() {
    var view = document.getElementById('view');
    if (view && !HUBS[route()]) delete view.dataset.nwceo630hub;
  }

  var scheduled = false;
  var observer = null;
  function install() {
    scheduled = false;
    if (observer) observer.disconnect();
    try {
      injectStyle();
      bottom();
      drawer();
      homeDedupe();
      clearHubMark();
      hub();
    } catch (e) {}
    if (observer) {
      var app = document.getElementById('app') || document.body;
      observer.observe(app, { childList: true, subtree: true });
    }
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(install, 200);
  }

  function start() {
    observer = new MutationObserver(schedule);
    install();
    window.addEventListener('hashchange', schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
