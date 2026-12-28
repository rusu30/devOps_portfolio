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
  var nav=[['🏠 Portfolio','/'],['💼 Work','/work/'],['📝 Blog','/blog/'],['📰 Daily Signal','/insights/'],['🌐 Launch Your Website','/business-samples/'],['🚀 Hire Me','/#freelance'],['⬇️ Resume','/Sumedh_Lokhande_Resume_Updated.pdf']];
  var here=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.menu,.top-tabs').forEach(function(c){
    c.innerHTML='';
    nav.forEach(function(x){
      var a=document.createElement('a');a.href=x[1];a.textContent=x[0];
      if(x[1]==='/Sumedh_Lokhande_Resume_Updated.pdf'){a.setAttribute('download','');a.className='tab-resume';}
      if(x[1]==='/#freelance'){a.className='tab-resume hire-me-link';}
      var p=x[1].split('#')[0];
      if(x[1].indexOf('#')<0&&(p===here||(p==='/'&&here==='/')))a.setAttribute('aria-current','page');
      c.appendChild(a);
    });
  });
  var foot=[['About','/about/'],['Contact','/contact/'],['Game','/game/'],['YouTube','https://youtube.com/@sumedhlokhande'],['Open Source','/open-source/'],['Incident Agent','/incident-agent/'],['Incident Room','/incident-room/'],['Fintech Guide','/fintech/'],['Live News','/insights/live-wire/'],['Sports','/insights/sports/'],['Daily Signal','/insights/'],['Launch Your Website','/business-samples/']];
  var fl=document.querySelector('footer .links');
  if(fl){foot.forEach(function(x){
    var exists=Array.prototype.some.call(fl.querySelectorAll('a'),function(a){return a.textContent.trim()===x[0];});
    if(!exists){var a=document.createElement('a');a.href=x[1];a.textContent=x[0];fl.appendChild(a);}
  });}
  var s=document.createElement('style');
  s.textContent='.menu,.top-tabs{flex-wrap:wrap;justify-content:flex-end}.menu a,.top-tabs a{white-space:nowrap}'
   +'.menu a.hire-me-link,.top-tabs a.hire-me-link{color:#03170d!important;background:linear-gradient(135deg,#34ff8c,#20d9ff);border-color:transparent!important;font-weight:800;border-radius:999px;padding:8px 14px;box-shadow:0 4px 18px rgba(52,255,140,.45)}'
   +'@media(max-width:900px){.top-tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:4px}.top-tabs::-webkit-scrollbar{display:none}.menu{display:none}.menu.open{display:flex;flex-direction:column;align-items:stretch}}';
  document.head.appendChild(s);
})();

/* Brand logo (29 Dec 2026): locked SUMEDH Digital Solutions S icon
   before the site name in the header, on every page that loads main.js.
   Cream icon sits in a rounded square so it reads clean on the navy bar. */
(function(){
  var st=document.createElement('style');
  st.textContent='.brand{display:inline-flex!important;align-items:center;gap:10px}'
   +'.brand .brand-logo{width:38px;height:38px;border-radius:10px;flex:0 0 auto;box-shadow:0 2px 10px rgba(0,0,0,.35)}'
   +'@media(max-width:520px){.brand .brand-logo{width:32px;height:32px;border-radius:8px}}';
  document.head.appendChild(st);
  document.querySelectorAll('a.brand').forEach(function(b){
    if(b.querySelector('.brand-logo'))return;
    var img=document.createElement('img');
    img.src='/assets/img/logo-icon.svg';
    img.alt='SUMEDH Digital Solutions logo';
    img.width=38;img.height=38;img.className='brand-logo';
    b.insertBefore(img,b.firstChild);
  });
})();

/* Slim top bar (23 Dec 2026, Sumedh): ONE row, about 44px tall, no blank
   space above or below. Left: small "← Back" pill (hidden on the homepage).
   Right: small "🌐 English ▾" language pill, the same height as Back.
   The tabs/header sit directly below the bar with no gap.
   Languages: English / Hindi / Telugu / Tamil / Marathi on every page that
   loads main.js. Picking a language sets the googtrans cookie and reloads;
   the Google Translate element then translates the whole page in place and
   the choice is remembered. Google's own white banner stays hidden.
   News pages keep their 3-language rule (English / Hindi / Hinglish) in the
   same slim bar. Pages with their own language bar (Fintech guide) keep
   theirs; we only repair their old translate.google.com/translate links,
   which no longer work, and still show Back in the slim bar. */
