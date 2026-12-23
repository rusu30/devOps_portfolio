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

/* Top nav is exactly 7 tabs on every page (Business Samples added 23 Dec 2026).
   Portfolio | Work | Blog | Daily Signal | Business Samples | Hire Me | Resume.
   Everything else (Open Source, Incident Agent, Incident Room, Fintech,
   Live News, Sports, About, Contact, Game, YouTube) lives inside Work,
   Daily Signal or the footer — nothing is removed. */
(function(){
  var nav=[['🏠 Portfolio','/'],['💼 Work','/work/'],['📝 Blog','/blog/'],['📰 Daily Signal','/insights/'],['🏢 Business Samples','/business-samples/'],['🚀 Hire Me','/#freelance'],['⬇️ Resume','/Sumedh_Lokhande_Resume_Updated.pdf']];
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
  var foot=[['About','/about/'],['Contact','/contact/'],['Game','/game/'],['YouTube','https://youtube.com/@sumedhlokhande'],['Open Source','/open-source/'],['Incident Agent','/incident-agent/'],['Incident Room','/incident-room/'],['Fintech Guide','/fintech/'],['Live News','/insights/live-wire/'],['Sports','/insights/sports/'],['Daily Signal','/insights/'],['Business Samples','/business-samples/']];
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
  /* News 3-language bar (23 Dec 2026, Sumedh): Morning Signal news is written
     in Hinglish, so Google Translate (pageLanguage en) cannot give proper
     English or Hindi Devanagari. News pages embed #news-i18n JSON with en/hi
     arrays aligned to "main h1, main h2, main p" order (null = keep original);
     original text is the Hinglish version. Buttons: English | हिंदी | Hinglish. */
  var newsData=document.getElementById('news-i18n');
  if(newsData){
    var dict=null; try{dict=JSON.parse(newsData.textContent);}catch(e){}
    if(dict&&dict.en&&dict.hi){
      // Clear any Google Translate cookie so GT never mangles this page.
      var host0=location.hostname;
      ['',host0,'.'+host0.replace(/^www\./,'')].forEach(function(d){
        document.cookie='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT'+(d?';domain='+d:'');
      });
      var els=Array.prototype.slice.call(document.querySelectorAll('main h1, main h2, main p'));
      var original=els.map(function(el){return el.innerHTML;});
      var langs=[['en','English'],['hi','हिंदी'],['hinglish','Hinglish']];
      var bar=document.createElement('div');
      bar.className='notranslate news-lang-bar';
      bar.setAttribute('role','group');bar.setAttribute('aria-label','News language: English, Hindi, Hinglish');
      bar.style.cssText='display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;padding:8px 12px;font:600 13px system-ui,sans-serif';
      var label=document.createElement('span');label.textContent='🌐 Translate:';bar.appendChild(label);
      var buttons={};
      function apply(lang){
        els.forEach(function(el,i){
          var v=(lang==='hinglish')?original[i]:(dict[lang]&&dict[lang][i]);
          el.innerHTML=(v===null||v===undefined)?original[i]:v;
        });
        document.documentElement.lang=(lang==='en')?'en':'hi';
        langs.forEach(function(x){
          var on=x[0]===lang, b=buttons[x[0]];
          b.setAttribute('aria-pressed',on?'true':'false');
          b.style.background=on?'#34ff8c':'rgba(13,32,63,.85)';
          b.style.color=on?'#052414':'#f2f6ff';
        });
        try{localStorage.setItem('news-lang',lang);}catch(e){}
      }
      langs.forEach(function(x){
        var b=document.createElement('button');b.type='button';b.textContent=x[1];
        b.style.cssText='cursor:pointer;font:inherit;padding:5px 12px;border-radius:999px;border:1px solid #2b4470;background:rgba(13,32,63,.85);color:#f2f6ff';
        b.addEventListener('click',function(){apply(x[0]);});
        buttons[x[0]]=b;bar.appendChild(b);
      });
      document.body.insertBefore(bar,document.body.firstChild);
      var saved='hinglish';
      try{saved=localStorage.getItem('news-lang')||'hinglish';}catch(e){}
      apply(['en','hi','hinglish'].indexOf(saved)>=0?saved:'hinglish');
      return; // news page: no Google Translate bar
    }
  }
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

/* Back button on every page (Sumedh, 23 Dec 2026): professional, top-left,
   history back with parent/home fallback. Hidden on homepage. */
(function(){
  var path=location.pathname.replace(/index\.html$/,'');
  if(path==='/'||path==='') return;
  if(document.querySelector('.site-back-btn')) return;
  var bar=document.createElement('div');
  bar.className='notranslate site-back-bar';
  bar.style.cssText='display:flex;align-items:center;padding:10px 16px;max-width:1200px;margin:0 auto;font:600 14px system-ui,sans-serif';
  var b=document.createElement('button');
  b.type='button';b.className='site-back-btn';b.textContent='← Back';
  b.setAttribute('aria-label','Go back to previous page');
  b.style.cssText='cursor:pointer;font:inherit;padding:8px 18px;border-radius:999px;border:1px solid #2b4470;background:rgba(13,32,63,.92);color:#f2f6ff;box-shadow:0 2px 10px rgba(0,0,0,.25)';
  b.addEventListener('mouseenter',function(){b.style.background='#34ff8c';b.style.color='#052414';});
  b.addEventListener('mouseleave',function(){b.style.background='rgba(13,32,63,.92)';b.style.color='#f2f6ff';});
  b.addEventListener('click',function(){
    var ref=document.referrer;
    if(window.history.length>1&&ref&&new URL(ref).origin===location.origin){history.back();return;}
    var parts=path.replace(/\/$/,'').split('/').filter(Boolean);
    parts.pop();
    location.href=parts.length?'/'+parts.join('/')+'/':'/';
  });
  bar.appendChild(b);
  document.body.insertBefore(bar,document.body.firstChild);
})();
