/* ============================================================
   Byars Homepage v7 — interaction script
   ============================================================ */
(function(){
  'use strict';

  // 1) Lucide icons
  function injectIcons(){
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons({ attrs:{ class:'icn', 'stroke-width':1.75 }});
    }
  }
  injectIcons();

  // 2) Rotating utility messages
  (function(){
    var msgs = document.querySelectorAll('.utility-rotate span');
    if (msgs.length < 2) return;
    var i = 0;
    setInterval(function(){
      msgs[i].classList.remove('is-active');
      i = (i + 1) % msgs.length;
      msgs[i].classList.add('is-active');
    }, 5000);
  })();

  // 3) Mobile drawer
  (function(){
    var drawer = document.getElementById('drawer');
    var overlay = document.querySelector('.drawer-overlay');
    if (!drawer || !overlay) return;
    var toggles = document.querySelectorAll('[data-drawer-toggle]');
    var closes = document.querySelectorAll('[data-drawer-close]');
    function open(){
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden','false');
      overlay.classList.add('is-open');
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      toggles.forEach(function(t){ t.setAttribute('aria-expanded','true'); });
    }
    function close(){
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden','true');
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
      toggles.forEach(function(t){ t.setAttribute('aria-expanded','false'); });
      setTimeout(function(){ overlay.hidden = true; }, 280);
    }
    toggles.forEach(function(t){ t.addEventListener('click', function(e){ e.preventDefault(); drawer.classList.contains('is-open') ? close() : open(); }); });
    closes.forEach(function(c){ c.addEventListener('click', close); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && drawer.classList.contains('is-open')) close(); });
  })();

  // 4) State-by-state plastic ban tabs
  (function(){
    var tabs = document.querySelectorAll('.state-tab');
    if (!tabs.length) return;
    var panels = document.querySelectorAll('[data-state-panel]');
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(){
        var state = tab.getAttribute('data-state');
        tabs.forEach(function(t){
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        panels.forEach(function(p){
          var match = p.getAttribute('data-state-panel') === state;
          p.classList.toggle('is-active', match);
          p.hidden = !match;
        });
      });
    });
  })();

  // 5) Compliance audit form stub
  window.byarsAuditSubmit = function(e, form){
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return false; }
    var btn = form.querySelector('button[type=submit]');
    btn.classList.add('ok');
    btn.textContent = 'Request received ✓';
    btn.disabled = true;
    return false;
  };

  // 6) Hero slider
  (function(){
    var slider = document.querySelector('.hero-slider');
    if (!slider) return;
    var slides = slider.querySelectorAll('.hero-slide');
    var dots = slider.querySelectorAll('[data-hero-goto]');
    var prevBtn = slider.querySelector('[data-hero-prev]');
    var nextBtn = slider.querySelector('[data-hero-next]');
    var counter = document.getElementById('hero-counter-current');
    var total = slides.length;
    if (total < 2) return;
    var current = 0;
    var SLIDE_MS = 6000;
    var paused = false;
    var timer = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(i){
      slides[current].classList.remove('is-active');
      slides[current].setAttribute('aria-hidden','true');
      dots[current].classList.remove('is-active');
      dots[current].setAttribute('aria-selected','false');
      current = ((i % total) + total) % total;
      slides[current].classList.add('is-active');
      slides[current].removeAttribute('aria-hidden');
      dots[current].classList.add('is-active');
      dots[current].setAttribute('aria-selected','true');
      if (counter) counter.textContent = String(current + 1).padStart(2,'0');
    }
    function next(){ go(current + 1); }
    function prev(){ go(current - 1); }
    function start(){ stop(); if (reduced) return; timer = setInterval(function(){ if (!paused) next(); }, SLIDE_MS); }
    function stop(){ if (timer){ clearInterval(timer); timer = null; } }
    dots.forEach(function(d){ d.addEventListener('click', function(){ var i = parseInt(d.getAttribute('data-hero-goto'),10); if(!isNaN(i)){ go(i); start(); } }); });
    if (prevBtn) prevBtn.addEventListener('click', function(){ prev(); start(); });
    if (nextBtn) nextBtn.addEventListener('click', function(){ next(); start(); });
    slider.addEventListener('mouseenter', function(){ paused = true; });
    slider.addEventListener('mouseleave', function(){ paused = false; });
    slider.addEventListener('focusin', function(){ paused = true; });
    slider.addEventListener('focusout', function(){ paused = false; });
    slider.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft') { prev(); start(); }
      else if (e.key === 'ArrowRight') { next(); start(); }
    });
    document.addEventListener('visibilitychange', function(){ if (document.hidden) stop(); else start(); });
    start();
  })();

  // 7) Cookie consent banner
  (function(){
    var bar = document.getElementById('cookieBar');
    if (!bar) return;
    try {
      if (localStorage.getItem('byars-cookies')) return;
    } catch(e){}
    setTimeout(function(){
      bar.hidden = false;
      requestAnimationFrame(function(){ bar.classList.add('is-visible'); });
    }, 800);
    bar.addEventListener('click', function(e){
      var btn = e.target.closest('[data-cookie]');
      if (!btn) return;
      try { localStorage.setItem('byars-cookies', btn.getAttribute('data-cookie')); } catch(e){}
      bar.classList.remove('is-visible');
      setTimeout(function(){ bar.hidden = true; }, 600);
    });
  })();

  // 8) Sticky mobile trade-account CTA (mobile only, after 30s OR 50% scroll)
  (function(){
    var cta = document.getElementById('mobileTradeCta');
    if (!cta) return;
    var isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (!isMobile) return;
    try {
      if (sessionStorage.getItem('byars-mtc-dismissed')) return;
    } catch(e){}
    var shown = false;
    function show(){
      if (shown) return;
      shown = true;
      cta.hidden = false;
      requestAnimationFrame(function(){ cta.classList.add('is-visible'); });
    }
    setTimeout(show, 30000);
    window.addEventListener('scroll', function(){
      var pct = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (pct > 0.5) show();
    }, { passive: true });
    var closeBtn = cta.querySelector('[data-mtc-close]');
    if (closeBtn) closeBtn.addEventListener('click', function(){
      cta.classList.remove('is-visible');
      setTimeout(function(){ cta.hidden = true; }, 300);
      try { sessionStorage.setItem('byars-mtc-dismissed','1'); } catch(e){}
    });
  })();

  // 9) Re-inject lucide icons after any late DOM (e.g. drawer open)
  document.addEventListener('click', function(){ setTimeout(injectIcons, 50); }, { capture:true });
})();
