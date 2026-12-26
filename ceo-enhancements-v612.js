/* Nikoleta Wellness CEO — v612 (2026-12-26) — διόρθωση κενού οθόνης v611
   Ύφος μακέτας HEALTHY LIFE: κρεμ φόντο, πράσινο-χρυσό, φύλλα,
   λογότυπο, κάρτες ημέρας, γρήγορες ενέργειες, κάτω μενού
   Αρχική/Ραντεβού/Πελάτες/Περισσότερα.
   Μόνο εμφάνιση πάνω από v610. Δεν αγγίζει login, Supabase,
   δεδομένα, συγχρονισμό ή ήχους.
   Για επιστροφή: αφαίρεσε τη γραμμή v612 από το v605.html. */
(function(){'use strict';
var css=[
':root{--hl-green:#1e4d26;--hl-green2:#2f6b35;--hl-gold:#b8934a;--hl-gold2:#d9bc7a;--hl-cream:#fbf7ee;--hl-ink:#26392c}',
'body{background:radial-gradient(600px 300px at 110% -60px,#e7efdc 0,transparent 60%),radial-gradient(500px 260px at -80px 320px,#f3e9cf 0,transparent 60%),linear-gradient(180deg,#f7f1e2,#fbf7ee 260px)!important;color:var(--hl-ink)}',
'.top{background:rgba(251,247,238,.96)!important;border-bottom:1px solid #e3d5ae!important;box-shadow:0 4px 18px #1e392012!important}',
'.brand small{color:var(--hl-gold)!important;font-family:Georgia,serif!important;font-style:normal!important;letter-spacing:.28em!important;font-size:.72rem!important;font-weight:700}',
'.brand b{color:var(--hl-green)!important;font-family:Georgia,serif!important;letter-spacing:.14em!important}',
'.menu{background:linear-gradient(135deg,var(--hl-green),var(--hl-green2))!important;color:#fff!important;border:1px solid var(--hl-gold)!important;border-radius:14px!important}',
'.page{max-width:820px;margin:0 auto}',
'#hl-logo{text-align:center;padding:18px 10px 4px;position:relative}',
'#hl-logo .hl-ring{width:218px;height:218px;margin:0 auto;border:2px solid var(--hl-gold);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#fffdf7,#f7f1e2);box-shadow:0 16px 36px #1e392018,inset 0 0 0 7px #fbf7ee,inset 0 0 0 8px #e3d5ae;padding:18px}',
'#hl-logo .hl-leaf{font-size:1.7rem;line-height:1}',
'#hl-logo .hl-name{font-family:Georgia,serif;font-size:2rem;line-height:1.05;letter-spacing:.06em;color:var(--hl-green);font-weight:800}',
'#hl-logo .hl-name span{color:var(--hl-gold)}',
'#hl-logo .hl-sub{margin-top:7px;font-size:.62rem;letter-spacing:.24em;color:#5c6b5e;font-weight:700}',
'#hl-logo .hl-club{margin-top:9px;font-size:.68rem;letter-spacing:.16em;color:var(--hl-gold);font-weight:800}',
'.dashboard-greeting{justify-content:center!important;text-align:center;background:transparent!important;border:0!important;box-shadow:none!important;padding:8px 10px 2px!important}',
'.dashboard-greeting .dashboard-avatar{display:none!important}',
'.dashboard-greeting h2{color:var(--hl-gold)!important;font-family:Georgia,serif;font-size:1.45rem!important}',
'.dashboard-greeting p{color:#5c6b5e!important}',
'#nwceo-daybar{background:#fffdf7!important;border:1px solid #e3d5ae!important;border-radius:16px!important;justify-content:center!important;text-align:center}',
'#nwceo-daybar b{color:var(--hl-green)!important}',
'.dashboard-goals{display:grid!important;grid-template-columns:repeat(2,1fr)!important;gap:12px!important}',
'.dashboard-goal{background:#fffdf7!important;border:1px solid #e8e2d7!important;border-radius:18px!important;box-shadow:0 8px 22px #1e39200d!important;padding:18px 12px!important;text-align:left!important;align-items:flex-start!important}',
'.dashboard-goal i{color:var(--hl-green2)!important;font-size:1.6rem!important}',
'.dashboard-goal small{color:var(--hl-green)!important;font-family:Georgia,serif;font-size:1.9rem!important;font-weight:800}',
'.dashboard-goal b{color:var(--hl-ink)!important;font-size:.98rem!important}',
'.dashboard-goal em{color:#7a817b!important}',
'.dashboard-section-title b,.dashboard-panel h3,h3{color:var(--hl-green)!important;letter-spacing:.08em;text-transform:uppercase}',
'.card,.dashboard-panel,.item,.notice{background:#fffdf7!important;border:1px solid #e8e2d7!important;border-radius:18px!important;box-shadow:0 8px 22px #1e39200d!important;color:var(--hl-ink)!important}',
'.item{border-left:4px solid var(--hl-gold2)!important}',
'.item.hl-active{border-left-color:var(--hl-green2)!important}.item.hl-follow{border-left-color:var(--hl-gold)!important}.item.hl-inactive{border-left-color:#c9a0a0!important;opacity:.92}',
'.hero{display:block!important;background:transparent!important;border:0!important;box-shadow:none!important;text-align:center;color:var(--hl-ink)!important;padding:16px 10px 4px!important}',
'.hero small{color:var(--hl-gold)!important;letter-spacing:.3em;font-weight:800}',
'.hero h1{color:var(--hl-green)!important;font-family:Georgia,serif;letter-spacing:.05em}',
'.hero p{color:#5c6b5e!important}',
'#nwceo-quick{grid-template-columns:repeat(4,1fr)!important;gap:10px!important}',
'#nwceo-quick button{background:#fffdf7!important;border:1px solid #e3d5ae!important;border-top:0!important;border-radius:16px!important;color:var(--hl-green)!important;padding:14px 4px!important;font-size:.86rem!important;line-height:1.25}',
'#nwceo-quick button span{font-size:1.45rem!important}',
'.primary{background:linear-gradient(120deg,var(--hl-green),var(--hl-green2))!important;color:#fff!important;border-radius:999px!important;box-shadow:0 10px 22px #1e4d2633!important}',
'.gold{background:linear-gradient(120deg,var(--hl-gold),var(--hl-gold2))!important;color:#2c2107!important;border-radius:999px!important;font-weight:800}',
'.ghost{border:1.5px solid var(--hl-gold)!important;color:var(--hl-green)!important;background:#fffdf7!important;border-radius:999px!important}',
'input,select,textarea{background:#fffdf7!important;border:1.5px solid #ddd2b8!important;border-radius:14px!important;color:var(--hl-ink)!important}',
'input:focus,select:focus,textarea:focus{outline:2px solid var(--hl-gold2);border-color:var(--hl-gold)!important}',
'.bottom{background:linear-gradient(180deg,#245b2b,#153f20)!important;border-top:2px solid var(--hl-gold)!important;border-radius:22px 22px 0 0;box-shadow:0 -10px 28px #153f2038!important;height:82px!important;padding-bottom:env(safe-area-inset-bottom)}',
'.bottom button{color:#eef3e6!important;background:transparent!important;border-radius:16px!important;margin:6px 2px!important;flex:1!important;width:auto!important;height:auto!important;box-shadow:none!important;font-size:1rem!important}',
'.bottom button span{font-size:1.45rem!important;line-height:1.1}',
'.bottom button small{color:inherit!important;font-weight:700!important;font-size:.78rem!important}',
'.bottom button.active,.bottom button[aria-current]{background:transparent!important;color:var(--hl-gold2)!important;font-weight:800}',
'.bottom button[data-go="tanita"]{display:none!important}',
'.drawer{background:linear-gradient(180deg,#fbf7ee,#f3ecd9)!important;border-right:2px solid var(--hl-gold)!important}',
'.drawer h2{color:var(--hl-green)!important;font-family:Georgia,serif}',
'.drawer button{background:#fffdf7!important;color:var(--hl-green)!important;border:1px solid #e3d5ae!important;border-radius:16px!important;margin:6px 12px!important;padding:14px 16px!important;font-weight:700;text-align:left;width:calc(100% - 24px)}',
'.drawer button.close{background:#f3e5c3!important;color:#7a5a17!important;text-align:center}',
'.dashboard-quote{background:linear-gradient(120deg,var(--hl-green),var(--hl-green2))!important;border:1px solid var(--hl-gold)!important;color:#fff!important;border-radius:20px!important}',
'.dashboard-mini-stat strong{color:var(--hl-green)!important;font-family:Georgia,serif}',
'@media(max-width:600px){#hl-logo .hl-ring{width:196px;height:196px}#hl-logo .hl-name{font-size:1.8rem}#nwceo-quick{grid-template-columns:repeat(4,1fr)!important;gap:7px!important}#nwceo-quick button{font-size:.76rem!important;padding:12px 2px!important}.page{padding-bottom:112px!important}}'
].join('\n');
var s=document.createElement('style');s.id='hl-v612';s.textContent=css;document.head.appendChild(s);
function relabelBottom(){
 var map={home:['⌂','Αρχική'],clients:['👥','Πελάτες']};
 document.querySelectorAll('.bottom button[data-go]').forEach(function(b){
  var m=map[b.dataset.go];if(m){var h='<span>'+m[0]+'</span><small>'+m[1]+'</small>';if(b.innerHTML!==h)b.innerHTML=h;}
 });
 var q=document.getElementById('quickAdd');
 if(q&&!q.dataset.hl){q.dataset.hl='1';q.innerHTML='<span>📅</span><small>Ραντεβού</small>';q.setAttribute('aria-label','Ραντεβού');}
 var mo=document.getElementById('mo');
 if(mo&&mo.innerHTML!=='<span>•••</span><small>Περισσότερα</small>')mo.innerHTML='<span>•••</span><small>Περισσότερα</small>';
 var brand=document.querySelector('.brand');
 if(brand&&!brand.dataset.hl){brand.dataset.hl='1';brand.innerHTML='<small>HEALTHY LIFE</small><b>Nutrition • Balance • Wellness</b>';}
}
function injectLogo(){
 var g=document.querySelector('.dashboard-greeting');
 if(!g||document.getElementById('hl-logo'))return;
 var d=document.createElement('div');d.id='hl-logo';
 d.innerHTML='<div class="hl-ring"><div class="hl-leaf">🌿</div><div class="hl-name">HEALTHY<br><span>LIFE</span></div><div class="hl-sub">NUTRITION • BALANCE • WELLNESS</div><div class="hl-club">@HEALTHYLIFE.CLUB<br>WELLNESS HUB</div></div>';
 g.before(d);
}
function quickLabels(){
 var q=document.getElementById('nwceo-quick');if(!q||q.dataset.hl)return;q.dataset.hl='1';
 var labels=[['＋','Νέο<br>Ραντεβού','appointments'],['👥','Νέος<br>Πελάτης','clients'],['⚖️','Tanita<br>Μέτρηση','tanita'],['✏️','Σημείωση<br>Planner','planner']];
 q.innerHTML='';
 labels.forEach(function(x){
  var b=document.createElement('button');b.type='button';
  b.innerHTML='<span>'+x[0]+'</span>'+x[1];
  b.onclick=function(){var t=document.querySelector('[data-go="'+x[2]+'"]');if(t)t.click();else location.hash='#'+x[2];};
  q.appendChild(b);
 });
 var title=document.createElement('div');
 title.className='dashboard-section-title';title.innerHTML='<b>Γρήγορες Ενέργειες</b>';
 q.before(title);
}
function statusCards(){
 document.querySelectorAll('.item').forEach(function(it){
  var t=it.textContent||'';
  it.classList.toggle('hl-active',/Ενεργ/.test(t));
  it.classList.toggle('hl-follow',/Follow.?up/i.test(t));
  it.classList.toggle('hl-inactive',/Ανενεργ/.test(t));
 });
}
var observer=null,scheduled=false;
function tick(){
 if(observer)observer.disconnect();
 try{relabelBottom();injectLogo();quickLabels();statusCards();}catch(e){}
 if(observer&&document.body)observer.observe(document.body,{childList:true,subtree:true});
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;tick();});}
observer=new MutationObserver(schedule);
tick();
})();
