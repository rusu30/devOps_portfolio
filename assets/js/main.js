(function(){
  var toggle=document.querySelector('.menu-toggle');
  var menu=document.querySelector('.menu');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  var year=document.querySelector('[data-year]');
  if(year){year.textContent=new Date().getFullYear();}
})();

/* Redesign 22 Dec 2026: top nav is exactly 6 tabs on every page.
   Portfolio | Work | Blog | Daily Signal | Hire Me | Resume.
   Everything else (Open Source, Incident Agent, Incident Room, Fintech,
   Live News, Sports, About, Contact, Game, YouTube) lives inside Work,
   Daily Signal or the footer — nothing is removed. */
(function(){
  var nav=[['🏠 Portfolio','/'],['💼 Work','/work/'],['📝 Blog','/blog/'],['📰 Daily Signal','/insights/'],['🚀 Hire Me','/#freelance'],['⬇️ Resume','/Sumedh_Lokhande_Resume_Updated.pdf']];
  var here=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.menu,.top-tabs').forEach(function(c){
    c.innerHTML='';
    nav.forEach(function(x){
      var a=document.createElement('a');a.href=x[1];a.textContent=x[0];
      if(x[1]==='/Sumedh_Lokhande_Resume_Updated.pdf'){a.setAttribute('download','');a.className='tab-resume';}
      if(x[1]==='/#freelance'){a.className='tab-resume hire-me-link';}
      var p=x[1].split('#')[0];
      if(p===here||(p==='/'&&here==='/'))a.setAttribute('aria-current','page');
      c.appendChild(a);
    });
  });
  var foot=[['About','/about/'],['Contact','/contact/'],['Game','/game/'],['YouTube','https://youtube.com/@sumedhlokhande'],['Open Source','/open-source/'],['Incident Agent','/incident-agent/'],['Incident Room','/incident-room/'],['Fintech Guide','/fintech/'],['Live News','/insights/live-wire/'],['Sports','/insights/sports/'],['Daily Signal','/insights/']];
  var fl=document.querySelector('footer .links');
  if(fl){foot.forEach(function(x){
    var exists=Array.prototype.some.call(fl.querySelectorAll('a'),function(a){return a.textContent.trim()===x[0];});
    if(!exists){var a=document.createElement('a');a.href=x[1];a.textContent=x[0];fl.appendChild(a);}
  });}
  var s=document.createElement('style');
  s.textContent='.menu,.top-tabs{flex-wrap:wrap;justify-content:flex-end}.menu a,.top-tabs a{white-space:nowrap}'
   +'.menu a.hire-me-link,.top-tabs a.hire-me-link{color:#03170d!important;background:linear-gradient(135deg,#34ff8c,#20d9ff);border-color:transparent!important;font-weight:800;border-radius:999px;padding:8px 14px}'
   +'@media(max-width:900px){.top-tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;-webkit-overflow-scrolling:touch}.menu{display:none}.menu.open{display:flex;flex-direction:column;align-items:stretch}}';
  document.head.appendChild(s);
})();
