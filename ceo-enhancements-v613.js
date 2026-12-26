/* Nikoleta Wellness CEO — v613 (2026-12-26)
   Ίδια εμφάνιση με τη μακέτα HEALTHY LIFE (3 οθόνες):
   Αρχική λογότυπο/χαιρετισμός/κάρτες/γρήγορες ενέργειες/κάτω μενού,
   Καρτέλες Μέλους, Προσωπική Αξιολόγηση Tanita.
   Μόνο εμφάνιση πάνω από v612. Πραγματικά νούμερα από τις υπάρχουσες
   κάρτες της εφαρμογής (0 αν κενά). Δεν αγγίζει login, Supabase,
   δεδομένα, συγχρονισμό ή ήχους.
   Για επιστροφή: αφαίρεσε τη γραμμή v613 από το v605.html. */
(function(){'use strict';
var css=[
'body{background:radial-gradient(420px 240px at 108% 120px,#dfeccf 0,transparent 62%),radial-gradient(360px 220px at -70px 520px,#f1e4c4 0,transparent 62%),linear-gradient(180deg,#f8f3e6,#fdfaf2 300px)!important}',
'.top{background:transparent!important;border-bottom:0!important;box-shadow:none!important;flex-direction:row-reverse;justify-content:space-between!important;padding:10px 16px 0!important;height:auto!important}',
'.brand{display:none!important}',
'.menu{background:transparent!important;color:var(--hl-green)!important;border:0!important;font-size:1.6rem!important;padding:6px 10px!important;box-shadow:none!important}',
'#hl-bell{background:transparent;border:0;color:var(--hl-green);font-size:1.35rem;padding:6px 10px;cursor:pointer}',
'.page{max-width:560px!important;margin:0 auto;padding-top:2px!important}',
'#hl-logo{padding:6px 10px 0!important}',
'#hl-logo .hl-ring{width:252px!important;height:252px!important;border-width:2.5px!important;background:radial-gradient(circle at 50% 28%,#fffef9,#f8f1de)!important}',
'#hl-logo .hl-name{font-size:2.35rem!important}',
'#hl-logo .hl-leaf{font-size:2rem!important}',
'.dashboard-greeting{padding:14px 10px 0!important}',
'.dashboard-greeting h2{font-size:1.5rem!important}',
'.dashboard-greeting p{font-size:.95rem!important;color:#4c5a4f!important}',
'#nwceo-daybar{display:none!important}',
'#hl-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 2px 4px}',
'#hl-stats button{background:#fffef9;border:1px solid #e9e1cf;border-radius:16px;box-shadow:0 8px 22px #1e39200d;padding:16px;text-align:left;display:flex;gap:12px;align-items:center;cursor:pointer;color:var(--hl-ink)}',
'#hl-stats .ic{font-size:1.7rem;color:var(--hl-green2)}',
'#hl-stats .num{font-family:Georgia,serif;font-size:1.9rem;font-weight:800;color:var(--hl-green);line-height:1}',
'#hl-stats .lab{font-size:.92rem;color:#3d4a40;line-height:1.25;margin-top:3px}',
'.dashboard-section-title b{font-size:1.05rem!important;text-transform:none!important;letter-spacing:.02em!important;color:var(--hl-ink)!important}',
'#nwceo-quick button{background:#fffef9!important;border:1px solid #e9e1cf!important;border-radius:16px!important;color:var(--hl-ink)!important;font-weight:600}',
'#nwceo-quick button span{color:var(--hl-green2)}',
'.bottom{border-radius:24px 24px 0 0!important;height:86px!important}',
'.bottom button small{font-size:.82rem!important}',
'.hero{padding-top:6px!important}',
'.hero h1{font-size:1.65rem!important;letter-spacing:.1em!important}',
'.hero small{font-size:.8rem!important}',
'.item{display:flex!important;align-items:center;gap:12px;background:#fffef9!important;border:1px solid #e9e1cf!important;border-radius:16px!important;border-left:1px solid #e9e1cf!important;padding:14px 16px!important;margin:10px 0!important}',
'.hl-avatar{flex:0 0 52px;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#e7efdc,#f3e9cf);border:2px solid var(--hl-gold2);display:grid;place-items:center;font-family:Georgia,serif;font-weight:800;color:var(--hl-green);font-size:1.15rem}',
'.hl-pill{margin-left:auto;flex:0 0 auto;font-size:.78rem;font-weight:800;padding:4px 10px;border-radius:999px;background:#eef5e4;color:#2f6b35;border:1px solid #cfe0bd}',
'.hl-pill.follow{background:#fbf3dd;color:#8a6d2f;border-color:#e3d5ae}',
'.hl-pill.off{background:#f9ecec;color:#9a5a5a;border-color:#e8cccc}',
'.hl-chev{color:var(--hl-gold);font-size:1.3rem;flex:0 0 auto}',
'input[type="search"],.search input{border-radius:999px!important}',
'.primary{width:100%}',
'@media(max-width:600px){#hl-logo .hl-ring{width:232px!important;height:232px!important}#hl-logo .hl-name{font-size:2.15rem!important}.page{padding-bottom:118px!important}}'
].join('\n');
var s=document.createElement('style');s.id='hl-v613';s.textContent=css;document.head.appendChild(s);
function num(label){
 var els=document.querySelectorAll('.dashboard-mini-stat');
 for(var i=0;i<els.length;i++){if((els[i].textContent||'').indexOf(label)>-1){var st=els[i].querySelector('strong');return st?st.textContent.trim():'0';}}
 return '0';
}
function bell(){
 var top=document.querySelector('.top');
 if(!top||document.getElementById('hl-bell'))return;
 var b=document.createElement('button');b.id='hl-bell';b.type='button';b.textContent='🔔';b.setAttribute('aria-label','Ειδοποιήσεις');
 b.onclick=function(){var m=document.querySelector('.menu');if(m)m.click();};
 top.appendChild(b);
}
function home(){
 var g=document.querySelector('.dashboard-greeting');
 if(!g)return;
 var p=g.querySelector('p');
 if(p&&!p.dataset.hl613){p.dataset.hl613='1';p.textContent='Έχεις μια υπέροχη ημέρα μπροστά σου! 🌿';}
 if(document.getElementById('hl-stats'))return;
 var cards=[
  ['📅',num('Ραντεβού'),'Ραντεβού','appointments'],
  ['👥',num('Συνολικοί πελάτες'),'Ενεργοί<br>Πελάτες','clients'],
  ['⚖️',num('Μετρήσεις αυτή την εβδομάδα'),'Μετρήσεις Tanita<br>αυτή την εβδομάδα','tanita'],
  ['📦',num('Παραγγελίες'),'Παραγγελίες','orders']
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
function heroTitle(){
 var h=document.querySelector('.hero');if(!h)return;
 var hash=(location.hash||'').replace('#','');
 var map={
  clients:['WELLNESS PROFILES','ΚΑΡΤΕΛΕΣ ΜΕΛΟΥΣ','Καταγραφή – Παρακολούθηση – Υποστήριξη<br>Μαζί στο ταξίδι της ευεξίας σας 🌿'],
  tanita:['PERSONAL EVALUATION','ΠΡΟΣΩΠΙΚΗ ΑΞΙΟΛΟΓΗΣΗ','Μετρήσεις Tanita & στόχοι 🌿']
 };
 var m=map[hash];if(!m||h.dataset.hl613===hash)return;h.dataset.hl613=hash;
 var sm=h.querySelector('small'),h1=h.querySelector('h1'),p=h.querySelector('p');
 if(sm)sm.textContent=m[0];if(h1)h1.textContent=m[1];if(p)p.innerHTML=m[2];
}
function memberCards(){
 var hash=(location.hash||'').replace('#','');
 if(hash!=='clients'&&hash!=='tanita')return;
 document.querySelectorAll('.item').forEach(function(it){
  if(it.dataset.hl613)return;it.dataset.hl613='1';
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
 try{bell();home();heroTitle();memberCards();}catch(e){}
 if(observer&&document.body)observer.observe(document.body,{childList:true,subtree:true});
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;tick();});}
observer=new MutationObserver(schedule);
tick();
})();
