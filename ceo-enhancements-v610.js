/* Nikoleta Wellness CEO — βελτιώσεις εμφάνισης v610 (2026-12-26) — διόρθωση v609: κείμενα πλαϊνού μενού ορατά
   Μόνο εμφάνιση + γρήγορες ενέργειες. Δεν αγγίζει login, Supabase,
   συγχρονισμό (v608) ή ήχους. Φορτώνεται ΜΕΤΑ το v608.
   Για επιστροφή: άλλαξε στο v605.html το v610 σε v609. */
(function(){'use strict';
var css=[
':root{--nw-green:#153f20;--nw-green2:#245b2b;--nw-gold:#c8a45b;--nw-cream:#fbf7ee;--nw-ink:#25362c}',
'body{background:linear-gradient(180deg,#f3efe3,#fbf7ee 240px)!important;color:var(--nw-ink)}',
'.top{background:linear-gradient(120deg,#12351b,#245b2b 60%,#2f6b35)!important;border-bottom:3px solid var(--nw-gold);box-shadow:0 6px 20px #153f2033}',
'.brand b{color:#fff!important;letter-spacing:.02em}.brand small{color:#e9d9ae!important}',
'.menu{background:#ffffff22!important;color:#fff!important;border:1px solid #c8a45b88;border-radius:14px}',
'.page{max-width:980px;margin:0 auto}',
'.hero,.dashboard-greeting{background:linear-gradient(135deg,#153f20,#245b2b 55%,#3a7a3f)!important;color:#fff!important;border:1px solid var(--nw-gold);border-radius:24px!important;box-shadow:0 14px 34px #153f2038;padding:26px!important}',
'.hero h1,.dashboard-greeting h2{color:#fff!important}.hero p,.dashboard-greeting p{color:#f0e6c8!important}',
'.card,.dashboard-panel,.item{background:#fff!important;border:1px solid #e8e2d7!important;border-radius:20px!important;box-shadow:0 8px 24px #1e39200f}',
'.card{border-top:4px solid var(--nw-gold)!important}',
'.dashboard-goal{background:linear-gradient(180deg,#fff,#fbf7ee)!important;border:1px solid #e3d5ae!important;border-radius:20px!important;box-shadow:0 8px 20px #1e392012}',
'.dashboard-goal small{color:var(--nw-green2)!important}',
'.dashboard-section-title,h3{color:var(--nw-green)!important;letter-spacing:.03em}',
'.primary{background:linear-gradient(120deg,#245b2b,#2f6b35)!important;color:#fff!important;border-radius:14px!important;box-shadow:0 8px 18px #245b2b33}',
'.gold{background:linear-gradient(120deg,#b8934a,#d9bc7a)!important;color:#2c2107!important;border-radius:14px!important;font-weight:800}',
'.ghost{border:1.5px solid var(--nw-gold)!important;border-radius:14px!important;color:var(--nw-green)!important;background:#fff!important}',
'input,select,textarea{border-radius:14px!important;border:1.5px solid #ddd2b8!important;background:#fffdf7!important;color:#25362c!important}',
'.card,.dashboard-panel,.item,.dashboard-goal{color:#25362c!important}',
'label{color:#25362c!important}',
'input:focus,select:focus,textarea:focus{outline:2px solid var(--nw-gold);border-color:var(--nw-gold)!important}',
'.bottom{background:linear-gradient(180deg,#1b4a26,#12351b)!important;border-top:3px solid var(--nw-gold);height:78px!important;box-shadow:0 -8px 24px #153f2033;padding-bottom:env(safe-area-inset-bottom)}',
'.bottom button{color:#dfe9dc!important;border-radius:16px;margin:6px 2px}',
'.bottom button.active,.bottom button[aria-current]{background:#c8a45b!important;color:#153f20!important;font-weight:800}',
'.bottom small{font-weight:700}',
'.drawer{background:linear-gradient(180deg,#153f20,#245b2b)!important}',
'.drawer button{background:#fff!important;color:#153f20!important;font-weight:700;border:1px solid #e3d5ae!important;border-radius:16px!important;margin:6px 10px;text-align:left;box-shadow:0 4px 14px #00000022}',
'.drawer button *{color:#153f20!important}',
'.drawer .x,.drawer button:first-child{background:#f3e5c3!important;color:#7a5a17!important}',
'#nwceo-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0}',
'#nwceo-quick button{background:#fff;border:1px solid #e3d5ae;border-top:4px solid var(--nw-gold);border-radius:18px;padding:14px 6px;font-size:.98rem;font-weight:800;color:var(--nw-green);box-shadow:0 8px 20px #1e392010;cursor:pointer}',
'#nwceo-quick button span{display:block;font-size:1.5rem;margin-bottom:4px}',
'#nwceo-daybar{background:#fff;border:1px solid #e8e2d7;border-radius:18px;padding:14px 18px;margin:14px 0;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;box-shadow:0 8px 22px #1e39200d}',
'#nwceo-daybar b{color:var(--nw-green)}#nwceo-daybar .nw-gold{color:#8a6d2f;font-weight:800}',
'@media(max-width:600px){#nwceo-quick{grid-template-columns:repeat(2,1fr)}.page{padding-bottom:110px!important}}'
].join('\n');
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
function go(k){var b=document.querySelector('[data-go="'+k+'"]');if(b){b.click();return true}return false}
function inject(){
 var host=document.querySelector('.dashboard-greeting,.hero');
 if(!host||document.getElementById('nwceo-quick'))return;
 var d=new Date(),days=['Κυριακή','Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο'],
 months=['Ιανουαρίου','Φεβρουαρίου','Μαρτίου','Απριλίου','Μαΐου','Ιουνίου','Ιουλίου','Αυγούστου','Σεπτεμβρίου','Οκτωβρίου','Νοεμβρίου','Δεκεμβρίου'];
 var bar=document.createElement('div');bar.id='nwceo-daybar';
 bar.innerHTML='<span>📅 <b>'+days[d.getDay()]+' '+d.getDate()+' '+months[d.getMonth()]+' '+d.getFullYear()+'</b></span><span class="nw-gold">🌿 Healthy Life by Nikoleta</span>';
 var q=document.createElement('div');q.id='nwceo-quick';
 [['📋','Planner','planner'],['👥','Πελάτες','clients'],['📅','Ραντεβού','appointments'],['✉️','Μηνύματα','message-library']].forEach(function(x){
  var b=document.createElement('button');b.type='button';b.innerHTML='<span>'+x[0]+'</span>'+x[1];
  b.onclick=function(){go(x[2])};q.appendChild(b);});
 host.after(q);host.after(bar);
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
inject();
})();
