/* ==========================================================================
   site.js — Shared Bilingual Engine (KOR/ENG), Header/Footer Helpers & Events
   Preserves paperhwi.github.io's localStorage key (`biodraft_lang`) so language
   preference persists seamlessly across /, /projects, /publications, /notes,
   /about, and /consulting.
   ========================================================================== */
(function () {
  var KEY = 'biodraft_lang';

  function getLang() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'ko' || saved === 'en') return saved;
    return (navigator.language || 'ko').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function applyLang(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'ko';

    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ko === undefined) {
        el.dataset.ko = el.innerHTML;
      }
      el.innerHTML = en ? el.dataset.en : el.dataset.ko;
    });

    document.querySelectorAll('[data-en-placeholder]').forEach(function (el) {
      if (el.dataset.koPlaceholder === undefined) {
        el.dataset.koPlaceholder = el.getAttribute('placeholder') || '';
      }
      el.setAttribute('placeholder', en ? el.dataset.enPlaceholder : el.dataset.koPlaceholder);
    });

    var titleEl = document.querySelector('title[data-title-en]');
    if (titleEl) {
      if (titleEl.dataset.titleKo === undefined) {
        titleEl.dataset.titleKo = titleEl.textContent;
      }
      titleEl.textContent = en ? titleEl.dataset.titleEn : titleEl.dataset.titleKo;
    }

    document.querySelectorAll('.lang-switch button, .lang button').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    try { localStorage.setItem(KEY, lang); } catch (e) {}

    window.PAPERHWI_LANG = lang;
    window.dispatchEvent(new CustomEvent('paperhwi:langchange', { detail: { lang: lang } }));
  }

  function initHeader() {
    var header = document.querySelector('.site-header, header');
    var burger = document.querySelector('.burger');
    if (header && burger) {
      burger.addEventListener('click', function () {
        var open = header.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      header.querySelectorAll('.nav-links a').forEach(function (a) {
        a.addEventListener('click', function () {
          header.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.querySelectorAll('.lang-switch button, .lang button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.dataset.lang);
      });
    });
  }

  window.PaperhwiSite = {
    getLang: getLang,
    applyLang: applyLang
  };

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    applyLang(getLang());
  });
})();
