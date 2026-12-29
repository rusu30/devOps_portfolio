/*
 * motion-design.js — sumedhlokhande.in
 * Vanilla JS, no libraries. Load after the existing main.js on every page.
 * Companion CSS owns the look via the .md-* classes used below.
 * This file never rewrites hrefs, forms, the translator, Live Wire or
 * WhatsApp buttons. A phone number only ever appears inside tel: hrefs.
 */
(function () {
  'use strict';

  if (window.__mdMotionDesign) return;
  window.__mdMotionDesign = true;

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReduced() { return reducedMotion.matches; }

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------ */
  /* Inline SVG symbols (brand-colour marks, decorative)                 */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    kubernetes:
      '<polygon points="24,3 40,10 45,26 37,41 20,45 7,36 4,19 12,7" fill="#326ce5"/>' +
      '<circle cx="24" cy="24" r="6.5" fill="none" stroke="#fff" stroke-width="2.6"/>' +
      '<path d="M24 8v10M38 15l-8 6M40 32l-10-4M28 41l-3-10M14 38l6-9M9 24h9M14 11l7 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
    docker:
      '<path d="M6 30c6 7 14 10 22 9 9-1 15-7 16-15l-6 2c-1-3-4-5-8-5H14c-4 0-7 3-8 9z" fill="#2496ed"/>' +
      '<g fill="#2496ed"><rect x="14" y="14" width="7" height="6"/><rect x="22" y="14" width="7" height="6"/><rect x="30" y="14" width="7" height="6"/><rect x="18" y="7" width="7" height="6"/><rect x="26" y="7" width="7" height="6"/></g>' +
      '<circle cx="15" cy="31" r="1.8" fill="#fff"/>',
    aws:
      '<text x="24" y="27" text-anchor="middle" font-size="17" font-weight="800" fill="#232f3e" font-family="Arial,sans-serif">aws</text>' +
      '<path d="M8 33c10 6 22 6 31-1" fill="none" stroke="#ff9900" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M36 27l4 4-6 2z" fill="#ff9900"/>',
    youtube:
      '<rect x="3" y="10" width="42" height="28" rx="8" fill="#ff0033"/>' +
      '<path d="M20 17l13 7-13 7z" fill="#fff"/>',
    instagram:
      '<rect x="7" y="7" width="34" height="34" rx="10" fill="none" stroke="#e1306c" stroke-width="4"/>' +
      '<circle cx="24" cy="24" r="8" fill="none" stroke="#f77737" stroke-width="4"/>' +
      '<circle cx="35" cy="13" r="3" fill="#833ab4"/>',
    facebook:
      '<circle cx="24" cy="24" r="21" fill="#1877f2"/>' +
      '<text x="24" y="37" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="Arial,sans-serif">f</text>',
    threads:
      '<circle cx="24" cy="24" r="21" fill="#111"/>' +
      '<text x="24" y="34" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Arial,sans-serif">@</text>',
    x:
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#000"/>' +
      '<path d="M15 14l18 20M33 14L15 34" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>',
    dailymotion:
      '<rect x="5" y="8" width="38" height="32" rx="8" fill="#0a0a23"/>' +
      '<text x="24" y="35" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Arial,sans-serif">D</text>' +
      '<circle cx="36" cy="15" r="3" fill="#00aaff"/>',
    rumble:
      '<circle cx="24" cy="24" r="21" fill="#85c742"/>' +
      '<path d="M19 15l15 9-15 9z" fill="#fff"/>',
    reddit:
      '<circle cx="24" cy="24" r="21" fill="#ff4500"/>' +
      '<circle cx="24" cy="27" r="11" fill="#fff"/>' +
      '<circle cx="19.5" cy="26" r="2" fill="#ff4500"/><circle cx="28.5" cy="26" r="2" fill="#ff4500"/>' +
      '<path d="M19 32c3 2 7 2 10 0" fill="none" stroke="#ff4500" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M27 17l7-5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="36" cy="11" r="3" fill="#fff"/>',
    linkedin:
      '<rect x="5" y="5" width="38" height="38" rx="7" fill="#0a66c2"/>' +
      '<text x="24" y="34" text-anchor="middle" font-size="21" font-weight="800" fill="#fff" font-family="Arial,sans-serif">in</text>',
    github:
      '<circle cx="24" cy="24" r="21" fill="#181717"/>' +
      '<path d="M14 17l-2-7 8 4M34 17l2-7-8 4" fill="#fff"/>' +
      '<ellipse cx="24" cy="26" rx="11" ry="10" fill="#fff"/>' +
      '<circle cx="20" cy="25" r="1.8" fill="#181717"/><circle cx="28" cy="25" r="1.8" fill="#181717"/>' +
      '<path d="M20 32c2 2 6 2 8 0" fill="none" stroke="#181717" stroke-width="2" stroke-linecap="round"/>',
    terraform:
      '<polygon points="24,5 41,15 41,34 24,44 7,34 7,15" fill="#7b42bc"/>' +
      '<path d="M15 17h18M24 17v17" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>',
    argocd:
      '<circle cx="24" cy="22" r="15" fill="#ef7b4d"/>' +
      '<circle cx="18.5" cy="21" r="2.4" fill="#fff"/><circle cx="29.5" cy="21" r="2.4" fill="#fff"/>' +
      '<path d="M13 33c-2 5 2 8 5 6M24 37v6M35 33c2 5-2 8-5 6" fill="none" stroke="#ef7b4d" stroke-width="3.6" stroke-linecap="round"/>',
    jenkins:
      '<circle cx="24" cy="24" r="20" fill="#d24939"/>' +
      '<circle cx="24" cy="21" r="9" fill="#f0d6b6"/>' +
      '<path d="M14 36l10-5 10 5-3 7H17z" fill="#335061"/>' +
      '<path d="M24 33l-7-4v8zM24 33l7-4v8z" fill="#fff"/>',
    prometheus:
      '<path d="M24 4c3 9 13 13 13 24a13 13 0 1 1-26 0c0-6 3-10 6-14 1 4 3 6 5 7-1-6 0-12 2-17z" fill="#e6522c"/>' +
      '<path d="M24 24c2 4 6 6 6 10a6 6 0 1 1-12 0c0-4 3-6 6-10z" fill="#f5a623"/>',
    grafana:
      '<path d="M10 34a16 16 0 1 1 24 9" fill="none" stroke="#f46800" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M13 31l8-9 6 5 9-12" fill="none" stroke="#f5a623" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="24" cy="24" r="3.4" fill="#f46800"/>',
    ansible:
      '<circle cx="24" cy="24" r="20" fill="#111"/>' +
      '<path d="M24 11l11 24h-6l-2.4-5.6h-5.2L19 35h-6z" fill="#fff"/>' +
      '<circle cx="24" cy="24" r="2.6" fill="#111"/>',
    linux:
      '<ellipse cx="24" cy="25" rx="14" ry="18" fill="#222"/>' +
      '<ellipse cx="24" cy="29" rx="8.5" ry="12" fill="#fff"/>' +
      '<circle cx="19" cy="15" r="2" fill="#fff"/><circle cx="29" cy="15" r="2" fill="#fff"/>' +
      '<path d="M20 19h8l-4 4z" fill="#f5a623"/>' +
      '<path d="M15 44h7M27 44h7" stroke="#f5a623" stroke-width="3.4" stroke-linecap="round"/>',
    kibana:
      '<rect x="9" y="24" width="8" height="17" rx="2" fill="#f04e98"/>' +
      '<rect x="20" y="14" width="8" height="27" rx="2" fill="#00bfb3"/>' +
      '<rect x="31" y="19" width="8" height="22" rx="2" fill="#fec514"/>' +
      '<path d="M8 12l11-5 9 6 12-7" fill="none" stroke="#343741" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    cicd:
      '<path d="M24 24c-5-8-16-10-20-3-4 7 3 14 10 12 6-2 8-6 10-9 2 3 4 7 10 9 7 2 14-5 10-12-4-7-15-5-20 3z" fill="none" stroke="#7b42bc" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M40 12l5 1-2 5M8 36l-5-1 2-5" fill="none" stroke="#2496ed" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
    phone:
      '<path d="M10 6h7l3 11-5 4a24 24 0 0 0 10 10l4-5 11 3v7c0 2-1 3-3 3C21 38 10 27 7 10c0-2 1-4 3-4z" fill="currentColor"/>',
    play:
      '<circle cx="24" cy="24" r="20" fill="#ff0033"/><path d="M19 15l15 9-15 9z" fill="#fff"/>'
  };

  function icon(name, size) {
    var s = size || 30;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 48 48" ' +
      'aria-hidden="true" focusable="false" style="display:block;flex:none">' +
      (ICONS[name] || '') + '</svg>';
  }

  /* ------------------------------------------------------------------ */
  /* Every page: hide any visible mobile-number text                     */
  /* ------------------------------------------------------------------ */
  var PHONE_RE = /(?:\+?\s?91[\s-]?)?84219[\s-]?20264/g;
  var PHONE_TEST = /(?:\+?\s?91[\s-]?)?84219[\s-]20264|8421920264/;

  function scrubTextNode(node) {
    var text = node.nodeValue;
    if (!text || !PHONE_TEST.test(text)) return;
    var parent = node.parentElement;
    if (!parent) return;
    var tag = parent.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'NOSCRIPT') return;

    var link = parent.closest ? parent.closest('a[href]') : null;
    var href = link ? (link.getAttribute('href') || '') : '';
    var isTel = /^tel:/i.test(href);
    var isWhatsApp = /wa\.me|whatsapp/i.test(href);

    if (isTel || isWhatsApp) {
      var label = isTel ? 'Call me' : 'WhatsApp me';
      var stripped = text.replace(PHONE_RE, '').replace(/[\s:–—-]+$/g, '').trim();
      // "Call <number>" / just the number -> clean label, no "Call Call me".
      if (!stripped || /^(call|phone|mobile|tel|whatsapp|chat)$/i.test(stripped)) {
        node.nodeValue = label;
      } else {
        node.nodeValue = text.replace(PHONE_RE, label);
      }
    } else {
      node.nodeValue = text
        .replace(PHONE_RE, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/\s+([,.;:!?])/g, '$1')
        .replace(/\(\s*\)/g, '');
    }
  }

  function scrubPhoneText(root) {
    if (!root || !document.body) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(scrubTextNode);

    // Visible-ish attributes too. hrefs/src are never touched.
    var els = root.querySelectorAll ? root.querySelectorAll('[title],[aria-label],[alt],[placeholder]') : [];
    Array.prototype.forEach.call(els, function (el) {
      ['title', 'aria-label', 'alt', 'placeholder'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v && PHONE_TEST.test(v)) {
          el.setAttribute(attr, v.replace(PHONE_RE, 'Call me').replace(/\s{2,}/g, ' ').trim());
        }
      });
    });
  }

  function watchForPhoneText() {
    if (!window.MutationObserver || !document.body) return;
    var queued = false;
    var observer = new MutationObserver(function (mutations) {
      var relevant = mutations.some(function (m) {
        return m.type === 'characterData' || m.addedNodes.length > 0;
      });
      if (!relevant || queued) return;
      queued = true;
      window.setTimeout(function () {
        queued = false;
        observer.disconnect();
        scrubPhoneText(document.body);
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      }, 250);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ------------------------------------------------------------------ */
  /* Every page: header tabs scrollable + active tab by pathname         */
  /* ------------------------------------------------------------------ */
  function normalisePath(path) {
    try { path = decodeURIComponent(path || '/'); } catch (e) { /* keep raw */ }
    if (path === '/index.html' || path === 'index.html') return '/';
    if (path.length > 1 && path.charAt(path.length - 1) !== '/' && !/\.[a-z0-9]+$/i.test(path)) {
      path += '/';
    }
    return path;
  }

  function currentTabKey() {
    var path = normalisePath(window.location.pathname);
    var hash = (window.location.hash || '').toLowerCase();
    if (hash.indexOf('hire') !== -1) return 'hire';
    if (path === '/') return 'portfolio';
    if (path.indexOf('/work/') === 0) return 'work';
    if (path.indexOf('/blog/') === 0) return 'blog';
    if (path.indexOf('/daily-signal/') === 0 || path.indexOf('/insights/') === 0) return 'daily';
    if (path.indexOf('/business-samples/') === 0) return 'launch';
    if (/resume/i.test(path) || /\.pdf$/i.test(path)) return 'resume';
    return '';
  }

  function linkTabKey(link) {
    var href = link.getAttribute('href') || '';
    var text = (link.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    var url;
    try { url = new URL(href, window.location.href); } catch (e) { return ''; }
    var path = normalisePath(url.pathname);
    var hash = (url.hash || '').toLowerCase();

    if (text === 'hire me' || hash.indexOf('hire') !== -1) return 'hire';
    if (text === 'resume' || text === 'résumé' || /\.pdf$/i.test(path) || /resume/i.test(path)) return 'resume';
    if (text === 'portfolio' || text === 'home' || path === '/') return 'portfolio';
    if (text === 'work' || path.indexOf('/work/') === 0) return 'work';
    if (text === 'blog' || path.indexOf('/blog/') === 0) return 'blog';
    if (text === 'daily signal' || path.indexOf('/daily-signal/') === 0 || path.indexOf('/insights/') === 0) return 'daily';
    if (text === 'launch your website' || text === 'business samples' || path.indexOf('/business-samples/') === 0) return 'launch';
    return '';
  }

  function setupHeaderTabs() {
    var header = document.querySelector('header');
    if (!header) return;

    // Keep the tab row swipeable on a phone instead of wrapping/crushing.
    var nav = header.querySelector('nav') || header;
    var scrollers = [nav];
    var list = nav.querySelector('ul, ol');
    if (list) scrollers.push(list);
    scrollers.forEach(function (el) {
      el.style.overflowX = 'auto';
      el.style.overflowY = 'hidden';
      el.style.webkitOverflowScrolling = 'touch';
      el.style.scrollbarWidth = 'none';
      el.style.maxWidth = '100%';
      if (el === list) {
        el.style.display = 'flex';
        el.style.flexWrap = 'nowrap';
      }
    });
    Array.prototype.forEach.call(header.querySelectorAll('a'), function (a) {
      a.style.whiteSpace = 'nowrap';
      a.style.flex = 'none';
    });

    function markActive() {
      var key = currentTabKey();
      var links = header.querySelectorAll('a[href]');
      Array.prototype.forEach.call(links, function (link) {
        var isActive = !!key && linkTabKey(link) === key;
        if (isActive) {
          link.setAttribute('aria-current', 'page');
          link.setAttribute('data-md-active', 'true');
          link.style.fontWeight = '700';
          link.style.boxShadow = 'inset 0 -3px 0 currentColor';
          /* Start at Portfolio; never auto-centre (clips both edges). */
        } else if (link.getAttribute('data-md-active') === 'true') {
          link.removeAttribute('aria-current');
          link.removeAttribute('data-md-active');
          link.style.fontWeight = '';
          link.style.boxShadow = '';
        }
      });
    }
    markActive();
    scrollers.forEach(function (el) { try { el.scrollLeft = 0; } catch (e) {} });
    window.addEventListener('hashchange', markActive);
  }

  /* ------------------------------------------------------------------ */
  /* Every page: reveal-on-scroll for existing sections/cards            */
  /* ------------------------------------------------------------------ */
  function setupReveal() {
    var candidates = Array.prototype.slice.call(document.querySelectorAll(
      'main section, main article, main .card, main [class*="card"]'
    )).filter(function (el) {
      if (el.closest('[data-md-root]')) return false;      // our own homepage blocks
      if (el.closest('header, footer, nav')) return false;
      if (el.classList.contains('md-reveal')) return false;
      return true;
    });

    // If a section holds cards, animate the cards, not the whole section
    // (avoids nested opacity/transform compounding).
    var targets = candidates.filter(function (el) {
      return !candidates.some(function (other) {
        return other !== el && el.contains(other);
      });
    });

    targets.forEach(function (el, i) {
      el.classList.add('md-reveal');
      el.style.setProperty('--i', String(i % 6));
    });

    if (prefersReduced() || !window.IntersectionObserver) {
      targets.forEach(function (el) { el.classList.add('md-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('md-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage data                                                       */
  /* ------------------------------------------------------------------ */
  var SOCIALS = [
    { icon: 'youtube', name: 'YouTube', handle: 'Production Down Hai by Sumedh · @sumedhlokhande', href: 'https://www.youtube.com/@sumedhlokhande' },
    { icon: 'facebook', name: 'Facebook', handle: 'Sumedh Sumedh', href: 'https://www.facebook.com/sumedh.lokhande.56' },
    { icon: 'instagram', name: 'Instagram', handle: '@monklife_teachings', href: 'https://www.instagram.com/monklife_teachings/' },
    { icon: 'threads', name: 'Threads', handle: '@monklife_teachings', href: 'https://www.threads.net/@monklife_teachings' },
    { icon: 'x', name: 'X', handle: '@Freak35868338', href: 'https://x.com/Freak35868338' },
    { icon: 'dailymotion', name: 'Dailymotion', handle: '@monklifeteachings', href: 'https://www.dailymotion.com/monklifeteachings' },
    { icon: 'rumble', name: 'Rumble', handle: 'productiondownhai', href: 'https://rumble.com/user/productiondownhai' },
    { icon: 'reddit', name: 'Reddit', handle: 'u/Internal_Fee_9041', href: 'https://www.reddit.com/user/Internal_Fee_9041' },
    { icon: 'linkedin', name: 'LinkedIn', handle: 'Sumedh Lokhande', href: 'https://www.linkedin.com/in/sumedh-l-8ab91527b' },
    { icon: 'github', name: 'GitHub', handle: 'rusu30', href: 'https://github.com/rusu30' }
  ];

  var TOOLS = [
    ['kubernetes', 'Kubernetes'], ['docker', 'Docker'], ['terraform', 'Terraform'],
    ['aws', 'AWS'], ['argocd', 'Argo CD'], ['jenkins', 'Jenkins'],
    ['prometheus', 'Prometheus'], ['grafana', 'Grafana'], ['ansible', 'Ansible'],
    ['linux', 'Linux'], ['kibana', 'Kibana'], ['cicd', 'CI/CD']
  ];

  var PROJECTS = [
    {
      title: 'Fintech Payment Platform',
      summary: 'A proof project modelling a payment platform on Kubernetes — deployment, scaling and observability, with the honest gaps stated on the page.',
      points: ['Kubernetes deployment for payment-style services', 'Health checks, resource limits and rollout practice', 'Monitoring and logs wired in from the start'],
      href: '/fintech/', linkText: 'Open the Fintech Platform proof'
    },
    {
      title: 'E-commerce DevOps Project',
      summary: 'Built step by step through 13 lessons: containerised services, CI/CD and a Kubernetes deployment, practised end to end.',
      points: ['Docker images for each service', 'CI/CD pipeline from commit to deploy', 'Kubernetes manifests you can read and reuse'],
      href: 'https://github.com/rusu30/ecommerce-platform', linkText: 'See the code on GitHub', external: true
    },
    {
      title: 'Incident Room',
      summary: 'A free browser-terminal lab with five production incidents. Practise diagnosing a broken system safely, before it is real.',
      points: ['Real kubectl-style commands in the browser', 'CrashLoopBackOff, OOMKilled and friends', 'No sign-up, nothing to install'],
      href: '/incident-room/', linkText: 'Enter the Incident Room'
    }
  ];

  function nameLetters() {
    var offset = 0;
    return ['SUMEDH', 'LOKHANDE'].map(function (word) {
      var letters = word.split('').map(function (ch, i) {
        return '<span class="md-letter" aria-hidden="true" style="--i:' + (offset + i) + '">' + ch + '</span>';
      }).join('');
      offset += word.length + 1;
      return '<span class="md-name-line">' + letters + '</span>';
    }).join('');
  }

  function bubble(iconName, label, depth, pos) {
    return '<span class="md-bubble md-bubble-' + pos + '" role="img" aria-label="' + esc(label) + '" title="' + esc(label) +
      '" data-depth="' + depth + '"><span data-md-parallax style="display:block;transition:transform .25s ease-out">' +
      icon(iconName, 34) + '</span></span>';
  }

  function homepageHTML() {
    var counters = [
      { target: 5, suffix: '+', label: 'Years of DevOps / cloud experience' },
      { target: 2120, suffix: '', label: 'YouTube subscribers (as of 29 Dec 2026)' },
      { target: 3, suffix: '', label: 'Proof projects built and published' },
      { target: 13, suffix: '', label: 'DevOps lessons completed, hands-on' }
    ].map(function (c) {
      return '<div class="md-counter"><strong class="md-counter-value" data-md-count data-target="' + c.target +
        '" data-suffix="' + c.suffix + '">0' + c.suffix + '</strong>' +
        '<span class="md-counter-label">' + esc(c.label) + '</span></div>';
    }).join('');

    var projects = PROJECTS.map(function (p, i) {
      var id = 'md-project-detail-' + i;
      return '<article class="md-project">' +
        '<h3 class="md-project-title">' + esc(p.title) + '</h3>' +
        '<p class="md-project-summary">' + esc(p.summary) + '</p>' +
        '<button type="button" class="md-btn" aria-expanded="false" aria-controls="' + id +
        '" data-md-expand>What is inside</button>' +
        '<div class="md-project-detail" id="' + id + '" hidden><ul>' +
        p.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') +
        '</ul><p><a class="md-btn md-btn-primary" href="' + esc(p.href) + '"' +
        (p.external ? ' target="_blank" rel="noopener"' : '') + '>' + esc(p.linkText) + '</a></p></div>' +
        '</article>';
    }).join('');

    var videos = [
      {
        href: 'https://www.youtube.com/watch?v=w7CQyROa9VQ',
        thumb: 'https://i.ytimg.com/vi/w7CQyROa9VQ/hqdefault.jpg',
        title: 'DevOps Zero-to-Hero Masterclass',
        note: 'The full Sunday masterclass on YouTube'
      },
      {
        href: 'https://youtu.be/BG20GZ8Iq78',
        thumb: 'https://i.ytimg.com/vi/BG20GZ8Iq78/hqdefault.jpg',
        title: 'Production Down Hai — Day 6',
        note: 'A production problem, fixed step by step'
      },
      {
        href: 'https://www.youtube.com/@sumedhlokhande',
        thumb: '',
        title: 'All videos — Production Down Hai by Sumedh',
        note: 'Daily DevOps fixes, in simple language'
      }
    ].map(function (v) {
      var media = v.thumb
        ? '<img src="' + esc(v.thumb) + '" alt="" loading="lazy" decoding="async" width="480" height="360" data-md-thumb>'
        : '<span data-md-thumb-fallback style="display:block">' + icon('youtube', 72) + '</span>';
      return '<a class="md-video-card" href="' + esc(v.href) + '" target="_blank" rel="noopener">' +
        media + '<span class="md-video-body"><strong class="md-video-title">' + esc(v.title) +
        '</strong><span class="md-video-meta">' + esc(v.note) + '</span></span></a>';
    }).join('');

    var socials = SOCIALS.map(function (s, i) {
      return '<a class="md-social" style="--i:' + i + '" href="' + esc(s.href) + '">' +
        '<span class="md-social-icon">' + icon(s.icon, 36) + '</span>' +
        '<strong class="md-social-name">' + esc(s.name) + '</strong>' +
        '<small class="md-social-handle">' + esc(s.handle) + '</small></a>';
    }).join('');

    var stages = [
      ['Code', 92, 62], ['Plan', 168, 38], ['Build', 238, 66], ['Test', 252, 152],
      ['Release', 352, 66], ['Deploy', 428, 38], ['Operate', 506, 62], ['Monitor', 462, 162]
    ].map(function (s, i) {
      return '<text class="md-stage" data-md-stage="' + i + '" x="' + s[1] + '" y="' + s[2] +
        '" text-anchor="middle">' + s[0] + '</text>';
    }).join('');

    var chips = TOOLS.map(function (t, i) {
      return '<div class="md-tool-chip" data-tool="' + esc(t[0]) + '" style="--i:' + i +
        '" tabindex="0" role="img" aria-label="' + esc(t[1]) + '. Drag to throw it." data-md-chip>' +
        '<span class="md-tool-symbol">' + icon(t[0], 30) + '</span>' +
        '<span class="md-tool-name">' + esc(t[1]) + '</span></div>';
    }).join('');

    return '' +
    /* Live status strip */
    '<div class="md-strip" role="region" aria-label="Live status">' +
      '<span aria-hidden="true">●</span>' +
      '<time data-md-clock aria-label="Current time in India">--:--:-- IST</time>' +
      '<span>Available for work — immediately</span>' +
      '<a href="https://www.youtube.com/@sumedhlokhande" target="_blank" rel="noopener">YouTube channel</a>' +
      '<a href="/blog/">Read the blog</a>' +
    '</div>' +

    /* Hero */
    '<section class="md-hero" aria-label="Introduction" data-md-hero>' +
      '<svg class="md-ribbon" viewBox="0 0 900 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="md-ribbon-grad" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#7c3aed"/><stop offset=".55" stop-color="#a855f7"/>' +
        '<stop offset="1" stop-color="#ec4899"/></linearGradient></defs>' +
        '<path d="M-20 150 C150 60 300 210 470 120 C640 30 760 170 920 80 L920 150 C760 240 640 100 470 190 C300 280 150 130 -20 220 Z" fill="url(#md-ribbon-grad)" opacity=".85"/>' +
      '</svg>' +
      '<div class="md-hero-inner">' +
        '<div class="md-hero-content">' +
          '<p class="md-role">SRE / Cloud / Platform Engineer</p>' +
          '<h1 class="md-name" aria-label="Sumedh Lokhande">' + nameLetters() + '</h1>' +
          '<p class="md-hero-sub">Production Kubernetes work for UPI, IMPS and RuPay payment systems at NPCI. ' +
          'I fix broken systems, then teach the fix in simple language.</p>' +
          '<p class="md-hero-actions">' +
            '<a class="md-btn md-btn-primary md-call-btn" href="tel:+918421920264">' + icon('phone', 20) + '<span>Call me</span></a>' +
            '<a class="md-btn" href="/work/">See my work</a>' +
          '</p>' +
        '</div>' +
        '<div class="md-photo-wrap">' +
          '<img class="md-photo" src="/assets/img/sumedh-cutout.svg" width="720" height="698" ' +
            'alt="Sumedh Lokhande" loading="eager" decoding="async">' +
          bubble('kubernetes', 'Kubernetes', 18, 1) +
          bubble('docker', 'Docker', 30, 2) +
          bubble('aws', 'AWS', 12, 3) +
          bubble('youtube', 'YouTube', 24, 4) +
          bubble('instagram', 'Instagram', 36, 5) +
        '</div>' +
      '</div>' +
    '</section>' +

    /* Counters */
    '<section aria-label="Numbers"><div class="md-counters">' + counters + '</div></section>' +

    /* Projects */
    '<section class="md-section" aria-label="Proof projects"><h2 class="md-section-title">Proof, not promises</h2>' +
      '<div class="md-projects">' + projects + '</div></section>' +

    /* Videos */
    '<section class="md-section" aria-label="Videos"><h2 class="md-section-title">Watch me fix production</h2>' +
      '<div class="md-videos">' + videos + '</div></section>' +

    /* Terminal incident game */
    '<section class="md-section" aria-label="Terminal incident game"><h2 class="md-section-title">Production is down. You fix it.</h2>' +
      '<p class="md-section-sub">payments-api is in CrashLoopBackOff. Tap a command, or type your own kubectl.</p>' +
      '<div class="md-terminal" data-md-terminal>' +
        '<div aria-hidden="true"><span>●</span> <span>●</span> <span>●</span> <span>incident — payments-api</span></div>' +
        '<div data-md-term-out aria-live="polite" style="white-space:pre-wrap;word-break:break-word"></div>' +
        '<div data-md-term-chips aria-label="Tap a command"></div>' +
        '<form data-md-term-form>' +
          '<label for="md-term-input">$</label> ' +
          '<input id="md-term-input" data-md-term-input type="text" autocomplete="off" ' +
            'autocapitalize="none" autocorrect="off" spellcheck="false" ' +
            'placeholder="kubectl ..." aria-label="Type a kubectl command"> ' +
          '<button type="submit" class="md-btn md-btn-primary">Run</button>' +
        '</form>' +
        '<p><button type="button" class="md-btn" data-md-term-hint>Hint</button> ' +
        '<button type="button" class="md-btn" data-md-term-restart>Restart incident</button></p>' +
        '<p data-md-term-msg role="status"></p>' +
      '</div></section>' +

    /* Pod auto-heal demo */
    '<section class="md-section" aria-label="Kubernetes self-healing demo" data-md-pods-section>' +
      '<h2 class="md-section-title">Kubernetes heals itself. Try to break it.</h2>' +
      '<p class="md-section-sub">Deployment <strong>payments-api</strong> — READY <strong data-md-ready>3/3</strong>. ' +
      'Kill a pod and watch the ReplicaSet bring a fresh one back.</p>' +
      '<div class="md-pods" data-md-pods></div>' +
      '<p><button type="button" class="md-btn" data-md-pods-reset>Reset demo</button></p>' +
      '<div class="md-log" data-md-pod-log aria-live="polite" aria-label="Cluster events"></div>' +
    '</section>' +

    /* Socials */
    '<section class="md-section" aria-label="Find me everywhere"><h2 class="md-section-title">Find me everywhere</h2>' +
      '<div class="md-socials">' + socials + '</div></section>' +

    /* Tools physics box + DevOps watermark */
    '<section class="md-section" aria-label="Tools I work with"><h2 class="md-section-title">Tools I work with</h2>' +
      '<p class="md-section-sub">Drag a tool and throw it. They never settle — like a real cluster.</p>' +
      '<div class="md-tools" data-md-tools style="position:relative;overflow:hidden;min-height:min(72vh,520px)">' +
        '<svg class="md-devops-watermark" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid meet" ' +
          'aria-hidden="true" focusable="false">' +
          '<defs><linearGradient id="md-devops-grad" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#facc15"/><stop offset=".48" stop-color="#facc15"/>' +
          '<stop offset=".52" stop-color="#60a5fa"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs>' +
          '<path data-md-infinity d="M300 110 C360 30 470 30 520 75 C570 120 520 190 450 190 ' +
            'C380 190 340 150 300 110 C260 70 220 30 150 30 C80 30 30 80 55 130 ' +
            'C80 180 160 195 220 165 C260 145 280 130 300 110 Z" fill="none" ' +
            'stroke="url(#md-devops-grad)" stroke-width="30" stroke-linejoin="round" opacity=".5"/>' +
          '<text class="md-devops-dev" x="150" y="126" text-anchor="middle">DEV</text>' +
          '<text class="md-devops-ops" x="452" y="126" text-anchor="middle">OPS</text>' +
          stages +
          '<circle data-md-dot r="8" cx="300" cy="110" fill="#f59e0b"/>' +
        '</svg>' + chips +
      '</div></section>';
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: live IST clock (pauses off-screen / hidden tab)           */
  /* ------------------------------------------------------------------ */
  function setupClock(root) {
    var el = root.querySelector('[data-md-clock]');
    if (!el) return;
    var fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    });
    var timer = null;
    var visible = true;
    function tick() { el.textContent = fmt.format(new Date()) + ' IST'; }
    function start() {
      if (timer || document.hidden || !visible) return;
      tick();
      timer = window.setInterval(tick, 1000);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }).observe(el);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: hero bubble parallax                                      */
  /* ------------------------------------------------------------------ */
  function setupParallax(root) {
    var hero = root.querySelector('[data-md-hero]');
    if (!hero || prefersReduced()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    var bubbles = Array.prototype.slice.call(hero.querySelectorAll('.md-bubble'));
    var raf = null;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        var r = hero.getBoundingClientRect();
        var dx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
        var dy = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
        bubbles.forEach(function (b) {
          var depth = parseFloat(b.getAttribute('data-depth')) || 16;
          var inner = b.querySelector('[data-md-parallax]');
          if (inner) {
            inner.style.transform =
              'translate3d(' + (-dx * depth).toFixed(1) + 'px,' + (-dy * depth).toFixed(1) + 'px,0)';
          }
        });
      });
    });
    hero.addEventListener('pointerleave', function () {
      bubbles.forEach(function (b) {
        var inner = b.querySelector('[data-md-parallax]');
        if (inner) inner.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: animated counters (pause off-screen, resume on return)    */
  /* ------------------------------------------------------------------ */
  function setupCounters(root) {
    var box = root.querySelector('.md-counters');
    if (!box) return;
    var items = Array.prototype.slice.call(box.querySelectorAll('[data-md-count]')).map(function (el) {
      return {
        el: el,
        target: parseInt(el.getAttribute('data-target'), 10) || 0,
        suffix: el.getAttribute('data-suffix') || '',
        value: 0, done: false
      };
    });
    function render(it) { it.el.textContent = Math.round(it.value) + it.suffix; }
    if (prefersReduced()) {
      items.forEach(function (it) { it.value = it.target; it.done = true; render(it); });
      return;
    }
    var raf = null;
    var last = null;
    var DURATION = 1500;
    function frame(now) {
      raf = null;
      if (last === null) last = now;
      var dt = Math.min(now - last, 100);
      last = now;
      var allDone = true;
      items.forEach(function (it) {
        if (it.done) return;
        var step = (it.target / DURATION) * dt;
        // Ease-out feel: slow down as the number nears its target.
        var remaining = it.target - it.value;
        it.value += Math.max(step * (0.25 + remaining / Math.max(it.target, 1)), step * 0.35);
        if (it.value >= it.target) { it.value = it.target; it.done = true; }
        else allDone = false;
        render(it);
      });
      if (!allDone && !document.hidden) raf = window.requestAnimationFrame(frame);
      else last = null;
    }
    function start() {
      if (raf || items.every(function (i) { return i.done; })) return;
      last = null;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = null; last = null;
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) start(); else stop();
      }, { threshold: 0.35 }).observe(box);
    } else {
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: expandable projects + lazy video thumbs                   */
  /* ------------------------------------------------------------------ */
  function setupProjectsAndVideos(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-md-expand]'), function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.md-project');
        var detail = document.getElementById(btn.getAttribute('aria-controls'));
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        btn.textContent = open ? 'What is inside' : 'Hide details';
        if (card) card.classList.toggle('md-open', !open);
        if (detail) detail.hidden = open;
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-md-thumb]'), function (img) {
      img.addEventListener('error', function () { img.style.display = 'none'; }, { once: true });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: terminal incident game                                    */
  /* ------------------------------------------------------------------ */
  var TERM_STEPS = [
    {
      chips: [
        'kubectl describe pod payments-api',
        'kubectl get nodes',
        'kubectl delete pod payments-api'
      ],
      hint: 'CrashLoopBackOff is a symptom. Ask Kubernetes why the container died: describe the pod.',
      test: function (c) {
        return /^kubectl describe (pod|pods|po)\b/.test(c) && c.indexOf('payments-api') !== -1;
      },
      output: [
        'Name:         payments-api-7d9f8c6b5-x2k4p',
        'Namespace:    production',
        'Status:       Running',
        'Containers:',
        '  payments-api:',
        '    State:          Waiting',
        '      Reason:       CrashLoopBackOff',
        '    Last State:     Terminated',
        '      Reason:       OOMKilled',
        '      Exit Code:    137',
        '    Limits:',
        '      memory:       128Mi',
        'Events:',
        '  Warning  OOMKilling  Memory cgroup out of memory: ' +
          'Killed process (payments-api) — limit too low.'
      ],
      after: 'There it is: OOMKilled. The 128Mi memory limit is too small. Raise it to 512Mi on the deployment.'
    },
    {
      chips: [
        'kubectl set resources deployment/payments-api --limits=memory=512Mi',
        'kubectl scale deployment/payments-api --replicas=10',
        'kubectl delete deployment/payments-api'
      ],
      hint: 'Fix the limit where it lives — on the deployment: kubectl set resources … --limits=memory=512Mi',
      test: function (c) {
        return c.indexOf('kubectl set resources') === 0 &&
          c.indexOf('payments-api') !== -1 &&
          /memory\s*=\s*512mi/.test(c);
      },
      output: ['deployment.apps/payments-api resource requirements updated'],
      after: 'Limit raised to 512Mi. A rollout has started — watch it finish.'
    },
    {
      chips: [
        'kubectl rollout status deployment/payments-api',
        'kubectl rollout undo deployment/payments-api',
        'kubectl get svc'
      ],
      hint: 'Check the rollout: kubectl rollout status deployment/payments-api',
      test: function (c) {
        return /^kubectl rollout status\b/.test(c) && c.indexOf('payments-api') !== -1;
      },
      output: [
        'Waiting for deployment "payments-api" rollout to finish: 1 of 3 updated replicas are available...',
        'Waiting for deployment "payments-api" rollout to finish: 2 of 3 updated replicas are available...',
        'deployment "payments-api" successfully rolled out',
        'NAME           READY   UP-TO-DATE   AVAILABLE',
        'payments-api   3/3     3            3'
      ],
      after: ''
    }
  ];

  function termWrongMessage(cmd, step) {
    var c = cmd.toLowerCase();
    if (c.indexOf('kubectl') !== 0) return 'Start with kubectl — that is how we talk to the cluster.';
    if (c.indexOf('delete pod') !== -1) {
      return 'Deleting the pod will not help. It comes back with the same memory limit and dies again.';
    }
    if (c.indexOf('delete deployment') !== -1) return 'Whoa — that takes the whole service down. We fix, we do not delete.';
    if (c.indexOf('scale') !== -1) return 'More replicas of a dying pod is just more dying pods. Fix the cause first.';
    if (c.indexOf('get pods') !== -1 || c.indexOf('get pod') !== -1) {
      return 'You can see CrashLoopBackOff, but not why. describe shows the reason.';
    }
    if (c.indexOf('logs') !== -1) {
      return 'The logs stop mid-sentence — the process was killed from outside. describe will say by what.';
    }
    if (c.indexOf('set resources') !== -1 && step === 1) {
      return 'Close. The deployment needs --limits=memory=512Mi exactly.';
    }
    if (c.indexOf('rollout undo') !== -1) return 'Undo brings back the 128Mi limit that caused this. Keep going forward.';
    if (step === 0) return 'Not yet. First find out why the container died.';
    if (step === 1) return 'The cause is the memory limit. Raise it on the deployment.';
    return 'Almost there. Watch the rollout until it reports success.';
  }

  function setupTerminal(root) {
    var term = root.querySelector('[data-md-terminal]');
    if (!term) return;
    var out = term.querySelector('[data-md-term-out]');
    var chipsBox = term.querySelector('[data-md-term-chips]');
    var form = term.querySelector('[data-md-term-form]');
    var input = term.querySelector('[data-md-term-input]');
    var msg = term.querySelector('[data-md-term-msg]');
    var hintBtn = term.querySelector('[data-md-term-hint]');
    var restartBtn = term.querySelector('[data-md-term-restart]');
    var step = 0;
    var finished = false;

    function line(text, isCmd) {
      var p = document.createElement('p');
      if (isCmd) p.className = 'md-cmd';
      p.textContent = text;
      p.style.margin = '0';
      out.appendChild(p);
      out.scrollTop = out.scrollHeight;
      return p;
    }

    function renderChips() {
      chipsBox.innerHTML = '';
      if (finished) return;
      TERM_STEPS[step].chips.forEach(function (cmd) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'md-cmd';
        b.textContent = cmd;
        b.addEventListener('click', function () { run(cmd); });
        chipsBox.appendChild(b);
        chipsBox.appendChild(document.createTextNode(' '));
      });
    }

    function shake() {
      if (prefersReduced() || !term.animate) return;
      term.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' },
         { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' },
         { transform: 'translateX(0)' }],
        { duration: 320, easing: 'ease-in-out' }
      );
    }

    function run(raw) {
      var cmd = String(raw || '').trim().replace(/\s+/g, ' ');
      if (!cmd || finished) return;
      line('$ ' + cmd, true);
      var normalised = cmd.toLowerCase();
      var current = TERM_STEPS[step];
      if (current.test(normalised)) {
        current.output.forEach(function (l) { line(l); });
        step += 1;
        if (step >= TERM_STEPS.length) {
          finished = true;
          var banner = line('✅ Production is back — payments-api is healthy, 3/3 READY.');
          banner.setAttribute('role', 'status');
          banner.style.fontWeight = '800';
          msg.textContent = 'Incident closed. That is the real flow: describe, fix the limit, watch the rollout.';
          input.disabled = true;
        } else {
          msg.textContent = current.after;
        }
        renderChips();
      } else {
        shake();
        msg.textContent = termWrongMessage(cmd, step);
        line('…that does not fix it. ' + msg.textContent);
      }
      input.value = '';
      if (!finished) input.focus({ preventScroll: true });
    }

    function reset() {
      step = 0;
      finished = false;
      input.disabled = false;
      input.value = '';
      out.innerHTML = '';
      line('🚨 Alert: payments-api — READY 0/3, pods in CrashLoopBackOff.');
      line('Customers cannot pay. Find the cause and fix it. Tap a command or type your own.');
      msg.textContent = '';
      renderChips();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      run(input.value);
    });
    hintBtn.addEventListener('click', function () {
      if (!finished) msg.textContent = 'Hint: ' + TERM_STEPS[step].hint;
    });
    restartBtn.addEventListener('click', reset);
    reset();
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: pod auto-heal demo                                        */
  /* ------------------------------------------------------------------ */
  function setupPods(root) {
    var section = root.querySelector('[data-md-pods-section]');
    var box = root.querySelector('[data-md-pods]');
    var logEl = root.querySelector('[data-md-pod-log]');
    var readyEl = root.querySelector('[data-md-ready]');
    var resetBtn = root.querySelector('[data-md-pods-reset]');
    if (!box || !logEl) return;

    var BASE_NAMES = ['payments-api-7d9f8c6b5-x2k4p', 'payments-api-7d9f8c6b5-m8q1z', 'payments-api-7d9f8c6b5-t5w9d'];
    var pods = [];
    var timers = [];
    var visible = true;

    function log(text) {
      var p = document.createElement('p');
      p.style.margin = '0';
      var time = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(new Date());
      p.textContent = time + '  ' + text;
      logEl.appendChild(p);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function updateReady() {
      var running = pods.filter(function (p) { return p.status === 'Running'; }).length;
      if (readyEl) readyEl.textContent = running + '/3';
    }

    function renderPod(pod) {
      pod.el.setAttribute('data-status', pod.status);
      pod.nameEl.textContent = pod.name;
      pod.statusEl.textContent = pod.status;
      pod.readyEl.textContent = pod.status === 'Running' ? 'READY 1/1' : 'READY 0/1';
      pod.killBtn.disabled = pod.status !== 'Running';
    }

    function later(fn, ms) {
      // Pause progression while the demo is off-screen.
      var id = window.setTimeout(function tick() {
        if (!visible && !prefersReduced()) {
          id = window.setTimeout(tick, 300);
          timers.push(id);
          return;
        }
        fn();
      }, prefersReduced() ? Math.min(ms, 350) : ms);
      timers.push(id);
      return id;
    }

    function randomSuffix() {
      var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
      var s = '';
      for (var i = 0; i < 5; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
      return s;
    }

    function kill(pod) {
      if (pod.status !== 'Running') return;
      pod.status = 'Terminating';
      renderPod(pod); updateReady();
      log('Killing container payments-api in pod ' + pod.name);
      later(function () {
        pod.name = 'payments-api-7d9f8c6b5-' + randomSuffix();
        pod.status = 'Pending';
        renderPod(pod); updateReady();
        log('ReplicaSet created new pod ' + pod.name + ' (desired 3, actual 2 — fixing it)');
        later(function () {
          pod.status = 'ContainerCreating';
          renderPod(pod);
          log('Successfully assigned production/' + pod.name + ' to a node; pulling image');
          later(function () {
            pod.status = 'Running';
            renderPod(pod); updateReady();
            log('Started container payments-api; readiness probe passed — ' + pod.name + ' is Running (3/3)');
          }, 1100);
        }, 900);
      }, 900);
    }

    function build() {
      timers.forEach(function (id) { window.clearTimeout(id); });
      timers = [];
      box.innerHTML = '';
      logEl.innerHTML = '';
      pods = BASE_NAMES.map(function (name) {
        var el = document.createElement('div');
        el.className = 'md-pod';
        el.innerHTML =
          '<strong data-md-pod-name></strong>' +
          '<span data-md-pod-status></span> ' +
          '<span data-md-pod-ready></span>' +
          '<p><button type="button" class="md-btn">Kill this pod</button></p>';
        box.appendChild(el);
        var pod = {
          name: name, status: 'Running', el: el,
          nameEl: el.querySelector('[data-md-pod-name]'),
          statusEl: el.querySelector('[data-md-pod-status]'),
          readyEl: el.querySelector('[data-md-pod-ready]'),
          killBtn: el.querySelector('button')
        };
        pod.killBtn.addEventListener('click', function () { kill(pod); });
        renderPod(pod);
        return pod;
      });
      updateReady();
      log('Deployment payments-api: 3/3 pods Running. Go ahead, kill one.');
    }

    if (window.IntersectionObserver && section) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.15 }).observe(section);
    }
    if (resetBtn) resetBtn.addEventListener('click', build);
    build();
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: social cards — pop, then open (bypass rules respected)    */
  /* ------------------------------------------------------------------ */
  function setupSocials(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.md-social'), function (card) {
      card.addEventListener('click', function (e) {
        if (prefersReduced()) return;
        if (e.defaultPrevented) return;
        if (e.button !== 0) return;                       // middle / right click
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        if (e.detail === 0) return;                       // keyboard Enter/Space
        if (card.getAttribute('data-md-popping') === 'true') { e.preventDefault(); return; }
        e.preventDefault();
        card.setAttribute('data-md-popping', 'true');
        card.classList.add('md-pop');
        var href = card.href;
        window.setTimeout(function () {
          card.classList.remove('md-pop');
          card.removeAttribute('data-md-popping');
          window.location.href = href;
        }, 280);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: DevOps stage lighting + travelling dot                    */
  /* ------------------------------------------------------------------ */
  function setupStages(root) {
    var svg = root.querySelector('.md-devops-watermark');
    if (!svg) return;
    var stages = Array.prototype.slice.call(svg.querySelectorAll('.md-stage'));
    var path = svg.querySelector('[data-md-infinity]');
    var dot = svg.querySelector('[data-md-dot]');
    if (prefersReduced()) {
      stages.forEach(function (s) { s.classList.add('md-lit'); });
      return;
    }
    var index = 0;
    var timer = null;
    var visible = true;
    var pathLength = 0;
    try { pathLength = path && path.getTotalLength ? path.getTotalLength() : 0; } catch (e) { pathLength = 0; }

    function advance() {
      stages.forEach(function (s, i) {
        s.classList.toggle('md-lit', i <= index);
      });
      if (dot && path && pathLength && path.getPointAtLength) {
        var pt = path.getPointAtLength((index / stages.length) * pathLength);
        dot.setAttribute('cx', pt.x.toFixed(1));
        dot.setAttribute('cy', pt.y.toFixed(1));
      }
      index = (index + 1) % (stages.length + 1);
      if (index === 0) {
        stages.forEach(function (s) { s.classList.remove('md-lit'); });
      }
    }
    function start() {
      if (timer || document.hidden || !visible) return;
      advance();
      timer = window.setInterval(advance, 900);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.1 }).observe(svg);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  /* ------------------------------------------------------------------ */
  /* Homepage: tools zero-gravity drag-throw physics                     */
  /* ------------------------------------------------------------------ */
  function setupToolsPhysics(root) {
    var box = root.querySelector('[data-md-tools]');
    if (!box) return;
    var chips = Array.prototype.slice.call(box.querySelectorAll('[data-md-chip]'));
    if (!chips.length || prefersReduced()) return; // static flow layout, all visible

    var bodies = [];
    var raf = null;
    var last = null;
    var visible = true;
    var MIN_SPEED = 42;    // px/s — chips never settle
    var MAX_SPEED = 950;

    function measure() {
      var w = box.clientWidth;
      var h = box.clientHeight;
      bodies.forEach(function (b) {
        b.w = b.el.offsetWidth;
        b.h = b.el.offsetHeight;
        b.x = Math.min(Math.max(b.x, 0), Math.max(w - b.w, 0));
        b.y = Math.min(Math.max(b.y, 0), Math.max(h - b.h, 0));
      });
      return { w: w, h: h };
    }

    function draw(b) {
      b.el.style.transform =
        'translate3d(' + b.x.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px,0) rotate(' + b.rot.toFixed(1) + 'deg)';
    }

    function keepMoving(b) {
      var speed = Math.hypot(b.vx, b.vy);
      if (speed < MIN_SPEED) {
        var angle = speed > 0.01 ? Math.atan2(b.vy, b.vx) : Math.random() * Math.PI * 2;
        b.vx = Math.cos(angle) * MIN_SPEED;
        b.vy = Math.sin(angle) * MIN_SPEED;
      } else if (speed > MAX_SPEED) {
        b.vx = (b.vx / speed) * MAX_SPEED;
        b.vy = (b.vy / speed) * MAX_SPEED;
      }
    }

    function init() {
      var w = box.clientWidth;
      var h = box.clientHeight;
      if (w < 60 || h < 60) return false;
      var cols = w < 520 ? 3 : 4;
      var rows = Math.ceil(chips.length / cols);
      bodies = chips.map(function (el, i) {
        el.style.position = 'absolute';
        el.style.left = '0';
        el.style.top = '0';
        el.style.zIndex = '2';
        el.style.maxWidth = '72%';
        el.style.touchAction = 'none';
        el.style.cursor = 'grab';
        el.style.willChange = 'transform';
        el.style.userSelect = 'none';
        el.style.webkitUserSelect = 'none';
        var cw = el.offsetWidth;
        var ch = el.offsetHeight;
        var col = i % cols;
        var row = Math.floor(i / cols);
        var cellW = w / cols;
        var cellH = h / rows;
        var x = col * cellW + Math.max((cellW - cw) / 2, 2) + (Math.random() * 24 - 12);
        var y = row * cellH + Math.max((cellH - ch) / 2, 2) + (Math.random() * 24 - 12);
        var angle = Math.random() * Math.PI * 2;
        var speed = 55 + Math.random() * 75;
        var body = {
          el: el, w: cw, h: ch,
          x: Math.min(Math.max(x, 0), Math.max(w - cw, 0)),
          y: Math.min(Math.max(y, 0), Math.max(h - ch, 0)),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rot: Math.random() * 10 - 5,
          vr: Math.random() * 14 - 7,
          dragging: false
        };
        draw(body);
        attachDrag(body);
        return body;
      });
      return true;
    }

    function attachDrag(b) {
      var startX = 0, startY = 0, originX = 0, originY = 0;
      var samples = [];
      b.el.addEventListener('pointerdown', function (e) {
        b.dragging = true;
        b.el.style.cursor = 'grabbing';
        b.el.style.zIndex = '5';
        startX = e.clientX; startY = e.clientY;
        originX = b.x; originY = b.y;
        samples = [{ t: performance.now(), x: b.x, y: b.y }];
        try { b.el.setPointerCapture(e.pointerId); } catch (err) { /* not critical */ }
        e.preventDefault();
      });
      b.el.addEventListener('pointermove', function (e) {
        if (!b.dragging) return;
        var w = box.clientWidth, h = box.clientHeight;
        b.x = Math.min(Math.max(originX + (e.clientX - startX), 0), Math.max(w - b.w, 0));
        b.y = Math.min(Math.max(originY + (e.clientY - startY), 0), Math.max(h - b.h, 0));
        samples.push({ t: performance.now(), x: b.x, y: b.y });
        if (samples.length > 6) samples.shift();
        draw(b);
      });
      function release() {
        if (!b.dragging) return;
        b.dragging = false;
        b.el.style.cursor = 'grab';
        b.el.style.zIndex = '2';
        if (samples.length >= 2) {
          var first = samples[0];
          var lastS = samples[samples.length - 1];
          var dt = Math.max((lastS.t - first.t) / 1000, 0.016);
          b.vx = (lastS.x - first.x) / dt;
          b.vy = (lastS.y - first.y) / dt;
        }
        keepMoving(b); // a gentle drop still drifts — never settles
      }
      b.el.addEventListener('pointerup', release);
      b.el.addEventListener('pointercancel', release);
      b.el.addEventListener('keydown', function (e) {
        var kick = 260;
        if (e.key === 'ArrowLeft') b.vx = -kick;
        else if (e.key === 'ArrowRight') b.vx = kick;
        else if (e.key === 'ArrowUp') b.vy = -kick;
        else if (e.key === 'ArrowDown') b.vy = kick;
        else return;
        e.preventDefault();
        keepMoving(b);
      });
    }

    function collide(a, b) {
      var overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      var overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (overlapX <= 0 || overlapY <= 0) return;
      if (overlapX < overlapY) {
        var dirX = (a.x + a.w / 2) < (b.x + b.w / 2) ? -1 : 1;
        if (!a.dragging) a.x += (dirX * overlapX) / 2;
        if (!b.dragging) b.x -= (dirX * overlapX) / 2;
        var tvx = a.vx; a.vx = b.vx; b.vx = tvx;
      } else {
        var dirY = (a.y + a.h / 2) < (b.y + b.h / 2) ? -1 : 1;
        if (!a.dragging) a.y += (dirY * overlapY) / 2;
        if (!b.dragging) b.y -= (dirY * overlapY) / 2;
        var tvy = a.vy; a.vy = b.vy; b.vy = tvy;
      }
      keepMoving(a); keepMoving(b);
    }

    function frame(now) {
      raf = null;
      if (!visible || document.hidden) { last = null; return; }
      if (last === null) last = now;
      var dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      var w = box.clientWidth;
      var h = box.clientHeight;

      bodies.forEach(function (b) {
        if (b.dragging) return;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vr * dt;
        if (b.rot > 14) { b.rot = 14; b.vr = -Math.abs(b.vr); }
        if (b.rot < -14) { b.rot = -14; b.vr = Math.abs(b.vr); }
        if (b.x <= 0) { b.x = 0; b.vx = Math.abs(b.vx) * 0.98; }
        if (b.x >= w - b.w) { b.x = Math.max(w - b.w, 0); b.vx = -Math.abs(b.vx) * 0.98; }
        if (b.y <= 0) { b.y = 0; b.vy = Math.abs(b.vy) * 0.98; }
        if (b.y >= h - b.h) { b.y = Math.max(h - b.h, 0); b.vy = -Math.abs(b.vy) * 0.98; }
        keepMoving(b);
      });
      for (var i = 0; i < bodies.length; i++) {
        for (var j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j]);
      }
      bodies.forEach(function (b) {
        b.x = Math.min(Math.max(b.x, 0), Math.max(w - b.w, 0));
        b.y = Math.min(Math.max(b.y, 0), Math.max(h - b.h, 0));
        draw(b);
      });
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (raf || !visible || document.hidden) return;
      last = null;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = null; last = null;
    }

    // Wait one frame so the companion CSS has laid the chips out.
    window.requestAnimationFrame(function () {
      if (!init()) {
        window.setTimeout(function () { if (init()) start(); }, 300);
        return;
      }
      if (window.IntersectionObserver) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) start(); else stop();
        }, { threshold: 0.08 }).observe(box);
      }
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else start();
      });
      var resizeTimer = null;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          measure();
          bodies.forEach(draw);
        }, 150);
      });
      start();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Homepage assembly                                                   */
  /* ------------------------------------------------------------------ */
  function isHomepage() {
    var p = window.location.pathname;
    return p === '/' || p === '/index.html' || p === '';
  }

  function setupHomepage() {
    var wrapper = document.createElement('div');
    wrapper.setAttribute('data-md-root', 'true');
    wrapper.style.display = 'contents';
    wrapper.innerHTML = homepageHTML();

    var header = document.querySelector('header');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(wrapper, header.nextSibling);
    } else if (document.body.firstChild) {
      document.body.insertBefore(wrapper, document.body.firstChild);
    } else {
      document.body.appendChild(wrapper);
    }

    setupClock(wrapper);
    setupParallax(wrapper);
    setupCounters(wrapper);
    setupProjectsAndVideos(wrapper);
    setupTerminal(wrapper);
    setupPods(wrapper);
    setupSocials(wrapper);
    setupStages(wrapper);
    setupToolsPhysics(wrapper);
  }

  /* ------------------------------------------------------------------ */
  onReady(function () {
    try { scrubPhoneText(document.body); } catch (e) { /* never break the page */ }
    try { watchForPhoneText(); } catch (e) { /* optional */ }
    try { setupHeaderTabs(); } catch (e) { /* optional */ }
    if (isHomepage()) {
      try { setupHomepage(); } catch (e) { /* homepage extras must not break the page */ }
    }
    try { setupReveal(); } catch (e) { /* optional */ }
    // One last pass in case injected or late content carried the number as text.
    try { scrubPhoneText(document.body); } catch (e) { /* optional */ }
  });
})();
