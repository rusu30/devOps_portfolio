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
      /* Active tab = current section. Portfolio only on home; section
         tabs stay active on their sub-pages (blog post -> Blog,
         clinic sample -> Launch Your Website, live-wire -> Daily
         Signal). Hire Me is an anchor, never the current page —
         that mix-up is what dimmed it before. */
      if(x[1].indexOf('#')<0&&x[1].indexOf('.pdf')<0&&
         ((p==='/'&&here==='/')||(p!=='/'&&here.indexOf(p)===0)))
        a.setAttribute('aria-current','page');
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
   +'.menu a:not(.hire-me-link),.top-tabs a:not(.hire-me-link){background:#0b2340;color:#fff;border:1.5px solid rgba(120,170,220,.45);border-radius:999px}'
   +'.menu a[aria-current="page"]:not(.hire-me-link),.top-tabs a[aria-current="page"]:not(.hire-me-link){background:rgba(20,90,50,.55)!important;color:#3dff8f!important;border:2px solid #2fe673!important;font-weight:800;box-shadow:0 0 16px rgba(47,230,115,.45)}'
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
   +'.site-topbar{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px;box-sizing:border-box;height:56px;min-height:56px;max-height:56px;margin:0!important;padding:0 12px!important;background:linear-gradient(90deg,#07162e,#0a1f3d)!important;border-bottom:1px solid rgba(201,162,39,.45);font:600 14px system-ui,-apple-system,sans-serif;position:relative;z-index:70}'
   +'.site-topbar+*{margin-top:0!important}'
   +'.site-topbar .site-topbar-btn{display:inline-flex;align-items:center;gap:5px;box-sizing:border-box;height:40px;min-height:40px;padding:0 18px;margin:0;cursor:pointer;font:inherit;line-height:1;white-space:nowrap;border-radius:999px;border:1px solid rgba(201,162,39,.75);background:rgba(255,255,255,.07);color:#f5ecd2;box-shadow:none;text-decoration:none}'
   +'.site-topbar .site-back-btn{background:#0c2a1a;border:1.5px solid #2ee66b;color:#2ee66b;font-size:15px;font-weight:700;padding:0 20px;box-shadow:0 0 12px rgba(46,230,107,.28)}'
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
    '{background:rgba(20,90,50,.55)!important;color:#3dff8f!important;' +
    'border:2px solid #2fe673!important;font-weight:800;' +
    'box-shadow:0 0 16px rgba(47,230,115,.45)}' +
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

/* Button colours (29 Dec 2026, Sumedh screenshot): nav tabs stay
   navy/white and the clicked (active) tab turns green — border,
   text and glow, like Portfolio in his screenshot. Page CTA buttons
   share one premium navy-teal gradient; WhatsApp buttons stay
   WhatsApp green with the icon for recognition.
   Not touched: slim top bar (Back / language), language menu.
   Rollback: remove this IIFE. */
(function(){
  var st=document.createElement('style');
  st.textContent=
    '.btn,.btn-gold,.btn-dark,.btn-ghost,.btn-wa,.wa-btn,.call-btn,.view-btn,'
    +'.back-btn,.cta,.cta-btn,.enquiry-btn,.package-btn,.sample-btn,'
    +'button[type="submit"],input[type="submit"],a[class*="btn"]'
    +'{background:linear-gradient(135deg,#0a2a52,#0e7c86)!important;'
    +'color:#fff!important;border-color:transparent!important;'
    +'font-weight:800!important;text-decoration:none!important;'
    +'box-shadow:0 4px 18px rgba(14,124,134,.35)!important;'
    +'min-height:44px}'
    +'.btn-wa,.wa-btn,a[href*="wa.me"],a[href*="api.whatsapp.com"]'
    +'{background:#0b6e39!important;color:#fff!important;'
    +'box-shadow:0 4px 18px rgba(11,110,57,.4)!important}'
    +'.btn:hover,.wa-btn:hover,.call-btn:hover,.view-btn:hover,'
    +'button[type="submit"]:hover{filter:brightness(1.06)}'
    +'.wa-icon{display:inline-block;vertical-align:-3px;margin-right:7px}';
  document.head.appendChild(st);
  var WA='<svg class="wa-icon" width="18" height="18" viewBox="0 0 24 24" '
    +'fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 '
    +'11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 '
    +'0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2m0 18.13h-.01a'
    +'8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 '
    +'3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 '
    +'8.23m4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28"/></svg>';
  document.querySelectorAll('a[href*="wa.me"],a[href*="api.whatsapp.com"]').forEach(function(a){
    if(a.querySelector('.wa-icon'))return;
    a.insertAdjacentHTML('afterbegin',WA);
  });
})();


