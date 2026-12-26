/* Nikoleta Wellness CEO — v615 (2026-12-26)
   Διόρθωση τρεμοπαιγματος v614: ΕΝΙΑΙΟ στρώμα μακέτας HEALTHY LIFE.
   Αντικαθιστά v612+v613+v614 (αφαιρέθηκαν από v605.html) γιατί
   αλληλοπυροδοτούνταν: v612 έβαζε emoji στο κάτω μενού, v614 SVG,
   και κάθε MutationObserver ξαναέγραφε το άλλο -> τρεμόπαιγμα.
   Εδώ: ένας observer, αποσύνδεση κατά το tick, κάθε στοιχείο
   γράφεται μία φορά (dataset guard). Χαιρετισμός ορατός (το v614
   έκρυβε όλο το div του χαιρετισμού μαζί με το σερί).
   Προτεραιότητες κρυμμένες στην αρχική μακέτας, ανοίγουν με κουμπί.
   Δεν αγγίζει login, Supabase, δεδομένα, συγχρονισμό ή ήχους (v608).
   Για επιστροφή: βάλε ξανά v612/v613/v614 στο v605.html. */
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
':root{--hl-green:#1e4d26;--hl-green2:#2f6b35;--hl-gold:#b8934a;--hl-gold2:#d9bc7a;--hl-cream:#fbf7ee;--hl-ink:#26392c}',
'html{font-size:16px!important}',
'body{font-size:15px!important;color:var(--hl-ink);background:radial-gradient(340px 200px at 112% 90px,#e2edcf 0,transparent 62%),radial-gradient(300px 190px at -70px 470px,#f2e5c6 0,transparent 62%),linear-gradient(180deg,#f9f4e8,#fdfaf3 280px)!important}',
'button,input,select,textarea{font-size:14px!important}',
'.top{background:transparent!important;border-bottom:0!important;box-shadow:none!important;flex-direction:row-reverse;justify-content:space-between!important;height:46px!important;padding:6px 14px 0!important;align-items:center}',
'.brand{display:none!important}',
'.menu{background:transparent!important;color:var(--hl-green)!important;border:0!important;box-shadow:none!important;font-size:22px!important;padding:2px 6px!important;min-height:0!important}',
'#hl-bell{background:transparent;border:0;color:var(--hl-green);padding:2px 6px!important;position:relative;cursor:pointer;min-height:0!important}',
'#hl-bell svg{width:21px;height:21px;display:block}',
'#hl-bell:after{content:"3";position:absolute;top:-2px;right:0;background:#2f6b35;color:#fff;font-size:9px;font-weight:800;width:14px;height:14px;border-radius:50%;display:grid;place-items:center}',
'.page{max-width:430px!important;margin:0 auto;padding:0 16px 84px!important}',
'#hl-logo{text-align:center;padding:0!important;position:relative}',
'#hl-logo .hl-ring{width:190px;height:190px;margin:0 auto;border:1.6px solid var(--hl-gold);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#fffdf7,#f7f1e2);box-shadow:0 10px 26px #1e392014,inset 0 0 0 5px #fdfaf3,inset 0 0 0 6px #e3d5ae;padding:12px}',
'#hl-logo .hl-leaf{line-height:0}',
'#hl-logo .hl-leaf svg{width:74px;height:34px}',
'#hl-logo .hl-name{font-family:Georgia,serif;font-size:31px;line-height:1.04;letter-spacing:.05em;color:var(--hl-green);font-weight:800}',
'#hl-logo .hl-name span{color:var(--hl-gold)}',
'#hl-logo .hl-sub{margin-top:5px;font-size:7.5px;letter-spacing:.22em;color:#5c6b5e;font-weight:700}',
'#hl-logo .hl-club{margin-top:6px;font-size:8px;letter-spacing:.14em;color:var(--hl-gold);font-weight:800}',
'.dashboard-greeting{display:block!important;text-align:center;background:transparent!important;border:0!important;box-shadow:none!important;padding:10px 4px 0!important;margin:0!important;color:var(--hl-ink)!important}',
'.dashboard-greeting .dashboard-avatar{display:none!important}',
'.dashboard-greeting h2{display:block!important;color:var(--hl-gold)!important;font-family:Georgia,serif;font-size:17px!important;line-height:1.2!important;margin:0!important}',
'.dashboard-greeting p{display:block!important;color:#4c5a4f!important;font-size:12.5px!important;margin:2px 0 0!important}',
'#nwceo-streak{display:none!important}',
'#hl-stats{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:11px 0 2px}',
'#hl-stats button{background:#fffef9;border:1px solid #e9e1cf;border-radius:13px;box-shadow:0 8px 22px #1e39200d;padding:11px 12px;text-align:left;display:flex;gap:10px;align-items:center;cursor:pointer;color:var(--hl-ink);min-height:0!important}',
'#hl-stats .ic{line-height:0;color:var(--hl-green2)}',
'#hl-stats .ic svg{width:23px;height:23px}',
'#hl-stats .num{font-family:Georgia,serif;font-size:20px;font-weight:800;color:var(--hl-green);line-height:1}',
'#hl-stats .lab{font-size:11.5px;color:#3d4a40;line-height:1.3;margin-top:3px}',
'.dashboard-section-title{margin:12px 2px 7px!important;padding:0!important}',
'.dashboard-section-title b{font-size:13.5px!important;font-weight:700!important;color:var(--hl-ink)!important;text-transform:none!important;letter-spacing:.02em!important}',
'#nwceo-quick{display:grid;grid-template-columns:repeat(4,1fr)!important;gap:8px!important;margin:0!important}',
'#nwceo-quick button{background:#fffef9!important;border:1px solid #e9e1cf!important;border-top:0!important;border-radius:13px!important;color:var(--hl-ink)!important;font-weight:600;padding:9px 2px 8px!important;font-size:11px!important;line-height:1.3!important;min-height:0!important}',
'#nwceo-quick button span{display:block;line-height:0!important;margin-bottom:5px;color:var(--hl-green2)}',
'#nwceo-quick button span svg{width:20px;height:20px}',
'body.hl-home .dashboard-goals,body.hl-home .dashboard-panel,body.hl-home .dashboard-quote,body.hl-home .dashboard-mini-stats,body.hl-home #nwceo-daybar{display:none!important}',
'body.hl-home #nwceo-priorities{display:none!important}',
'body.hl-home.hl-prio-open #nwceo-priorities{display:block!important;margin:10px 0!important;padding:14px!important}',
'#hl-prio-toggle{display:block;width:100%;margin:12px 0 0;background:#fffef9;border:1px solid #e3d5ae;border-radius:13px;padding:11px;color:var(--hl-green);font-weight:700;cursor:pointer;min-height:0!important}',
'.bottom{display:flex!important;background:linear-gradient(180deg,#245b2b,#153f20)!important;border-top:2px solid var(--hl-gold)!important;border-radius:20px 20px 0 0!important;box-shadow:0 -10px 28px #153f2038!important;height:66px!important;padding-bottom:env(safe-area-inset-bottom)}',
'.bottom button{color:#eef3e6!important;background:transparent!important;border-radius:16px!important;margin:4px 2px!important;flex:1!important;width:auto!important;height:auto!important;box-shadow:none!important;font-size:11px!important;min-height:0!important}',
'.bottom button span{display:block;line-height:0!important;margin-bottom:3px}',
'.bottom button span svg{width:21px;height:21px}',
'.bottom button small{color:inherit!important;font-weight:700!important;font-size:10.5px!important}',
'.bottom button.active,.bottom button[aria-current]{background:transparent!important;color:var(--hl-gold2)!important;font-weight:800}',
'.bottom button[data-go="home"]{order:1}.bottom #quickAdd{order:2}.bottom button[data-go="clients"]{order:3}.bottom #mo{order:4}',
'.bottom button[data-go="tanita"]{display:none!important}',
'.drawer{background:linear-gradient(180deg,#fbf7ee,#f3ecd9)!important;border-right:2px solid var(--hl-gold)!important}',
'.drawer h2{color:var(--hl-green)!important;font-family:Georgia,serif}',
'.drawer button{background:#fffdf7!important;color:var(--hl-green)!important;border:1px solid #e3d5ae!important;border-radius:16px!important;margin:6px 12px!important;padding:12px 14px!important;font-weight:700;text-align:left;width:calc(100% - 24px);font-size:14px!important;min-height:0!important}',
'.drawer button.close{background:#f3e5c3!important;color:#7a5a17!important;text-align:center}',
'.hero{display:block!important;background:transparent!important;border:0!important;box-shadow:none!important;text-align:center;color:var(--hl-ink)!important;padding:8px 8px 2px!important}',
'.hero small{color:var(--hl-gold)!important;letter-spacing:.3em;font-weight:800;font-size:9.5px!important}',
'.hero h1{color:var(--hl-green)!important;font-family:Georgia,serif;font-size:19px!important;letter-spacing:.08em!important;margin:2px 0!important}',
'.hero p{color:#5c6b5e!important;font-size:11.5px!important;line-height:1.5!important;margin:4px 0!important}',
'.card,.dashboard-panel,.notice{background:#fffdf7!important;border:1px solid #e8e2d7!important;border-radius:15px!important;box-shadow:0 8px 22px #1e39200d!important;color:var(--hl-ink)!important;padding:14px!important}',
'.card b{font-size:14px!important}.card small,.muted{font-size:12.5px!important}',
'.item{display:flex!important;align-items:center;gap:10px;background:#fffef9!important;border:1px solid #e9e1cf!important;border-radius:14px!important;padding:10px 12px!important;margin:8px 0!important;font-size:13.5px!important;color:var(--hl-ink)!important}',
'.item b{font-size:14px!important}',
'.hl-avatar{flex:0 0 42px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#e7efdc,#f3e9cf);border:2px solid var(--hl-gold2);display:grid;place-items:center;font-family:Georgia,serif;font-weight:800;color:var(--hl-green);font-size:15px}',
'.hl-pill{margin-left:auto;flex:0 0 auto;font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:999px;background:#eef5e4;color:#2f6b35;border:1px solid #cfe0bd}',
'.hl-pill.follow{background:#fbf3dd;color:#8a6d2f;border-color:#e3d5ae}',
'.hl-pill.off{background:#f9ecec;color:#9a5a5a;border-color:#e8cccc}',
'.hl-chev{color:var(--hl-gold);font-size:1.3rem;flex:0 0 auto}',
'.primary{background:linear-gradient(120deg,var(--hl-green),var(--hl-green2))!important;color:#fff!important;border-radius:999px!important;box-shadow:0 10px 22px #1e4d2633!important;font-size:13.5px!important;padding:11px 16px!important;min-height:0!important}',
'.gold{background:linear-gradient(120deg,var(--hl-gold),var(--hl-gold2))!important;color:#2c2107!important;border-radius:999px!important;font-weight:800;font-size:13.5px!important;padding:11px 16px!important;min-height:0!important}',
'.ghost{border:1.5px solid var(--hl-gold)!important;color:var(--hl-green)!important;background:#fffdf7!important;border-radius:999px!important;font-size:13.5px!important;padding:11px 16px!important;min-height:0!important}',
'input,select,textarea{background:#fffdf7!important;border:1.5px solid #ddd2b8!important;border-radius:14px!important;color:var(--hl-ink)!important;padding:11px 13px!important}',
'input:focus,select:focus,textarea:focus{outline:2px solid var(--hl-gold2);border-color:var(--hl-gold)!important}',
'label{font-size:13px!important;color:var(--hl-ink)!important}',
'@media(max-height:740px){#hl-logo .hl-ring{width:168px;height:168px}#hl-logo .hl-name{font-size:27px}#hl-logo .hl-leaf svg{width:62px;height:28px}.dashboard-greeting{padding-top:7px!important}#hl-stats button{padding:9px 11px}}'
].join('\n');
var s=document.createElement('style');s.id='hl-v615';s.textContent=css;document.head.appendChild(s);
function num(label){
 var els=document.querySelectorAll('.dashboard-mini-stat');
 for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf(label)>-1){var st=els[i].querySelector('strong');return st?st.textContent.trim():'0';}}
 return '0';
}
function bell(){
 var top=document.querySelector('.top');
 if(!top||document.getElementById('hl-bell'))return;
 var b=document.createElement('button');b.id='hl-bell';b.type='button';b.innerHTML=I.bell;b.setAttribute('aria-label','Ειδοποιήσεις');
 b.onclick=function(){var m=document.querySelector('.menu');if(m)m.click();};
 top.appendChild(b);
}
function logo(g){
 if(document.getElementById('hl-logo'))return;
 var d=document.createElement('div');d.id='hl-logo';
 d.innerHTML='<div class="hl-ring"><div class="hl-leaf">'+I.branch+'</div><div class="hl-name">HEALTHY<br><span>LIFE</span></div><div class="hl-sub">NUTRITION • BALANCE • WELLNESS</div><div class="hl-club">@HEALTHYLIFE.CLUB<br>WELLNESS HUB</div></div>';
 g.before(d);
}
function greeting(g){
 var h2=g.querySelector('h2');
 if(h2&&!h2.textContent.trim()){
  var h=new Date().getHours();
  h2.textContent=(h>=5&&h<12)?'Καλημέρα, Νικολέτα!':(h>=12&&h<18)?'Καλό μεσημέρι, Νικολέτα!':(h>=18&&h<22)?'Καλησπέρα, Νικολέτα!':'Καλό βράδυ, Νικολέτα!';
 }
 var p=g.querySelector('p');
 if(p&&p.dataset.hl615!=='1'){p.dataset.hl615='1';p.textContent='Έχεις μια υπέροχη ημέρα μπροστά σου!';}
}
function stats(g){
 if(document.getElementById('hl-stats'))return;
 var cards=[
  [I.cal,num('Ραντεβού'),'Ραντεβού<br>σήμερα','appointments'],
  [I.users,num('Συνολικοί πελάτες'),'Ενεργοί<br>Πελάτες','clients'],
  [I.scale,num('Μετρήσεις αυτή την εβδομάδα'),'Μετρήσεις Tanita<br>αυτή την εβδομάδα','tanita'],
  [I.box,num('Παραγγελίες'),'Εκκρεμείς<br>Παραγγελίες','orders']
 ];
 var d=document.createElement('div');d.id='hl-stats';
 cards.forEach(function(c){
  var b=document.createElement('button');b.type='button';
  b.innerHTML='<span class="ic">'+c[0]+'</span><span><span class="num">'+c[1]+'</span><div class="lab">'+c[2]+'</div></span>';
  b.onclick=function(){location.hash='#'+c[3];};
  d.appendChild(b);
 });
 g.after(d);
 var q=document.getElementById('nwceo-quick');
 if(q&&q.previousElementSibling&&q.previousElementSibling.classList.contains('dashboard-section-title')){
   d.after(q.previousElementSibling);q.previousElementSibling.after(q);
 }
}
function quick(){
 var q=document.getElementById('nwceo-quick');
 if(!q||q.dataset.hl615)return;q.dataset.hl615='1';
 var labels=[[I.plus,'Νέο<br>Ραντεβού','appointments'],[I.users,'Νέος<br>Πελάτης','clients'],[I.scale,'Tanita<br>Μέτρηση','tanita'],[I.edit,'Σημείωση<br>Planner','planner']];
 q.innerHTML='';
 labels.forEach(function(x){
  var b=document.createElement('button');b.type='button';
  b.innerHTML='<span>'+x[0]+'</span>'+x[1];
  b.onclick=function(){var t=document.querySelector('[data-go="'+x[2]+'"]');if(t)t.click();else location.hash='#'+x[2];};
  q.appendChild(b);
 });
 if(!q.previousElementSibling||!q.previousElementSibling.classList.contains('dashboard-section-title')){
  var title=document.createElement('div');
  title.className='dashboard-section-title';title.innerHTML='<b>Γρήγορες Ενέργειες</b>';
  q.before(title);
 }
}
function prioToggle(){
 var q=document.getElementById('nwceo-quick');
 if(!q||document.getElementById('hl-prio-toggle'))return;
 var b=document.createElement('button');b.id='hl-prio-toggle';b.type='button';
 b.textContent='⭐ Οι 3 προτεραιότητές μου σήμερα';
 b.onclick=function(){document.body.classList.toggle('hl-prio-open');};
 q.after(b);
}
function bottom(){
 var map={home:[I.home,'Αρχική'],clients:[I.users,'Πελάτες']};
 document.querySelectorAll('.bottom button[data-go]').forEach(function(b){
  var m=map[b.dataset.go];
  if(m&&b.dataset.hl615!==b.dataset.go){b.dataset.hl615=b.dataset.go;b.innerHTML='<span>'+m[0]+'</span><small>'+m[1]+'</small>';}
 });
 var q=document.getElementById('quickAdd');
 if(q&&q.dataset.hl615!=='appt'){q.dataset.hl615='appt';q.innerHTML='<span>'+I.cal+'</span><small>Ραντεβού</small>';q.setAttribute('aria-label','Ραντεβού');}
 var mo=document.getElementById('mo');
 if(mo&&mo.dataset.hl615!=='more'){mo.dataset.hl615='more';mo.innerHTML='<span>'+I.grid+'</span><small>Περισσότερα</small>';}
}
function heroTitle(){
 var h=document.querySelector('.hero');if(!h)return;
 var hash=(location.hash||'').replace('#','');
 var map={
  clients:['WELLNESS PROFILES','ΚΑΡΤΕΛΕΣ ΜΕΛΟΥΣ','Καταγραφή – Παρακολούθηση – Υποστήριξη<br>Μαζί στο ταξίδι της ευεξίας σας'],
  tanita:['PERSONAL EVALUATION','ΠΡΟΣΩΠΙΚΗ ΑΞΙΟΛΟΓΗΣΗ','Μετρήσεις Tanita & στόχοι']
 };
 var m=map[hash];if(!m||h.dataset.hl615===hash)return;h.dataset.hl615=hash;
 var sm=h.querySelector('small'),h1=h.querySelector('h1'),p=h.querySelector('p');
 if(sm)sm.textContent=m[0];if(h1)h1.textContent=m[1];if(p)p.innerHTML=m[2];
}
function memberCards(){
 var hash=(location.hash||'').replace('#','');
 if(hash!=='clients'&&hash!=='tanita')return;
 document.querySelectorAll('.item').forEach(function(it){
  if(it.dataset.hl615)return;it.dataset.hl615='1';
  var t=(it.textContent||'').trim();
  var initial=(t.match(/[A-Za-zΑ-Ωα-ω]/)||['🌿'])[0].toUpperCase();
  var av=document.createElement('span');av.className='hl-avatar';av.textContent=initial;
  it.prepend(av);
  var pill=document.createElement('span');pill.className='hl-pill';
  if(/Ανενεργ/.test(t)){pill.textContent='Ανενεργός';pill.classList.add('off');}
  else if(/Follow.?up/i.test(t)){pill.textContent='Follow up';pill.classList.add('follow');}
  else pill.textContent='Ενεργός';
  var chev=document.createElement('span');chev.className='hl-chev';chev.textContent='›';
  it.appendChild(pill);it.appendChild(chev);
 });
}
var observer=null,scheduled=false;
function tick(){
 if(observer)observer.disconnect();
 try{
  var g=document.querySelector('.dashboard-greeting');
  if(document.body)document.body.classList.toggle('hl-home',!!g);
  bell();bottom();heroTitle();memberCards();
  if(g){logo(g);greeting(g);quick();stats(g);prioToggle();}
 }catch(e){}
 if(observer&&document.body)observer.observe(document.body,{childList:true,subtree:true});
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;tick();});}
observer=new MutationObserver(schedule);
tick();
})();
