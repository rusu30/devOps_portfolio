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
   +'@media(max-width:900px){.top-tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:4px}.top-tabs::-webkit-scrollbar{display:none}.menu{display:none}.menu.open{display:flex;flex-direction:column;align-items:stretch}}';
  document.head.appendChild(s);
})();

/* Translate bar (23 Dec 2026): English / Hindi / Telugu / Tamil / Marathi on
   every page that loads main.js. Buttons set the googtrans cookie and reload;
   the Google Translate element then translates the whole page in place.
   Pages with their own language bar (Fintech guide) keep theirs — we only
   repair their old translate.google.com/translate links, which no longer work. */
(function(){
  /* Hide Google Translate's own white banner/tooltip always (professional look).
     Injected first so it applies even on pages with their own language bar. */
  var gst=document.createElement('style');
  gst.textContent='.goog-te-banner-frame,iframe.goog-te-banner-frame,.skiptranslate iframe{display:none!important;visibility:hidden!important;height:0!important}'
   +'body{top:0!important;position:static!important}'
   +'.goog-tooltip,.goog-tooltip:hover,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}'
   +'.goog-text-highlight{background:none!important;box-shadow:none!important}'
   +'#google_translate_element{display:none!important}';
  document.head.appendChild(gst);
  /* Small professional language dropdown: one navy-gold pill, menu on click. */
  function langDropdown(langs,current,onPick,ariaLabel){
    var wrap=document.createElement('div');
    wrap.className='notranslate site-lang-wrap';
    wrap.style.cssText='position:relative;display:flex;justify-content:flex-end;padding:6px 14px;font:600 13px system-ui,-apple-system,sans-serif;z-index:60';
    var cur=langs.filter(function(x){return x[0]===current;})[0]||langs[0];
    var btn=document.createElement('button');
    btn.type='button';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label',ariaLabel||'Translate this page');
    btn.textContent='🌐 '+cur[1]+' ▾';
    btn.style.cssText='cursor:pointer;font:inherit;padding:6px 14px;border-radius:999px;border:1px solid #c9a227;background:#0a1f3d;color:#f5ecd2;box-shadow:0 2px 8px rgba(0,0,0,.25);white-space:nowrap';
    var menu=document.createElement('div');
    menu.setAttribute('role','listbox');
    menu.style.cssText='display:none;position:absolute;top:calc(100% + 2px);right:14px;min-width:168px;background:#0a1f3d;border:1px solid #c9a227;border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.35);overflow:hidden;padding:4px';
    langs.forEach(function(x){
      var item=document.createElement('button');
      item.type='button';item.setAttribute('role','option');
      item.setAttribute('aria-selected',x[0]===current?'true':'false');
      item.textContent=(x[0]===current?'✓ ':'')+x[1];
      item.style.cssText='display:block;width:100%;text-align:left;cursor:pointer;font:inherit;padding:9px 12px;border:0;border-radius:8px;background:'+(x[0]===current?'rgba(201,162,39,.18)':'transparent')+';color:'+(x[0]===current?'#e8c766':'#f2f6ff');
      item.addEventListener('mouseenter',function(){item.style.background='rgba(201,162,39,.25)';});
      item.addEventListener('mouseleave',function(){item.style.background=(x[0]===current?'rgba(201,162,39,.18)':'transparent');});
      item.addEventListener('click',function(){menu.style.display='none';btn.setAttribute('aria-expanded','false');onPick(x[0]);});
      menu.appendChild(item);
    });
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var open=menu.style.display!=='block';
      menu.style.display=open?'block':'none';
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
    document.addEventListener('click',function(e){
      if(!wrap.contains(e.target)){menu.style.display='none';btn.setAttribute('aria-expanded','false');}
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'){menu.style.display='none';btn.setAttribute('aria-expanded','false');}
    });
    wrap.appendChild(btn);wrap.appendChild(menu);
    return wrap;
  }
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
      var saved='hinglish';
      try{saved=localStorage.getItem('news-lang')||'hinglish';}catch(e){}
      if(['en','hi','hinglish'].indexOf(saved)<0)saved='hinglish';
      function apply(lang){
        els.forEach(function(el,i){
          var v=(lang==='hinglish')?original[i]:(dict[lang]&&dict[lang][i]);
          el.innerHTML=(v===null||v===undefined)?original[i]:v;
        });
        document.documentElement.lang=(lang==='en')?'en':'hi';
        try{localStorage.setItem('news-lang',lang);}catch(e){}
      }
      var bar;
      function pickNews(lang){
        apply(lang);
        var fresh=langDropdown(langs,lang,pickNews,'News language: English, Hindi, Hinglish');
        bar.replaceWith(fresh);bar=fresh;
      }
      bar=langDropdown(langs,saved,pickNews,'News language: English, Hindi, Hinglish');
      document.body.insertBefore(bar,document.body.firstChild);
      apply(saved);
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
  var bar=langDropdown(langs,current,function(lang){setLang(lang);},'Translate this page');
  document.body.insertBefore(bar,document.body.firstChild);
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
