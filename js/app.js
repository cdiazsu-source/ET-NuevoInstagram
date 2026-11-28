/* UIFCE · Portal Instagram — lógica de la página (vanilla JS) */
(function () {
  'use strict';

  var STORAGE_KEY = 'uifce-checklist-v1';

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function showToast(msg, isError) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.toggle('error', !!isError);
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- Copiar al portapapeles ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-copy'));
      if (!target) return;
      var text = target.innerText.trim();
      copyText(text).then(function (ok) {
        if (ok) {
          showToast(btn.getAttribute('data-toast') || 'Copiado');
          var original = btn.textContent;
          btn.textContent = '✓ Copiado';
          setTimeout(function () { btn.textContent = original; }, 1800);
        } else {
          showToast('No se pudo copiar. Seleccione el texto manualmente.', true);
        }
      });
    });
  });

  /* ---------- Contador de la biografía (límite de Instagram: 150) ---------- */
  var bio = document.getElementById('bio-text');
  var counter = document.getElementById('bio-counter');
  if (bio && counter) {
    var len = bio.innerText.trim().length;
    counter.textContent = len + '/150 caracteres';
    counter.classList.toggle('over', len > 150);
  }

  /* ---------- Checklist ---------- */
  var form = document.getElementById('checklist-form');
  if (form) {
    var boxes = Array.prototype.slice.call(form.querySelectorAll('input[type="checkbox"]'));
    var bar = document.getElementById('progress-bar');
    var status = document.getElementById('check-status');
    var statusText = document.getElementById('status-text');

    var saved = [];
    try { saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { saved = []; }
    boxes.forEach(function (b, i) { b.checked = !!saved[i]; });

    var update = function () {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var total = boxes.length;
      var ready = done === total;
      boxes.forEach(function (b) { b.closest('.check-item').classList.toggle('is-done', b.checked); });
      if (bar) bar.style.width = (done / total * 100) + '%';
      status.classList.toggle('is-ready', ready);
      statusText.textContent = ready
        ? '✔ Apto para publicación institucional'
        : done + ' de ' + total + ' verificados · Pendiente de revisión';
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(boxes.map(function (b) { return b.checked; }))); } catch (e) { /* sin almacenamiento */ }
    };

    boxes.forEach(function (b) { b.addEventListener('change', update); });
    var reset = document.getElementById('check-reset');
    if (reset) reset.addEventListener('click', function () {
      boxes.forEach(function (b) { b.checked = false; });
      update();
      showToast('Checklist reiniciado');
    });
    update();
  }

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Navegación suave + foco accesible ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return; /* enlace "#" placeholder: no hacer scroll */
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* ---------- Aviso si el CTA aún es placeholder ---------- */
  var cta = document.getElementById('cta-instagram');
  if (cta) {
    cta.addEventListener('click', function (e) {
      if (cta.getAttribute('href') === '#') {
        e.preventDefault();
        showToast('Pendiente: reemplazar URL_NUEVO_INSTAGRAM_UIFCE en index.html', true);
      }
    });
  }

  /* ---------- Resaltar sección activa en el menú ---------- */
  if ('IntersectionObserver' in window && menu) {
    var links = {};
    menu.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          links[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
