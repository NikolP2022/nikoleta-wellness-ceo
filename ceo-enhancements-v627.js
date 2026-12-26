/* CEO v627: ζωντανή ώρα Ελλάδος στην αρχική (Europe/Athens) */
(function(){
  'use strict';
  function athensText(){
    var now=new Date();
    var date=new Intl.DateTimeFormat('el-GR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Athens'}).format(now);
    var time=new Intl.DateTimeFormat('el-GR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Europe/Athens'}).format(now);
    return '🇬🇷 '+date+' · '+time+' ώρα Ελλάδος';
  }
  function ensureClock(){
    var route=(location.hash||'#home').slice(1)||'home';
    var existing=document.getElementById('greece-live-clock');
    if(route!=='home'&&route!==''){ if(existing)existing.remove(); return; }
    var g=document.querySelector('.dashboard-greeting');
    if(!g)return;
    if(!existing){
      existing=document.createElement('div');
      existing.id='greece-live-clock';
      existing.setAttribute('aria-live','off');
      existing.style.cssText='text-align:center;font-weight:900;font-size:15px;color:#ffd84d;text-shadow:0 1px 3px rgba(0,0,0,.55);margin:6px 4px 2px;letter-spacing:.2px';
      g.after(existing);
    }
    var t=athensText();
    if(existing.textContent!==t)existing.textContent=t;
  }
  ensureClock();
  setInterval(ensureClock,1000);
  var obs=new MutationObserver(function(){ensureClock();});
  obs.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('hashchange',ensureClock);
})();
