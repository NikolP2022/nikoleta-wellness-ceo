/* Nikoleta Wellness CEO — v616 (2026-12-26)
   Διόρθωση: κουμπιά/κείμενα στο κάτω μέρος κρύβονταν πίσω από το
   κάτω μενού (π.χ. κάτω από το ημερολόγιο Planner).
   Ασφαλές padding-bottom σε όλες τις σελίδες: περιεχόμενο πάντα
   πάνω από το κάτω μενού (66px + safe-area), με άνετο περιθώριο.
   Δεν αγγίζει login, Supabase, δεδομένα, συγχρονισμό ή ήχους.
   Για επιστροφή: αφαίρεσε τη γραμμή v616 από το v605.html. */
(function(){'use strict';
var css=[
'html{scroll-padding-bottom:calc(132px + env(safe-area-inset-bottom))!important}',
'body{padding-bottom:calc(104px + env(safe-area-inset-bottom))!important}',
'body::after{content:"";display:block;height:calc(28px + env(safe-area-inset-bottom))}',
'.page,main,#app,.content,.screen,.view,.planner,.calendar-wrap{padding-bottom:calc(132px + env(safe-area-inset-bottom))!important}',
'.page>*:last-child,main>*:last-child{margin-bottom:calc(24px + env(safe-area-inset-bottom))!important}'
].join('\n');
var s=document.createElement('style');s.id='hl-v616';s.textContent=css;
(document.head||document.documentElement).appendChild(s);
})();
