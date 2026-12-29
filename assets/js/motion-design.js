/* motion-design.js — exact Portfolio Preview header/footer/theme on every
   page except the homepage (homepage is the preview itself, static).
   Header/footer markup copied verbatim from the approved preview. */
(function(){
  'use strict';
  if (window.__mdExact) return; window.__mdExact = true;
  var path = window.location.pathname;
  if (path === '/' || path === '/index.html') return;
  var HEADER = "<header class=\"md-topbar\">\n  <div class=\"md-wrap\">\n    <div class=\"md-lang-row\">\n      <div class=\"md-lang-wrap\">\n        <button class=\"md-lang-pill\" id=\"mdLangBtn\" aria-haspopup=\"true\" aria-expanded=\"false\">\ud83c\udf10 English \u25be</button>\n        <div class=\"md-lang-menu\" id=\"mdLangMenu\" role=\"menu\">\n          <a href=\"#\" data-lang=\"en\">English</a>\n          <a href=\"#\" data-lang=\"hi\">\u0939\u093f\u0902\u0926\u0940 (Hindi)</a>\n          <a href=\"#\" data-lang=\"te\">\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41 (Telugu)</a>\n          <a href=\"#\" data-lang=\"ta\">\u0ba4\u0bae\u0bbf\u0bb4\u0bcd (Tamil)</a>\n          <a href=\"#\" data-lang=\"mr\">\u092e\u0930\u093e\u0920\u0940 (Marathi)</a>\n        </div>\n      </div>\n    </div>\n    <div class=\"md-brand-row\">\n      <a class=\"md-brand\" href=\"/\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDQ4IDIwNDgiIHdpZHRoPSIyMDQ4IiBoZWlnaHQ9IjIwNDgiPgo8dGl0bGU+U1VNRURIIERpZ2l0YWwgU29sdXRpb25zIOKAlCBTIGljb248L3RpdGxlPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJiZ0dyYWQiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGQ0Y5RjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGQkY4RjUiLz48L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9Im5hdnlHcmFkIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMEMyRTVBIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDExQTM4Ii8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJ0ZWFsR3JhZCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAwRThDQSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwQjJBNCIvPjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjIwNDgiIGhlaWdodD0iMjA0OCIgZmlsbD0iI0ZCRjhGNSIvPgo8Y2lyY2xlIGN4PSIxMDI0IiBjeT0iMTAyNCIgcj0iOTYwIiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDk2OEEiIHN0cm9rZS13aWR0aD0iMTAiLz4KPHBvbHlnb24gcG9pbnRzPSIxMTQ2LjQsNjMzLjMgMTQyMy44LDc5My41IDE0MjMuOCw4OTMuNCAxNjUyLjMsODkzLjQgMTY1Mi4zLDcyNy41IDE2NTEuNyw3MTUuNiAxNjQ5LjgsNzAzLjggMTY0Ni43LDY5Mi4yIDE2NDIuNCw2ODEuMSAxNjM3LjAsNjcwLjQgMTYzMC41LDY2MC40IDE2MjMuMCw2NTEuMSAxNjE0LjUsNjQyLjYgMTYwNS4yLDYzNS4xIDE1OTUuMiw2MjguNiAxMjYwLjYsNDM1LjUiIGZpbGw9IiMwMEJGQTgiLz4KPHBvbHlnb24gcG9pbnRzPSI5MDEuNiwxNDE0LjcgNjI0LjIsMTI1NC41IDYyNC4yLDExNTQuNiAzOTUuNywxMTU0LjYgMzk1LjcsMTMyMC41IDM5Ni4zLDEzMzIuNCAzOTguMiwxMzQ0LjIgNDAxLjMsMTM1NS44IDQwNS42LDEzNjYuOSA0MTEuMCwxMzc3LjYgNDE3LjUsMTM4Ny42IDQyNS4wLDEzOTYuOSA0MzMuNSwxNDA1LjQgNDQyLjgsMTQxMi45IDQ1Mi44LDE0MTkuNCA3ODcuNCwxNjEyLjUiIGZpbGw9IiMwMEJGQTgiLz4KPHBvbHlnb24gcG9pbnRzPSIxMjYwLjUsNDM1LjQgMTA4MS4wLDMzMi4wIDEwNzAuNCwzMjYuNiAxMDU5LjIsMzIyLjQgMTA0Ny43LDMxOS4zIDEwMzUuOSwzMTcuNCAxMDI0LjAsMzE2LjggMTAxMi4wLDMxNy40IDEwMDAuMiwzMTkuMyA5ODguNywzMjIuNCA5NzcuNiwzMjYuNyA5NjYuOSwzMzIuMSA0NTIuOCw2MjguNiA0NDIuOCw2MzUuMSA0MzMuNSw2NDIuNiA0MjUuMCw2NTEuMSA0MTcuNSw2NjAuMyA0MTEuMCw2NzAuNCA0MDUuNiw2ODEuMCA0MDEuMyw2OTIuMiAzOTguMiw3MDMuOCAzOTYuMyw3MTUuNiAzOTUuNyw3MjcuNSAzOTUuNywxMDEzLjEgMzk2LjUsMTAyNi43IDM5OC45LDEwNDAuMiA0MDIuOSwxMDUzLjIgNDA4LjUsMTA2NS43IDQxNS41LDEwNzcuNCA0MjMuOCwxMDg4LjIgNDMzLjMsMTA5Ny45IDQ0NC4wLDExMDYuNCA0NTUuNiwxMTEzLjYgNDY3LjksMTExOS40IDExMjguOSwxMzgwLjUgMTIxMi45LDExNjguMCA2MjQuMiw5MzUuNCA2MjQuMiw3OTMuNSAxMDI0LjAsNTYyLjkgMTE0Ni41LDYzMy40IiBmaWxsPSIjMEEyNTQwIi8+Cjxwb2x5Z29uIHBvaW50cz0iNzg3LjUsMTYxMi42IDk2Ny4wLDE3MTYuMCA5NzcuNiwxNzIxLjQgOTg4LjgsMTcyNS42IDEwMDAuMywxNzI4LjcgMTAxMi4xLDE3MzAuNiAxMDI0LjAsMTczMS4yIDEwMzYuMCwxNzMwLjYgMTA0Ny44LDE3MjguNyAxMDU5LjMsMTcyNS42IDEwNzAuNCwxNzIxLjMgMTA4MS4xLDE3MTUuOSAxNTk1LjIsMTQxOS40IDE2MDUuMiwxNDEyLjkgMTYxNC41LDE0MDUuNCAxNjIzLjAsMTM5Ni45IDE2MzAuNSwxMzg3LjcgMTYzNy4wLDEzNzcuNiAxNjQyLjQsMTM2Ny4wIDE2NDYuNywxMzU1LjggMTY0OS44LDEzNDQuMiAxNjUxLjcsMTMzMi40IDE2NTIuMywxMzIwLjUgMTY1Mi4zLDEwMzQuOSAxNjUxLjUsMTAyMS4zIDE2NDkuMSwxMDA3LjggMTY0NS4xLDk5NC44IDE2MzkuNSw5ODIuMyAxNjMyLjUsOTcwLjYgMTYyNC4yLDk1OS44IDE2MTQuNyw5NTAuMSAxNjA0LjAsOTQxLjYgMTU5Mi40LDkzNC40IDE1ODAuMSw5MjguNiA5MTkuMSw2NjcuNSA4MzUuMSw4ODAuMCAxNDIzLjgsMTExMi42IDE0MjMuOCwxMjU0LjUgMTAyNC4wLDE0ODUuMSA5MDEuNSwxNDE0LjYiIGZpbGw9IiMwQTI1NDAiLz4KPC9zdmc+\" alt=\"SUMEDH Digital Solutions logo\" width=\"40\" height=\"40\">Sumedh&nbsp;<span>Lokhande</span></a>\n      <nav class=\"md-topnav\" aria-label=\"Main tabs\">\n        <a href=\"/\">\ud83c\udfe0 Portfolio</a>\n        <a href=\"https://sumedhlokhande.in/work/\" target=\"_blank\" rel=\"noopener\">\ud83d\udcbc Work</a>\n        <a href=\"https://sumedhlokhande.in/blog/\" target=\"_blank\" rel=\"noopener\">\ud83d\udcdd Blog</a>\n        <a href=\"https://sumedhlokhande.in/insights/\" target=\"_blank\" rel=\"noopener\">\ud83d\udcf0 Daily Signal</a>\n        <a href=\"https://sumedhlokhande.in/business-samples/\" target=\"_blank\" rel=\"noopener\">\ud83c\udf10 Launch Your Website</a>\n        <a class=\"md-hire\" href=\"https://sumedhlokhande.in/#freelance\" target=\"_blank\" rel=\"noopener\">\ud83d\ude80 Hire Me</a>\n        <a href=\"https://sumedhlokhande.in/Sumedh_Lokhande_Resume_Updated.pdf\" target=\"_blank\" rel=\"noopener\">\u2b07\ufe0f Resume</a>\n      </nav>\n    </div>\n  </div>\n</header>";
  var FOOTER = "<footer class=\"md-footer\">\n    <div class=\"md-wrap\">\n      <p class=\"md-f-intro\"><b>Sumedh Keshavrao Lokhande</b> \u2014 SRE / Cloud / Platform Engineer based in Hyderabad, India. I also publish DevOps lessons as <em>Production Down Hai by Sumedh</em>.</p>\n      <ul class=\"md-f-links\">\n        <li><a href=\"https://sumedhlokhande.in/Sumedh_Lokhande_Resume_Updated.pdf\" target=\"_blank\" rel=\"noopener\">Resume</a></li>\n        <li><a href=\"mailto:sumedhkl30@gmail.com\">Email</a></li>\n        <li><a href=\"https://www.linkedin.com/in/sumedh-l-8ab91527b\" target=\"_blank\" rel=\"noopener\">LinkedIn</a></li>\n        <li><a href=\"https://github.com/rusu30\" target=\"_blank\" rel=\"noopener\">GitHub</a></li>\n        <li><a href=\"https://sumedhlokhande.in/about/\" target=\"_blank\" rel=\"noopener\">About</a></li>\n        <li><a href=\"https://sumedhlokhande.in/contact/\" target=\"_blank\" rel=\"noopener\">Contact</a></li>\n        <li><a href=\"https://sumedhlokhande.in/blog/\" target=\"_blank\" rel=\"noopener\">Blog</a></li>\n        <li><a href=\"https://sumedhlokhande.in/insights/\" target=\"_blank\" rel=\"noopener\">Daily Signal</a></li>\n        <li><a href=\"https://sumedhlokhande.in/business-samples/\" target=\"_blank\" rel=\"noopener\">Launch Your Website</a></li>\n        <li><a href=\"https://sumedhlokhande.in/work/\" target=\"_blank\" rel=\"noopener\">Work</a></li>\n        <li><a href=\"https://sumedhlokhande.in/open-source/\" target=\"_blank\" rel=\"noopener\">Open Source</a></li>\n        <li><a href=\"https://sumedhlokhande.in/insights/live-wire/\" target=\"_blank\" rel=\"noopener\">Live Wire</a></li>\n        <li><a href=\"https://sumedhlokhande.in/incident-agent/\" target=\"_blank\" rel=\"noopener\">Incident Agent</a></li>\n        <li><a href=\"https://sumedhlokhande.in/incident-room/\" target=\"_blank\" rel=\"noopener\">Incident Room</a></li>\n        <li><a href=\"https://sumedhlokhande.in/game/\" target=\"_blank\" rel=\"noopener\">Game</a></li>\n        <li><a href=\"https://sumedhlokhande.in/#freelance\" target=\"_blank\" rel=\"noopener\">Hire Me</a></li>\n        <li><a href=\"https://sumedhlokhande.in/privacy-policy/\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a></li>\n        <li><a href=\"https://sumedhlokhande.in/terms/\" target=\"_blank\" rel=\"noopener\">Terms</a></li>\n        <li><a href=\"https://sumedhlokhande.in/disclaimer/\" target=\"_blank\" rel=\"noopener\">Disclaimer</a></li>\n        <li><a href=\"https://youtube.com/@sumedhlokhande\" target=\"_blank\" rel=\"noopener\">YouTube</a></li>\n        <li><a href=\"https://www.instagram.com/monklife_teachings/\" target=\"_blank\" rel=\"noopener\">Instagram</a></li>\n        <li><a href=\"https://www.facebook.com/sumedh.lokhande.56/\" target=\"_blank\" rel=\"noopener\">Facebook</a></li>\n        <li><a href=\"https://x.com/Freak35868338\" target=\"_blank\" rel=\"noopener\">X</a></li>\n        <li><a href=\"https://sumedhlokhande.in/fintech/\" target=\"_blank\" rel=\"noopener\">Fintech Guide</a></li>\n        <li><a href=\"https://sumedhlokhande.in/insights/live-wire/\" target=\"_blank\" rel=\"noopener\">Live News</a></li>\n        <li><a href=\"https://sumedhlokhande.in/insights/sports/\" target=\"_blank\" rel=\"noopener\">Sports</a></li>\n      </ul>\n      <p class=\"md-f-copy\">\u00a9 2026 Sumedh Keshavrao Lokhande.</p>\n    </div>\n  </footer>";
  function ready(fn){ if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fn,{once:true});} else fn(); }
  ready(function(){
    document.body.classList.add('md-exact-page');
    document.querySelectorAll('footer').forEach(function(el){ el.classList.add('md-old-chrome'); });
    document.querySelectorAll('header').forEach(function(el){
      /* Hide only the old site-tab header; keep page-specific headers
         (business-samples in-page nav, incident-room hero) visible. */
      var txt = el.textContent || '';
      if (/Portfolio/.test(txt) && /Resume/.test(txt)) el.classList.add('md-old-chrome');
    });
    var prog = document.createElement('div');
    prog.className = 'md-progress'; prog.setAttribute('aria-hidden','true');
    document.body.insertBefore(prog, document.body.firstChild);
    var hWrap = document.createElement('div'); hWrap.innerHTML = HEADER;
    var header = hWrap.firstElementChild;
    document.body.insertBefore(header, prog.nextSibling);
    var fWrap = document.createElement('div'); fWrap.innerHTML = FOOTER;
    document.body.appendChild(fWrap.firstElementChild);
    /* active tab */
    var key = '';
    if (path.indexOf('/work/')===0) key='/work/';
    else if (path.indexOf('/blog/')===0) key='/blog/';
    else if (path.indexOf('/insights/')===0 || path.indexOf('/daily-signal/')===0) key='/insights/';
    else if (path.indexOf('/business-samples/')===0) key='/business-samples/';
    header.querySelectorAll('.md-topnav a').forEach(function(a){
      try{
        var u = new URL(a.href, window.location.href);
        if (key && u.pathname === key) a.setAttribute('aria-current','page');
      }catch(e){}
    });
    /* language pill */
    var btn = document.getElementById('mdLangBtn'), menu = document.getElementById('mdLangMenu');
    if (btn && menu){
      btn.addEventListener('click', function(ev){
        ev.stopPropagation();
        var open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function(){ menu.classList.remove('open'); btn.setAttribute('aria-expanded','false'); });
      menu.querySelectorAll('a[data-lang]').forEach(function(a){
        a.addEventListener('click', function(ev){
          ev.preventDefault();
          var lang = a.getAttribute('data-lang'), host = window.location.hostname;
          ['', host, '.' + host.replace(/^www\./,'')].forEach(function(d){
            document.cookie = 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT' + (d?';domain='+d:'');
            if (lang && lang !== 'en') document.cookie = 'googtrans=/en/' + lang + ';path=/' + (d?';domain='+d:'');
          });
          window.location.reload();
        });
      });
    }
    /* scroll progress */
    function onScroll(){
      var max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = 'scaleX(' + (max>0 ? Math.min(1, window.scrollY/max) : 0) + ')';
    }
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    /* reveal on scroll */
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var targets = Array.prototype.slice.call(document.querySelectorAll('main section, main article, main .card'))
      .filter(function(el){ return !el.closest('.md-topbar,.md-footer'); });
    targets = targets.filter(function(el){ return !targets.some(function(o){ return o!==el && el.contains(o); }); });
    targets.forEach(function(el){ el.classList.add('md-reveal'); });
    if (reduced || !window.IntersectionObserver){
      targets.forEach(function(el){ el.classList.add('md-in'); });
    } else {
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('md-in'); io.unobserve(e.target);} });
      }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
      targets.forEach(function(el){ io.observe(el); });
    }
    /* hide any visible mobile-number text (hrefs untouched) */
    var RE = /(?:\+?\s?91[\s-]?)?84219[\s-]?20264/g;
    function scrub(root){
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes=[], n;
      while((n=w.nextNode())) nodes.push(n);
      nodes.forEach(function(node){
        if(!node.nodeValue || node.nodeValue.indexOf('84219')===-1) return;
        var par = node.parentElement; if(!par) return;
        if(/SCRIPT|STYLE|TEXTAREA|NOSCRIPT/.test(par.tagName)) return;
        var link = par.closest ? par.closest('a[href]') : null;
        var href = link ? (link.getAttribute('href')||'') : '';
        if(/^tel:/i.test(href)) node.nodeValue = node.nodeValue.replace(RE,'Call me');
        else if(/wa\.me|whatsapp/i.test(href)) node.nodeValue = node.nodeValue.replace(RE,'WhatsApp');
        else node.nodeValue = node.nodeValue.replace(RE,'').replace(/\s{2,}/g,' ');
      });
    }
    scrub(document.body);
    setTimeout(function(){ scrub(document.body); }, 800);
  });
})();
