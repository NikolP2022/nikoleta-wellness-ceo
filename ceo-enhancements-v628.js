/* CEO v628: αντίθεση κουμπιού «Εκτύπωση ημέρας» + αφιέρωση κάτω από φωτογραφία ιδρυτή.
   Μόνο εμφάνιση. Δεν αλλάζει login, Supabase ή δεδομένα. */
(function () {
  'use strict';
  if (window.__nwceoV628) return;
  window.__nwceoV628 = true;

  var st = document.createElement('style');
  st.id = 'nwceo-v628-style';
  st.textContent = [
    /* Το κουμπί ήταν κρεμ με αχνά χρυσά γράμματα — τώρα σκούρο πράσινο, έντονα κρεμ-χρυσά γράμματα */
    '#nwceo-secretary-today .nwceo-sec-actions button.nwceo-sec-print{background:linear-gradient(135deg,#14532d,#1d6b3a)!important;color:#ffe9a8!important;border:2px solid #ffd84d!important;font-weight:900!important;text-shadow:0 1px 3px rgba(0,0,0,.6)!important;opacity:1!important}',
    '.nwceo-print-mini{background:#14532d!important;color:#ffe9a8!important;border:1.5px solid #ffd84d!important;font-weight:900!important;opacity:1!important}',
    /* Αφιέρωση δύο λέξεων κάτω από τη φωτογραφία του ιδρυτή */
    '.nwceo-founder-dedication{display:block!important;grid-column:1/-1!important;width:100%!important;text-align:center!important;margin:2px 0 12px!important;padding:4px 8px!important;color:#ffd84d!important;font-family:Georgia,"Times New Roman",serif!important;font-style:italic!important;font-size:clamp(22px,6vw,34px)!important;font-weight:900!important;letter-spacing:.02em!important;text-shadow:0 2px 8px rgba(0,0,0,.65),0 0 16px rgba(255,183,0,.35)!important;background:transparent!important;border:none!important}',
    '@media print{.nwceo-founder-dedication{color:#8a6500!important;text-shadow:none!important}}'
  ].join('\n');
  document.head.appendChild(st);

  var observer = null, scheduled = false;
  function apply() {
    document.querySelectorAll('.nwceo-founder-card').forEach(function (card) {
      var next = card.nextElementSibling;
      if (next && next.classList.contains('nwceo-founder-dedication')) return;
      var d = document.createElement('div');
      d.className = 'nwceo-founder-dedication';
      d.textContent = 'Ευχαριστούμε, Mark';
      card.after(d);
    });
  }
  function tick() {
    scheduled = false;
    if (observer) observer.disconnect();
    try { apply(); } catch (e) {}
    if (observer && document.documentElement) observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  function schedule() { if (scheduled) return; scheduled = true; requestAnimationFrame(tick); }
  observer = new MutationObserver(schedule);
  tick();
  window.addEventListener('hashchange', schedule);
})();
