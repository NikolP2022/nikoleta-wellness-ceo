/* Nikoleta Wellness CEO — v614 (2026-12-26)
   Πιστή ανακατασκευή μακέτας HEALTHY LIFE: αρχική σε μία οθόνη
   κινητού χωρίς κύλιση, μικρή κομψή τυπογραφία, καθαρά line icons
   (SVG, όχι emoji), λογότυπο με κλαδί/φύλλα, συμπαγείς κάρτες 2x2,
   γρήγορες ενέργειες, κάτω μενού. Πραγματικά νούμερα.
   Μόνο εμφάνιση πάνω από v613. Δεν αγγίζει login, Supabase,
   δεδομένα, συγχρονισμό ή ήχους.
   Για επιστροφή: αφαίρεσε τη γραμμή v614 από το v605.html. */
(function(){'use strict';
var I={
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="10" r="3.2"/><path d="M12 10l1.6-1.6M9 17h6"/></svg>',
 box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
 branch:'<svg viewBox="0 0 120 54" fill="none"><path d="M14 50C42 34 74 18 108 6" stroke="#7a9a52" stroke-width="2.4" stroke-linecap="round"/><g fill="#4e7d3a"><path d="M34 38c-9-1-15-7-16-16 9 1 15 7 16 16z"/><path d="M48 30c-2-9 2-17 10-21 2 9-2 17-10 21z"/><path d="M66 22c-1-10 4-17 13-20 1 10-4 17-13 20z"/><path d="M84 15c1-9 7-15 16-16-1 9-7 15-16 16z"/><path d="M52 34c8 3 11 10 11 18-8-3-11-10-11-18z" fill="#6b9a4e"/></g></svg>'
};
var css=[
'html{font-size:16px!important}',
'body{font-size:15px!important;background:radial-gradient(340px 200px at 112% 90px,#e2edcf 0,transparent 62%),radial-gradient(300px 190px at -70px 470px,#f2e5c6 0,transparent 62%),linear-gradient(180deg,#f9f4e8,#fdfaf3 280px)!important}',
'button,input,select,textarea{font-size:14px!important}',
'.top{height:46px!important;padding:6px 14px 0!important;align-items:center}',
'.menu{font-size:22px!important;padding:2px 6px!important;min-height:0!important}',
'#hl-bell{padding:2px 6px!important;position:relative}',
'#hl-bell svg{width:21px;height:21px;display:block}',
'#hl-bell:after{content:"3";position:absolute;top:-2px;right:0;background:#2f6b35;color:#fff;font-size:9px;font-weight:800;width:14px;height:14px;border-radius:50%;display:grid;place-items:center}',
'.page{max-width:430px!important;padding:0 16px 84px!important}',
'#hl-logo{padding:0!important}',
'#hl-logo .hl-ring{width:190px!important;height:190px!important;padding:12px!important;border-width:1.6px!important;box-shadow:0 10px 26px #1e392014,inset 0 0 0 5px #fdfaf3,inset 0 0 0 6px #e3d5ae!important}',
'#hl-logo .hl-leaf{line-height:0!important}',
'#hl-logo .hl-leaf svg{width:74px;height:34px}',
'#hl-logo .hl-name{font-size:31px!important;line-height:1.04!important;letter-spacing:.05em!important}',
'#hl-logo .hl-sub{font-size:7.5px!important;margin-top:5px!important;letter-spacing:.22em!important}',
'#hl-logo .hl-club{font-size:8px!important;margin-top:6px!important;letter-spacing:.14em!important}',
'.dashboard-greeting{padding:10px 4px 0!important;margin:0!important}',
'.dashboard-greeting h2{font-size:17px!important;line-height:1.2!important;margin:0!important}',
'.dashboard-greeting p{font-size:12.5px!important;margin:2px 0 0!important}',
'#hl-stats{gap:9px!important;margin:11px 0 2px!important}',
'#hl-stats button{padding:11px 12px!important;gap:10px!important;border-radius:13px!important;min-height:0!important}',
'#hl-stats .ic{line-height:0!important}',
'#hl-stats .ic svg{width:23px;height:23px}',
'#hl-stats .num{font-size:20px!important}',
'#hl-stats .lab{font-size:11.5px!important;line-height:1.3!important}',
'.dashboard-section-title{margin:12px 2px 7px!important;padding:0!important}',
'.dashboard-section-title b{font-size:13.5px!important;font-weight:700!important}',
'#nwceo-quick{gap:8px!important;margin:0!important}',
'#nwceo-quick button{padding:9px 2px 8px!important;font-size:11px!important;line-height:1.3!important;border-radius:13px!important;min-height:0!important}',
'#nwceo-quick button span{display:block;line-height:0!important;margin-bottom:5px}',
'#nwceo-quick button span svg{width:20px;height:20px}',
'body.hl-home .dashboard-goals,body.hl-home .dashboard-panel,body.hl-home .dashboard-quote,body.hl-home .dashboard-mini-stats,body.hl-home #nwceo-daybar,body.hl-home .dashboard-priorities{display:none!important}',
'.bottom{height:66px!important;border-radius:20px 20px 0 0!important}',
'.bottom button{margin:4px 2px!important;font-size:11px!important;min-height:0!important}',
'.bottom button span{display:block;line-height:0!important;margin-bottom:3px}',
'.bottom button span svg{width:21px;height:21px}',
'.bottom button small{font-size:10.5px!important}',
'.hero{padding:8px 8px 2px!important}',
'.hero h1{font-size:19px!important;letter-spacing:.08em!important;margin:2px 0!important}',
'.hero small{font-size:9.5px!important;letter-spacing:.3em!important}',
'.hero p{font-size:11.5px!important;line-height:1.5!important;margin:4px 0!important}',
'.item{padding:10px 12px!important;margin:8px 0!important;border-radius:14px!important;font-size:13.5px!important;gap:10px!important}',
'.item b{font-size:14px!important}',
'.hl-avatar{flex-basis:42px!important;width:42px!important;height:42px!important;font-size:15px!important}',
'.hl-pill{font-size:10.5px!important;padding:3px 9px!important}',
'.card{padding:14px!important;border-radius:15px!important}',
'.card b{font-size:14px!important}.card small,.muted{font-size:12.5px!important}',
'.primary,.gold,.ghost{font-size:13.5px!important;padding:11px 16px!important;min-height:0!important}',
'input,select,textarea{padding:11px 13px!important}',
'label{font-size:13px!important}',
'.drawer button{font-size:14px!important;padding:12px 14px!important;min-height:0!important}',
'@media(max-height:740px){#hl-logo .hl-ring{width:168px!important;height:168px!important}#hl-logo .hl-name{font-size:27px!important}#hl-logo .hl-leaf svg{width:62px;height:28px}.dashboard-greeting{padding-top:7px!important}#hl-stats button{padding:9px 11px!important}}'
].join('\n');
var s=document.createElement('style');s.id='hl-v614';s.textContent=css;document.head.appendChild(s);
function setIcon(el,svg){if(el&&el.dataset.hl614!==svg){el.dataset.hl614=svg;el.innerHTML=svg;}}
function tick(){
 if(document.body)document.body.classList.toggle('hl-home',!!document.querySelector('.dashboard-greeting'));
 var bell=document.getElementById('hl-bell');if(bell&&!bell.querySelector('svg'))bell.innerHTML=I.bell;
 var leaf=document.querySelector('#hl-logo .hl-leaf');if(leaf&&!leaf.querySelector('svg'))leaf.innerHTML=I.branch;
 var icons=[I.cal,I.users,I.scale,I.box];
 document.querySelectorAll('#hl-stats .ic').forEach(function(el,i){setIcon(el,icons[i]||I.cal);});
 var labels=['Ραντεβού<br>σήμερα','Ενεργοί<br>Πελάτες','Μετρήσεις Tanita<br>αυτή την εβδομάδα','Εκκρεμείς<br>Παραγγελίες'];
 document.querySelectorAll('#hl-stats .lab').forEach(function(el,i){if(labels[i]&&el.innerHTML!==labels[i])el.innerHTML=labels[i];});
 var qicons=[I.plus,I.users,I.scale,I.edit];
 document.querySelectorAll('#nwceo-quick button span').forEach(function(el,i){setIcon(el,qicons[i]||I.plus);});
 document.querySelectorAll('.bottom button').forEach(function(b){
  var t=(b.textContent||'');
  var svg=/Αρχική/.test(t)?I.home:/Ραντεβού/.test(t)?I.cal:/Πελάτες/.test(t)?I.users:/Περισσότερα/.test(t)?I.grid:null;
  if(svg)setIcon(b.querySelector('span'),svg);
 });
 document.querySelectorAll('.dashboard-greeting *').forEach(function(el){
  if(el.children.length===0&&/Σερί συνέπειας/.test(el.textContent||'')){
   var p=el;while(p&&p.parentElement&&!p.parentElement.classList.contains('dashboard-greeting'))p=p.parentElement;
   if(p)p.style.display='none';
  }
 });
 var g=document.querySelector('.dashboard-greeting p');
 if(g&&g.textContent!=='Έχεις μια υπέροχη ημέρα μπροστά σου!')g.textContent='Έχεις μια υπέροχη ημέρα μπροστά σου!';
}
var observer=null,scheduled=false;
function run(){if(observer)observer.disconnect();try{tick();}catch(e){}if(observer&&document.body)observer.observe(document.body,{childList:true,subtree:true});}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;run();});}
observer=new MutationObserver(schedule);
run();
})();
