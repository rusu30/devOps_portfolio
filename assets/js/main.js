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

/* Work / Hire Me navigation: keep every section reachable on desktop and mobile. */
(function(){
  function norm(p){try{var u=new URL(p,location.href);return u.pathname.replace(/index\.html$/,'')+u.hash;}catch(e){return p;}}
  function has(c,h,l){return Array.prototype.some.call(c.querySelectorAll('a'),function(a){return norm(a.href)===norm(h)||a.textContent.trim().toLowerCase()===l.toLowerCase();});}
  function add(c,l,h,cls){if(!c||has(c,h,l))return;var a=document.createElement('a');a.href=h;a.textContent=l;if(cls)a.className=cls;var b=c.querySelector('a.btn');if(b&&c.classList.contains('menu')){c.insertBefore(a,b);}else{c.appendChild(a);}}
  var nav=[['Work','/work/'],['Blog','/blog/'],['Open Source','/open-source/'],['Insights','/insights/'],['Live Wire','/insights/live-wire/'],['Incident Agent','/incident-agent/'],['About','/about/'],['Contact','/contact/'],['Game','/game/']];
  var targets=Array.prototype.slice.call(document.querySelectorAll('.menu,.top-tabs'));var fl=document.querySelector('footer .links');if(fl)targets.push(fl);targets.forEach(function(c){nav.forEach(function(x){add(c,x[0],x[1]);});add(c,'Hire Me','/#freelance','hire-me-link');});
  var s=document.createElement('style');s.textContent='.menu{flex-wrap:wrap;justify-content:flex-end}.menu a{white-space:nowrap}.menu a.hire-me-link,.top-tabs a.hire-me-link,footer a.hire-me-link{color:#03170d!important;background:linear-gradient(135deg,#34ff8c,#20d9ff);border-color:transparent!important;font-weight:800;border-radius:999px}';document.head.appendChild(s);
})();