(function(){
  var gst=document.createElement('style');
  gst.textContent='.goog-te-banner-frame,iframe.goog-te-banner-frame,.skiptranslate iframe{display:none!important;visibility:hidden!important;height:0!important}'
   +'body{top:0!important;position:static!important}'
   +'.goog-tooltip,.goog-tooltip:hover,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}'
   +'.goog-text-highlight{background:none!important;box-shadow:none!important}'
   +'#google_translate_element{display:none!important}'
   /* One slim bar: fixed 44px row, no margin, tabs directly below. */
   +'.site-topbar{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px;box-sizing:border-box;height:44px;min-height:44px;max-height:44px;margin:0!important;padding:0 12px!important;background:linear-gradient(90deg,#07162e,#0a1f3d)!important;border-bottom:1px solid rgba(201,162,39,.45);font:600 12.5px system-ui,-apple-system,sans-serif;position:relative;z-index:70}'
   +'.site-topbar+*{margin-top:0!important}'
   +'.site-topbar .site-topbar-btn{display:inline-flex;align-items:center;gap:5px;box-sizing:border-box;height:30px;min-height:30px;padding:0 12px;margin:0;cursor:pointer;font:inherit;line-height:1;white-space:nowrap;border-radius:999px;border:1px solid rgba(201,162,39,.75);background:rgba(255,255,255,.07);color:#f5ecd2;box-shadow:none;text-decoration:none}'
   +'.site-topbar .site-topbar-btn:hover,.site-topbar .site-topbar-btn:focus-visible{background:rgba(201,162,39,.22);color:#ffffff;outline:none}'
   +'.site-topbar .site-lang-wrap{position:relative;display:flex;align-items:center}'
   +'.site-topbar .site-lang-menu{display:none;position:absolute;top:calc(100% + 8px);right:0;min-width:168px;background:#0a1f3d;border:1px solid #c9a227;border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.35);overflow:hidden;padding:4px;z-index:80}'
   +'.site-topbar .site-lang-menu button{display:block;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;font:inherit;padding:9px 12px;border:0;border-radius:8px;background:transparent;color:#f2f6ff}'
   +'.site-topbar .site-lang-menu button:hover{background:rgba(201,162,39,.25)}'
   +'.site-topbar .site-lang-menu button[aria-selected="true"]{background:rgba(201,162,39,.18);color:#e8c766}'
   /* Old separate rows must never reappear. */
   +'.site-back-bar,.site-lang-wrap:not(.site-topbar .site-lang-wrap){display:none!important}';
  document.head.appendChild(gst);

  function langDropdown(langs,current,onPick,ariaLabel){
    var wrap=document.createElement('div');
    wrap.className='notranslate site-lang-wrap';
    var cur=langs.filter(function(x){return x[0]===current;})[0]||langs[0];
    var btn=document.createElement('button');
    btn.type='button';btn.className='site-topbar-btn';
    btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label',ariaLabel||'Translate this page');
    btn.textContent='🌐 '+cur[1]+' ▾';
    var menu=document.createElement('div');
    menu.className='site-lang-menu';
    menu.setAttribute('role','listbox');
    langs.forEach(function(x){
      var item=document.createElement('button');
      item.type='button';item.setAttribute('role','option');
      item.setAttribute('aria-selected',x[0]===current?'true':'false');
      item.textContent=(x[0]===current?'✓ ':'')+x[1];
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

  function backButton(){
    var path=location.pathname.replace(/index\.html$/,'');
    if(path==='/'||path==='') return null; // homepage: no Back button
    var b=document.createElement('button');
    b.type='button';b.className='site-topbar-btn site-back-btn';b.textContent='← Back';
    b.setAttribute('aria-label','Go back to previous page');
    b.addEventListener('click',function(){
      var ref=document.referrer;
      if(window.history.length>1&&ref&&new URL(ref).origin===location.origin){history.back();return;}
      var parts=path.replace(/\/$/,'').split('/').filter(Boolean);
      parts.pop();
      location.href=parts.length?'/'+parts.join('/')+'/':'/';
    });
    return b;
  }

  /* Build the single slim bar: Back on the left, language on the right,
     on the same line. Returns the right-hand slot so the news language
     dropdown can be swapped in place without touching Back. */
  function insertTopBar(langWrap){
    document.querySelectorAll('.site-back-bar').forEach(function(el){el.remove();});
    var existing=document.querySelector('.site-topbar');
    if(existing) return existing.querySelector('.site-topbar-right');
    var bar=document.createElement('div');
    bar.className='notranslate site-topbar';
    var left=document.createElement('div');
    left.className='site-topbar-left';
    left.style.cssText='display:flex;align-items:center;min-width:0';
    var back=backButton();
    if(back) left.appendChild(back);
    var right=document.createElement('div');
    right.className='site-topbar-right';
    right.style.cssText='display:flex;align-items:center;justify-content:flex-end;min-width:0';
    if(langWrap) right.appendChild(langWrap);
    bar.appendChild(left);bar.appendChild(right);
    document.body.insertBefore(bar,document.body.firstChild);
    return right;
  }

  /* News 3-language bar: Morning Signal news is written in Hinglish, so
     Google Translate (pageLanguage en) cannot give proper English or Hindi
     Devanagari. News pages embed #news-i18n JSON with en/hi arrays aligned
     to "main h1, main h2, main p" order (null = keep original); the original
     text is the Hinglish version. Buttons: English | हिंदी | Hinglish. */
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
      var newsLangs=[['en','English'],['hi','हिंदी'],['hinglish','Hinglish']];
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
      var slot;
      function pickNews(lang){
        apply(lang);
        slot.innerHTML='';
        slot.appendChild(langDropdown(newsLangs,lang,pickNews,'News language: English, Hindi, Hinglish'));
      }
      slot=insertTopBar(langDropdown(newsLangs,saved,pickNews,'News language: English, Hindi, Hinglish'));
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

  if(document.querySelector('.lang-bar,#langbar')){
    insertTopBar(null); // page has its own language bar; Back still shows
    return;
  }
  var langs=[['en','English'],['hi','हिंदी'],['te','తెలుగు'],['ta','தமிழ்'],['mr','मराठी']];
  insertTopBar(langDropdown(langs,current,function(lang){setLang(lang);},'Translate this page'));
})();

/* Liquid smooth transitions (25 Dec 2026, approved by Sumedh).
   Appended IIFE: injects its own styles/behaviour only.
   No content, price, link, layout, colour or translator changes.
   Rollback: remove this IIFE. */
(function () {
  var reduce = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // respect reduced-motion: no animation at all

  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var style = document.createElement('style');
  style.textContent =
    /* Page enter: gentle fade + rise (opacity/transform only).
       Applied to header/main/footer, never body, so fixed/sticky
       elements (mobile contact bar, sticky header) keep working. */
    '@keyframes liquidEnter{from{opacity:0;transform:translateY(20px)}' +
    'to{opacity:1;transform:none}}' +
    'header.site,main,footer{animation:liquidEnter .62s ' + EASE + ' both}' +
    /* Page leave: soft fade before internal navigation */
    'html.liquid-leaving header.site,html.liquid-leaving main,' +
    'html.liquid-leaving footer{opacity:0;transform:translateY(8px);' +
    'transition:opacity .28s ease,transform .28s ' + EASE + '}' +
    /* Tabs/nav: smooth colour/background + press feel.
       (A sliding pill is risky here: the menu wraps on desktop and
       scrolls sideways on phone, and Hire Me has its own gradient.
       Smooth state change gives the classy feel with zero layout risk.) */
    '.menu a,.top-tabs a{transition:color .3s ease,background-color .3s ease,' +
    'transform .25s ' + EASE + ';border-radius:999px}' +
    '.menu a[aria-current="page"]:not(.hire-me-link),.top-tabs a[aria-current="page"]:not(.hire-me-link)' +
    '{background:rgba(52,255,140,.14)}' +
    '.menu a:active,.top-tabs a:active{transform:scale(.96)}' +
    /* Buttons and cards */
    '.btn,button{transition:transform .25s ' + EASE + ',box-shadow .25s ease,' +
    'background-color .3s ease,border-color .3s ease,color .3s ease}' +
    '.btn:active,button:active{transform:scale(.97)}' +
    '.card{transition:transform .35s ' + EASE + ',border-color .3s ease,' +
    'box-shadow .35s ease}' +
    '.card:hover{transform:translateY(-4px)}' +
    /* Scroll reveal: class added by JS only, so no-JS = fully visible */
    '.liquid-reveal{opacity:0;transform:translateY(18px);' +
    'transition:opacity .55s ease,transform .55s ' + EASE + '}' +
    '.liquid-reveal.liquid-in{opacity:1;transform:none}';
  document.head.appendChild(style);

  /* Soft fade-out before internal navigation. Guards: only plain
     left-clicks on same-origin page links. External, mailto/tel,
     downloads/PDF, anchor-only, new-tab, modifier/middle click,
     translator and top-bar controls are never touched. */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    if (a.closest('.site-topbar')) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin) return;
    if (!/^https?:$/.test(url.protocol)) return;
    if (/\.(pdf|zip|png|jpe?g|svg|docx?|xlsx?)$/i.test(url.pathname)) return;
    if (url.pathname === location.pathname &&
        url.search === location.search) return; // anchor-only / same page
    e.preventDefault();
    document.documentElement.classList.add('liquid-leaving');
    var done = false;
    function go() { if (!done) { done = true; location.href = url.href; } }
    setTimeout(go, 280);
    setTimeout(go, 700); // fallback: navigation always happens
  });

  /* Back/forward cache: never return to a faded-out page */
  window.addEventListener('pageshow', function () {
    document.documentElement.classList.remove('liquid-leaving');
  });

  /* Scroll reveal, once per element */
  if ('IntersectionObserver' in window) {
    var els = document.querySelectorAll(
      'main section .card, main .grid > *, main .grid2 > *');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('liquid-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) {
      el.classList.add('liquid-reveal');
      io.observe(el);
    });
    /* Safety: reveal everything after 2.5s no matter what */
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('liquid-in'); });
    }, 2500);
  }
})();
