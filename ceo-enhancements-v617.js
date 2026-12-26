/* Nikoleta Wellness CEO — v617 (2026-12-26)
   Διόρθωση responsive κινητού: κείμενα έσπαγαν γράμμα-γράμμα σε
   στενές στήλες (Πλήρη προσωπικά στοιχεία, Σύνοψη φακέλου, Νέα
   καταχώρηση μηνύματος) επειδή το v615 έκανε ΟΛΑ τα .item flex,
   οπότε κάθε παιδί γινόταν στενή στήλη. Τώρα: .item block, flex
   μόνο στις κάρτες λίστας με avatar. Στήλες 1 σε κινητό / 2 σε
   μεγαλύτερη οθόνη, φόρμες κάθετες, κουμπιά γρήγορων ενεργειών
   χωρίς επικάλυψη emoji. Δεν αγγίζει login, Supabase, δεδομένα,
   συγχρονισμό ή ήχους. Επιστροφή: αφαίρεσε γραμμή v617. */
(function(){'use strict';
var css=[
'*{box-sizing:border-box}',
'html,body{overflow-x:hidden!important;max-width:100vw}',
'body{word-break:normal!important;overflow-wrap:break-word}',
'.page{max-width:430px!important;margin:0 auto!important;padding-left:14px!important;padding-right:14px!important}',
/* Κάρτες περιεχομένου: κάθετα, όχι στήλες */
'.item{display:block!important;min-height:0!important;padding:16px!important;margin:10px 0!important;overflow:visible!important}',
'.item:has(>.hl-avatar){display:flex!important;align-items:center!important;gap:10px!important}',
'.item>*{min-width:0!important;max-width:100%!important}',
'.item>b{display:block!important;margin-bottom:8px!important;line-height:1.35!important;word-break:normal!important;overflow-wrap:break-word!important}',
'.item .muted,.item p,.item small,.item div:not(.actions){display:block!important;line-height:1.55!important;word-break:normal!important;overflow-wrap:break-word!important;margin:6px 0!important}',
'.item .notice{display:block!important;width:100%!important;margin:10px 0 0!important;line-height:1.55!important;word-break:normal!important;overflow-wrap:break-word!important}',
/* Πλέγματα: 1 στήλη κινητό, 2 από 640px */
'.grid{display:grid!important;grid-template-columns:1fr!important;gap:12px!important;margin-top:14px!important}',
'.grid>*{min-width:0!important}',
'@media(min-width:640px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.page{max-width:760px!important}}',
'.dashboard-main-grid,.dashboard-bottom-grid{grid-template-columns:1fr!important}',
'.dashboard-goals{grid-template-columns:repeat(2,minmax(0,1fr))!important}',
'@media(min-width:640px){.dashboard-goals{grid-template-columns:repeat(5,minmax(0,1fr))!important}}',
/* Φόρμες κάθετες πλήρους πλάτους */
'label{display:block!important;width:100%!important;margin:12px 0 0!important;line-height:1.4!important}',
'input,select,textarea{display:block!important;width:100%!important;max-width:100%!important;margin-top:6px!important;min-height:46px}',
'textarea{min-height:110px}',
'.actions{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin-top:14px!important}',
'.actions button{flex:1 1 140px!important;min-width:0!important;white-space:normal!important;line-height:1.3!important;padding:11px 10px!important}',
'.bar{display:flex!important;flex-wrap:wrap!important;gap:8px!important;align-items:center!important}',
'.bar button{flex:1 1 auto!important;min-width:0!important;white-space:normal!important;line-height:1.3!important}',
/* Γρήγορες ενέργειες Planner/Πελάτες/Ραντεβού/Μηνύματα: emoji πάνω, κείμενο κάτω, χωρίς επικάλυψη */
'#nwceo-quick{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin:12px 0!important}',
'#nwceo-quick button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;min-width:0!important;min-height:64px!important;padding:10px 2px!important;font-size:11.5px!important;line-height:1.25!important;white-space:normal!important;overflow:hidden!important}',
'#nwceo-quick button span{display:block!important;font-size:20px!important;line-height:1!important;margin:0!important;height:22px!important}',
'#nwceo-quick button span svg{width:20px;height:20px;display:block}',
'#nwceo-daybar{flex-wrap:wrap!important;line-height:1.45!important}',
'#hl-stats{grid-template-columns:1fr 1fr!important}',
'#hl-stats button{min-width:0!important}',
'.hero h1{word-break:normal!important;overflow-wrap:break-word!important;line-height:1.25!important}',
'.list{display:grid!important;grid-template-columns:1fr!important;gap:10px!important}',
'.card,.dashboard-panel,.notice,.message-entry,.client-history-entry,.dashboard-goal{display:block!important;min-width:0!important;word-break:normal!important;overflow-wrap:break-word!important}',
'.card>* ,.dashboard-panel>*{min-width:0!important;max-width:100%!important}',
'input[type=checkbox],input[type=radio]{width:26px!important;height:26px!important;min-height:0!important;flex:0 0 auto!important;margin:0!important}',
'.nwceo-prio-row{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important}',
'.nwceo-prio-row input[type=text]{flex:1 1 150px!important;width:auto!important;min-width:0!important}',
'.nwceo-prio-row input[type=time]{flex:0 1 132px!important;width:auto!important;min-width:0!important}',
'#nwceo-priorities{padding:16px!important;overflow:hidden!important}',
'.weekly-scroll{overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;max-width:100%!important}',
'.weekly-head,.daily-legend,.weekly-legend{flex-wrap:wrap!important}',
'.daily-hour-row{grid-template-columns:58px minmax(0,1fr)!important}',
'.daily-event-card{flex-wrap:wrap!important;min-width:0!important}',
'.drawer{width:min(300px,86vw)!important;max-width:86vw!important;overflow-y:auto!important;padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}',
'.bottom{height:calc(66px + env(safe-area-inset-bottom))!important}',
'.bottom button{min-width:0!important;overflow:hidden!important}',
'.top{max-width:100vw!important}',
'.loginbox{width:min(460px,100%)!important}',
'.partner-rank-row{display:block!important}',
'.partner-rank-row input{width:100%!important}',
'.dashboard-event,.dashboard-mini-stat{flex-wrap:wrap!important;min-width:0!important}',
'.head{flex-wrap:wrap!important}',
'img,svg,video{max-width:100%!important;height:auto}',
'button{max-width:100%!important;word-break:normal!important;overflow-wrap:break-word!important}',
'h1,h2,h3,b,small,span,div,p{word-break:normal!important}',
'.modal .box{width:min(720px,100%)!important;max-height:92dvh!important;overflow:auto!important}'
].join('\n');
var s=document.createElement('style');s.id='hl-v617';s.textContent=css;
(document.head||document.documentElement).appendChild(s);
})();
