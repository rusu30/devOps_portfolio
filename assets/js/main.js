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

/* Translate bar (23 Dec 2026): English / Hindi / Telugu / Tamil / Marathi on
   every page that loads main.js. Buttons set the googtrans cookie and reload;
   the Google Translate element then translates the whole page in place.
   Pages with their own language bar (Fintech guide) keep theirs — we only
   repair their old translate.google.com/translate links, which no longer work. */
(function(){
  function setLang(lang){
    var host=location.hostname;
    var domains=['',host,'.'+host.replace(/^www\./,'')];
    domains.forEach(function(d){
      var base='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT'+(d?';domain='+d:'');
      document.cookie=base;
      if(lang&&lang!=='en'){
        document.cookie='googtrans=/en/'+lang+';path=/'+(d?';domain='+d:'');
      }
    });
    location.reload();
  }
  window.__sumedhSetLang=setLang;
  // Repair dead Google Translate proxy links (Fintech Telugu/Tamil buttons)
  document.querySelectorAll('a[href*="translate.google.com/translate"]').forEach(function(a){
    var m=a.href.match(/[?&]tl=([a-z-]+)/);
    if(m){a.removeAttribute('target');a.href='#';a.addEventListener('click',function(e){e.preventDefault();setLang(m[1]);});}
  });
  var current=(document.cookie.match(/googtrans=\/en\/([a-z-]+)/)||[])[1]||'en';
  if(current!=='en'||true){
    var holder=document.createElement('div');
    holder.id='google_translate_element';
    holder.style.display='none';
    document.body.appendChild(holder);
    window.googleTranslateElementInit=function(){
      new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'en,hi,te,ta,mr',autoDisplay:false},'google_translate_element');
    };
    var sc=document.createElement('script');
    sc.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(sc);
  }
  if(document.querySelector('.lang-bar,#langbar')) return; // page has its own bar
  var langs=[['en','English'],['hi','हिंदी'],['te','తెలుగు'],['ta','தமிழ்'],['mr','मराठी']];
  var bar=document.createElement('div');
  bar.className='notranslate';
  bar.setAttribute('role','group');bar.setAttribute('aria-label','Translate this page');
  bar.style.cssText='display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;padding:8px 12px;font:600 13px system-ui,sans-serif';
  var label=document.createElement('span');label.textContent='🌐 Translate:';bar.appendChild(label);
  langs.forEach(function(x){
    var b=document.createElement('button');b.type='button';b.textContent=x[1];
    b.setAttribute('aria-pressed',current===x[0]?'true':'false');
    b.style.cssText='cursor:pointer;font:inherit;padding:5px 12px;border-radius:999px;border:1px solid #2b4470;background:'+(current===x[0]?'#34ff8c':'rgba(13,32,63,.85)')+';color:'+(current===x[0]?'#052414':'#f2f6ff');
    b.addEventListener('click',function(){setLang(x[0]);});
    bar.appendChild(b);
  });
  document.body.insertBefore(bar,document.body.firstChild);
  var st=document.createElement('style');
  st.textContent='.goog-te-banner-frame{display:none!important}body{top:0!important}.goog-tooltip{display:none!important}';
  document.head.appendChild(st);
})();
