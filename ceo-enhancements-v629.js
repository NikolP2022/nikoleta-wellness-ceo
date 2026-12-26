/* CEO v629: αφαίρεση Follow-up / Ημερολόγιο μόνο κάτω από την αφιέρωση ιδρυτή.
   Μόνο εμφάνιση σε αυτή την ενότητα. Δεν αλλάζει login, Supabase ή δεδομένα. */
(function () {
  'use strict';
  if (window.__nwceoV629) return;
  window.__nwceoV629 = true;

  var st = document.createElement('style');
  st.id = 'nwceo-v629-style';
  st.textContent = '.weekly-legend.daily-legend .followup,.weekly-legend.daily-legend .calendar{display:none!important}';
  document.head.appendChild(st);
})();