/* Portfolio Preview design on every non-homepage page (29 Dec 2026 night,
   Sumedh: "Baki pages la pan same design lav"). Exact preview header
   (brand + tabs + animated Launch tab), footer, navy/purple theme and
   motion from portfolio-preview.html. Homepage is untouched (it is the
   preview itself). CRITICAL: the slim top bar with the big green
   Back button and English pill is MOVED inside the preview header,
   never hidden — hiding it was his earlier complaint. Page content,
   URLs, titles, Live Wire and translator are unchanged. Site links
   open in the same tab. Rollback: remove this IIFE. */
(function(){
  var path=location.pathname.replace(/index\.html$/,'');
  if(path==='/'||path==='') return; // homepage already perfect
  if(document.querySelector('.md-topbar')) return;

  var font=document.createElement('link');
  font.rel='stylesheet';
  font.href='https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=Bricolage+Grotesque:wght@700;800&display=swap';
  document.head.appendChild(font);

  var css=''
  +'html{scroll-behavior:smooth}'
  +'body.md-exact{background:#060d20!important;color:#f4f1e8;font-family:"Archivo",system-ui,sans-serif;overflow-x:hidden}'
  /* preview header */
  +'.md-topbar{position:sticky;top:0;z-index:60;background:#081426;border-bottom:1px solid #16304f}'
  +'.md-topbar .md-wrap{max-width:1340px;margin:0 auto;padding:0 20px}'
  /* slim bar (Back + English) lives inside, always visible, big and green */
  +'.md-topbar .site-topbar{display:flex!important;align-items:center!important;justify-content:space-between!important;height:56px;min-height:56px;padding:8px 0 2px!important;background:transparent!important;border-bottom:0!important;position:relative;z-index:70}'
  +'.md-topbar .site-back-btn{display:inline-flex!important;align-items:center;min-height:40px;padding:8px 20px!important;background:#0c2a1a!important;border:1.5px solid #2ee66b!important;color:#2ee66b!important;font-size:15px!important;font-weight:700;border-radius:999px;box-shadow:0 0 12px rgba(46,230,107,.28);cursor:pointer}'
  +'.md-brand-row{display:flex;align-items:center;gap:18px;padding:10px 0 14px}'
  +'.md-brand{display:inline-flex;align-items:center;gap:11px;text-decoration:none;flex:none;font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.28rem;color:#fff}'
  +'.md-brand img{width:40px;height:40px;border-radius:11px;display:block}'
  +'.md-brand span{color:#2ee66b}'
  +'.md-topnav{display:flex;gap:8px;margin-left:auto;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:4px 2px;mask-image:linear-gradient(90deg,#000 92%,transparent)}'
  +'.md-topnav::-webkit-scrollbar{display:none}'
  +'.md-topnav a{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:11px 16px;border-radius:999px;background:#10263f;border:1.5px solid #1e3a5c;color:#e8f1fb;text-decoration:none;font-weight:700;font-size:.95rem;white-space:nowrap;transition:transform .25s cubic-bezier(.34,1.56,.64,1),border-color .25s ease,box-shadow .25s ease,background-color .25s ease;animation:mdTabIn .55s cubic-bezier(.22,1,.36,1) both}'
  +'.md-topnav a:nth-child(1){animation-delay:.05s}.md-topnav a:nth-child(2){animation-delay:.11s}.md-topnav a:nth-child(3){animation-delay:.17s}.md-topnav a:nth-child(4){animation-delay:.23s}.md-topnav a:nth-child(5){animation-delay:.29s}.md-topnav a:nth-child(6){animation-delay:.35s}.md-topnav a:nth-child(7){animation-delay:.41s}'
  +'@keyframes mdTabIn{from{opacity:0;transform:translateY(-16px) scale(.9)}60%{opacity:1;transform:translateY(2px) scale(1.03)}to{opacity:1;transform:translateY(0) scale(1)}}'
  +'.md-topnav a:hover{border-color:#2ee66b;transform:translateY(-3px) scale(1.04);box-shadow:0 8px 22px rgba(46,230,107,.35)}'
  +'.md-topnav a:active{transform:scale(.94);transition-duration:.1s}'
  +'.md-topnav a[aria-current="page"]{border-color:#2ee66b;color:#2ee66b;background:#0c2a1a;animation:mdTabIn .55s cubic-bezier(.22,1,.36,1) both,mdActiveGlow 2.4s ease-in-out .8s infinite}'
  +'@keyframes mdActiveGlow{0%,100%{box-shadow:0 0 10px rgba(46,230,107,.3)}50%{box-shadow:0 0 22px rgba(46,230,107,.65)}}'
  +'.md-brand,.md-topbar .site-back-btn{animation:mdTabIn .55s cubic-bezier(.22,1,.36,1) both;transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s ease}'
  +'.md-topbar .site-back-btn:hover{transform:translateX(-3px) scale(1.03)}'
  +'.md-topbar .site-back-btn:active{transform:scale(.94)}'
  +'.md-topnav a.md-hire{background:linear-gradient(90deg,#2ee66b,#19d3da);border-color:transparent;color:#06281c}'
  +'.md-topnav a.md-launch{position:relative;overflow:hidden;isolation:isolate;color:#fff;border-color:rgba(196,77,255,.75);background:linear-gradient(92deg,#5b3df0,#c44dff 55%,#5b3df0);background-size:220% 100%;animation:mdTabIn .55s cubic-bezier(.22,1,.36,1) .29s both,mdLaunchPulse 2.6s ease-in-out .9s infinite}'
  +'.md-topnav a.md-launch::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%);transform:translateX(-130%);animation:mdLaunchShine 2.6s ease-in-out infinite}'
  +'@keyframes mdLaunchPulse{0%,100%{transform:scale(1);background-position:0% 0;box-shadow:0 0 10px rgba(196,77,255,.45),0 0 22px rgba(124,77,255,.3)}50%{transform:scale(1.035);background-position:100% 0;box-shadow:0 0 18px rgba(196,77,255,.85),0 0 38px rgba(124,77,255,.55)}}'
  +'@keyframes mdLaunchShine{0%,18%{transform:translateX(-130%)}55%,100%{transform:translateX(130%)}}'
  +'.md-topnav a.md-launch:active{transform:scale(.95)}'
  +'@media(max-width:900px){.md-brand-row{flex-wrap:wrap;gap:10px}.md-topnav{margin-left:0;width:100%}.md-brand{font-size:1.12rem}}'
  +'@media(prefers-reduced-motion:reduce){.md-topnav a,.md-topnav a.md-launch,.md-topnav a.md-launch::after,.md-brand,.md-topbar .site-back-btn{animation:none;transition:none}.md-topnav a:hover,.md-topnav a:active,.md-topbar .site-back-btn:hover,.md-topbar .site-back-btn:active{transform:none}}'
  /* scroll progress, preview style */
  +'.md-progress{position:fixed;top:0;left:0;height:3px;width:100%;z-index:90;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#5b3df0,#c44dff,#2ee66b)}'
  /* original site header/footer replaced by preview ones; page-specific
     in-page nav (business-samples header.topbar, incident hero) stays */
  +'body.md-exact header.site{display:none!important}'
  +'body.md-exact .top-tabs{display:none!important}'
  +'body.md-exact footer:not(.md-footer){display:none!important}'
  /* navy/purple theme on page content */
  +'body.md-exact main{background:radial-gradient(1100px 620px at 82% 0%,rgba(91,61,240,.22),transparent 62%),radial-gradient(800px 520px at 8% 30%,rgba(196,77,255,.10),transparent 60%),linear-gradient(180deg,#08122b,#060d20 60%)}'
  +'body.md-exact h1,body.md-exact h2,body.md-exact h3{font-family:"Bricolage Grotesque","Archivo",sans-serif}'
  +'body.md-exact main a{color:#8fe388}'
  +'body.md-exact:not(.md-business) main .card,body.md-exact:not(.md-business) main .panel{background:#0c1836;border:1px solid #1e2c52;border-radius:18px}'
  +'/* business-samples: white cards -> navy design, readable text (his screenshot 29 Dec night) */'
  +'body.md-business main .manager{background:transparent}'
  +'body.md-business main .step,body.md-business main .faq details,body.md-business main .card,body.md-business main .terms-box,body.md-business main .free-box,body.md-business main .billing-points li,body.md-business main .manager-points li,body.md-business main .manager .pack,body.md-business main .packages .pack.featured{background:#0c1836;color:#f4f1e8;border:1px solid #26386b;box-shadow:0 14px 34px rgba(0,0,0,.35)}'
  +'body.md-business main .step h3,body.md-business main .faq summary,body.md-business main .card h3,body.md-business main .terms-box h3,body.md-business main .free-box h3,body.md-business main .billing-points b,body.md-business main .manager-points b,body.md-business main .pack h3,body.md-business main .pack .amount{color:#ffffff}'
  +'body.md-business main .step p,body.md-business main .faq details p,body.md-business main .card p,body.md-business main .terms-box ul,body.md-business main .free-box .free-sub,body.md-business main .free-honest,body.md-business main .billing-points p,body.md-business main .manager-points p,body.md-business main .sec-head p{color:#b8c7df}'
  +'body.md-business main .step .num{color:#f2cd8a}'
  +'body.md-business main .sec-head .kicker{color:#f2cd8a}'
  +'body.md-business main .card ul li{background:#10263f;border-color:#26386b;color:#dbe7f5}'
  +'body.md-business main .card .from{color:#93a3c4}body.md-business main .card .from b{color:#ffffff}'
  +'body.md-business main .card .foot{border-top-color:#26386b}'
  +'body.md-business main .card-wa{color:#3dff8f;border-color:#2ee66b}body.md-business main .card-wa:hover{background:rgba(46,230,107,.12)}'
  +'body.md-business main .filters button{background:#10263f;border-color:#26386b;color:#dbe7f5}'
  +'body.md-business main .filters button.active{background:#2ee66b;border-color:#2ee66b;color:#06281c}'
  +'body.md-business main .free-honest{border-top-color:#26386b}body.md-business main .free-honest b{color:#ffffff}'
  +'body.md-business main .terms-box li::before,body.md-business main .pack ul li::before{color:#f2cd8a}'
  +'body.md-business main .pack.featured .bill-link{color:#f2cd8a}'
  +'body.md-business main .bill{color:#14213d}body.md-business main .bill h3,body.md-business main .bill .bill-row b{color:#14213d}'
  +'body.md-exact img{max-width:100%}'
  +'body.md-exact table{display:block;overflow-x:auto}'
  /* morning-signal pages: full-width header/footer, readable column */
  +'body.md-morning{max-width:none!important;margin:0!important;padding:0!important}'
  +'body.md-morning>*:not(.md-topbar):not(.md-footer):not(.md-progress):not(script){max-width:760px;margin-left:auto;margin-right:auto;padding-left:20px;padding-right:20px}'
  /* preview footer */
  +'.md-footer{background:#081426;border-top:1px solid #16304f;padding:44px 0 34px;margin-top:56px;color:#a7b2cc}'
  +'.md-footer .md-wrap{max-width:1240px;margin:0 auto;padding:0 20px}'
  +'.md-footer .md-f-intro{max-width:760px;line-height:1.6}'
  +'.md-footer .md-f-intro b{color:#f4f1e8}'
  +'.md-f-links{list-style:none;display:flex;flex-wrap:wrap;gap:10px 22px;padding:0;margin:22px 0}'
  +'.md-f-links a{color:#dbe7f5;text-decoration:none;font-weight:600}'
  +'.md-f-links a:hover{color:#2ee66b}'
  +'.md-f-copy{color:#8fa8c4;font-size:.9rem}';
  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);
  document.body.classList.add('md-exact');
  if(path.indexOf('/business-samples/')===0) document.body.classList.add('md-business');
  if(path.indexOf('morning-signal')>-1) document.body.classList.add('md-morning');

  /* header: exact preview brand + tabs, same-tab links */
  var tabs=[['🏠 Portfolio','/'],['💼 Work','/work/'],['📝 Blog','/blog/'],
    ['📰 Daily Signal','/insights/'],['🌐 Launch Your Website','/business-samples/'],
    ['🚀 Hire Me','/#freelance'],['⬇️ Resume','/Sumedh_Lokhande_Resume_Updated.pdf']];
  var header=document.createElement('header');
  header.className='md-topbar notranslate';
  var navHtml=tabs.map(function(t){
    var cls=t[1]==='/business-samples/'?' class="md-launch"':(t[1]==='/#freelance'?' class="md-hire"':'');
    var cur='';
    if(t[1].indexOf('#')<0&&t[1].indexOf('.pdf')<0&&t[1]!=='/'&&path.indexOf(t[1])===0) cur=' aria-current="page"';
    return '<a'+cls+cur+' href="'+t[1]+'">'+t[0]+'</a>';
  }).join('');
  header.innerHTML='<div class="md-wrap"><div class="md-lang-slot"></div>'
    +'<div class="md-brand-row"><a class="md-brand" href="/">'
    +'<img src="/assets/img/logo-icon.svg" alt="SUMEDH Digital Solutions logo" width="40" height="40">'
    +'Sumedh&nbsp;<span>Lokhande</span></a>'
    +'<nav class="md-topnav" aria-label="Main tabs">'+navHtml+'</nav></div></div>';
  document.body.insertBefore(header,document.body.firstChild);

  /* move slim bar (Back + English) into the header — never hide it.
     If a page has no slim bar yet, build a Back pill ourselves. */
  var slot=header.querySelector('.md-lang-slot');
  var bar=document.querySelector('.site-topbar');
  if(bar){ slot.appendChild(bar); }
  else{
    var fb=document.createElement('div');
    fb.className='site-topbar';
    fb.innerHTML='<div><a class="site-back-btn" href="/" aria-label="Back to homepage" style="text-decoration:none">← Back</a></div><div></div>';
    slot.appendChild(fb);
  }
  /* incident-room has its own plain Back div; the header one replaces it */
  document.querySelectorAll('body > div.notranslate > button').forEach(function(b){
    if(b.textContent.indexOf('Back')>-1) b.parentNode.style.display='none';
  });

  /* footer: exact preview footer, same-tab site links */
  var foot=[['Resume','/Sumedh_Lokhande_Resume_Updated.pdf'],['Email','mailto:sumedhkl30@gmail.com'],
    ['LinkedIn','https://www.linkedin.com/in/sumedh-l-8ab91527b','_blank'],['GitHub','https://github.com/rusu30','_blank'],
    ['About','/about/'],['Contact','/contact/'],['Blog','/blog/'],['Daily Signal','/insights/'],
    ['Launch Your Website','/business-samples/'],['Work','/work/'],['Open Source','/open-source/'],
    ['Live Wire','/insights/live-wire/'],['Incident Agent','/incident-agent/'],['Incident Room','/incident-room/'],
    ['Game','/game/'],['Hire Me','/#freelance'],['Privacy Policy','/privacy-policy/'],['Terms','/terms/'],
    ['Disclaimer','/disclaimer/'],['YouTube','https://youtube.com/@sumedhlokhande','_blank'],
    ['Instagram','https://www.instagram.com/monklife_teachings/','_blank'],
    ['Facebook','https://www.facebook.com/sumedh.lokhande.56/','_blank'],
    ['X','https://x.com/Freak35868338','_blank'],['Fintech Guide','/fintech/'],
    ['Live News','/insights/live-wire/'],['Sports','/insights/sports/']];
  var footer=document.createElement('footer');
  footer.className='md-footer';
  footer.innerHTML='<div class="md-wrap">'
    +'<p class="md-f-intro"><b>Sumedh Keshavrao Lokhande</b> — SRE / Cloud / Platform Engineer based in Hyderabad, India. I also publish DevOps lessons as <em>Production Down Hai by Sumedh</em>.</p>'
    +'<ul class="md-f-links">'+foot.map(function(f){
        return '<li><a href="'+f[1]+'"'+(f[2]?' target="_blank" rel="noopener"':'')+'>'+f[0]+'</a></li>';
      }).join('')+'</ul>'
    +'<p class="md-f-copy">© 2026 Sumedh Keshavrao Lokhande.</p></div>';
  document.body.appendChild(footer);

  /* site links open in the same tab, inside the website */
  document.querySelectorAll('a[target="_blank"]').forEach(function(a){
    try{
      var u=new URL(a.href,location.href);
      if(u.origin===location.origin) a.removeAttribute('target');
    }catch(e){}
  });

  /* scroll progress motion */
  var prog=document.createElement('div');
  prog.className='md-progress';
  prog.setAttribute('aria-hidden','true');
  document.body.appendChild(prog);
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    prog.style.transform='scaleX('+(max>0?(h.scrollTop/max):0)+')';
  }
  document.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
})();
