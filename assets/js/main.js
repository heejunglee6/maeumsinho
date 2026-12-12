(function () {
  'use strict';

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    nav.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
        var idx = Math.max(0, siblings.indexOf(el)) % 4;
        el.style.transitionDelay = (idx * 70) + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- book detail modal ---------- */
  var modal = document.getElementById('book-modal');
  if (!modal) return;

  var mImg = document.getElementById('modal-img');
  var mKicker = document.getElementById('modal-kicker');
  var mTitle = document.getElementById('modal-title');
  var mAuthor = document.getElementById('modal-author');
  var mPrice = document.getElementById('modal-price');
  var mKyobo = document.getElementById('modal-kyobo');
  var mYes24 = document.getElementById('modal-yes24');
  var mSoon = document.getElementById('modal-soon');
  var mContent = document.getElementById('modal-content');
  var closeBtn = modal.querySelector('.modal-close');
  var card = modal.querySelector('.modal-card');
  var lastFocus = null;

  function fullSrc(src) {
    return (src || '').replace(/-sm\.jpg(\?.*)?$/, '.jpg');
  }

  function openModal(book) {
    var data = book.querySelector('.book-data');
    var cover = book.querySelector('.book-cover img');
    var links = book.querySelectorAll('.book-links a');
    var soon = book.querySelector('.buy-soon');
    var kicker = book.querySelector('.book-kicker');
    var titleEl = book.querySelector('.book-title');
    var authorEl = book.querySelector('.book-author');

    lastFocus = document.activeElement;

    mImg.src = fullSrc(cover.getAttribute('src'));
    mImg.alt = cover.getAttribute('alt') || '';
    mKicker.textContent = kicker ? kicker.textContent : '';
    mTitle.textContent = titleEl ? titleEl.textContent.trim() : '';
    mAuthor.textContent = authorEl ? authorEl.textContent.trim() + ' 지음' : '';

    mPrice.innerHTML = soon
      ? '정가 7,000원 <span class="note">출간 준비 중 · 서점 검수 중</span>'
      : '정가 7,000원 <span class="note">교보·예스24 쿠폰가 6,300원</span>';

    if (links[0]) mKyobo.href = links[0].href;
    if (links[1]) mYes24.href = links[1].href;
    mKyobo.hidden = !links[0];
    mYes24.hidden = !links[1];
    if (mSoon) mSoon.hidden = !soon;

    mContent.innerHTML = data ? data.innerHTML : '';

    modal.hidden = false;
    document.body.classList.add('modal-open');
    card.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('.book').forEach(function (book) {
    var triggers = book.querySelectorAll('.book-cover, .book-title button, .book-more');
    triggers.forEach(function (t) {
      t.addEventListener('click', function () { openModal(book); });
    });
  });

  modal.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      var focusables = card.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
