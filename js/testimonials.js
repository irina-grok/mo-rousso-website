/**
 * js/testimonials.js
 * Loads testimonials.json and populates #testimonials-carousel via DOM APIs.
 *
 * Depends on (load order in index.html):
 *   1. js/utils.js  → window.MoUtils (truncateCardText, attachExpandableText, escapeHtml, initialsFromName)
 *   2. this file    → window.MoTestimonials.init()
 *
 * Data source: /db/testimonials.json (original LinkedIn recommendation wording; do not modify text).
 * Mount point: #testimonials-carousel inside #social-proof.
 */
(function (global) {
  'use strict';

  var DATA_URL = 'db/testimonials.json';
  var ROOT_SELECTOR = '#testimonials-carousel';
  var PREVIEW_WORDS = 30;
  var AUTO_MS = 8000;

  /**
   * Build photo or initials avatar node.
   * Uses MoUtils.initialsFromName when photo is missing.
   * @param {object} t - testimonial record
   * @returns {HTMLElement}
   */
  function createAvatar(t) {
    var Utils = global.MoUtils;
    if (t.photo) {
      var img = document.createElement('img');
      img.className = 'testimonial-photo';
      img.src = t.photo;
      img.alt = '';
      img.width = 48;
      img.height = 48;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      return img;
    }
    var avatar = document.createElement('div');
    avatar.className = 'testimonial-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = Utils.initialsFromName(t.name);
    return avatar;
  }

  /**
   * Build one testimonial card with DOM nodes (not innerHTML for structure).
   * Quote truncation is delegated to MoUtils.attachExpandableText.
   * @param {object} t
   * @param {function} [onToggleExpand]
   * @returns {HTMLElement}
   */
  function createCard(t, onToggleExpand) {
    var Utils = global.MoUtils;
    var article = document.createElement('article');
    article.className = 'testimonial-card';

    var header = document.createElement('div');
    header.className = 'testimonial-header';
    header.appendChild(createAvatar(t));

    var meta = document.createElement('div');
    meta.className = 'testimonial-meta';

    var strong = document.createElement('strong');
    if (t.linkedin) {
      var link = document.createElement('a');
      link.href = t.linkedin;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = t.name || '';
      strong.appendChild(link);
    } else {
      strong.textContent = t.name || '';
    }
    meta.appendChild(strong);

    var title = document.createElement('span');
    title.className = 'title';
    title.textContent = t.headline || '';
    meta.appendChild(title);

    header.appendChild(meta);
    article.appendChild(header);

    // Quote body — full text stored; utils handles more… / less
    var quote = document.createElement('p');
    quote.className = 'quote card-text';
    quote.setAttribute('data-full', t.text || '');
    // Alias site styles: quote-more used historically; utils uses card-text-toggle by default
    article.appendChild(quote);

    Utils.attachExpandableText(quote, {
      maxWords: PREVIEW_WORDS,
      moreLabel: 'more\u2026',
      lessLabel: 'less',
      toggleClass: 'quote-more card-text-toggle',
      collapsedClass: 'quote-collapsed is-collapsed',
      onToggle: onToggleExpand
    });

    return article;
  }

  /**
   * Carousel shell: prev/next, dots, auto-advance with pause on hover.
   * @param {HTMLElement} root
   * @param {object[]} items
   */
  function mountCarousel(root, items) {
    var state = { index: 0, timer: null, destroyExpand: null };

    function clearRoot() {
      while (root.firstChild) {
        root.removeChild(root.firstChild);
      }
    }

    function restartTimer() {
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
      if (items.length < 2) return;
      state.timer = setInterval(function () {
        state.index = (state.index + 1) % items.length;
        render();
      }, AUTO_MS);
    }

    function render() {
      clearRoot();
      if (!items.length) {
        var empty = document.createElement('p');
        empty.className = 'section-intro';
        empty.textContent = 'No testimonials available.';
        root.appendChild(empty);
        return;
      }

      var card = createCard(items[state.index], function () {
        // Pause auto-advance while user reads expanded text
        if (state.timer) {
          clearInterval(state.timer);
          state.timer = null;
        }
      });
      root.appendChild(card);

      var controls = document.createElement('div');
      controls.className = 'carousel-controls';

      var prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'carousel-btn';
      prev.setAttribute('aria-label', 'Previous');
      prev.textContent = '\u2039';
      prev.addEventListener('click', function () {
        state.index = (state.index - 1 + items.length) % items.length;
        render();
        restartTimer();
      });

      var dots = document.createElement('div');
      dots.className = 'carousel-dots';
      items.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === state.index ? ' active' : '');
        dot.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
        dot.addEventListener('click', function () {
          state.index = i;
          render();
          restartTimer();
        });
        dots.appendChild(dot);
      });

      var next = document.createElement('button');
      next.type = 'button';
      next.className = 'carousel-btn';
      next.setAttribute('aria-label', 'Next');
      next.textContent = '\u203A';
      next.addEventListener('click', function () {
        state.index = (state.index + 1) % items.length;
        render();
        restartTimer();
      });

      controls.appendChild(prev);
      controls.appendChild(dots);
      controls.appendChild(next);
      root.appendChild(controls);
    }

    root.addEventListener('mouseenter', function () {
      if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
    });
    root.addEventListener('mouseleave', restartTimer);

    render();
    restartTimer();
  }

  /**
   * Public entry: fetch JSON and mount into the testimonials section.
   * Called from js/main.js after utils are available.
   * @param {object} [options]
   * @param {string} [options.rootSelector]
   * @param {string} [options.dataUrl]
   * @returns {Promise<void>}
   */
  function init(options) {
    var opts = options || {};
    var rootSelector = opts.rootSelector || ROOT_SELECTOR;
    var dataUrl = opts.dataUrl || DATA_URL;
    var root = document.querySelector(rootSelector);

    if (!root) {
      console.warn('[MoTestimonials] Mount point not found:', rootSelector);
      return Promise.resolve();
    }
    if (!global.MoUtils) {
      console.error('[MoTestimonials] MoUtils missing — load js/utils.js first.');
      root.textContent = 'Unable to load testimonials.';
      return Promise.resolve();
    }

    var loading = document.createElement('p');
    loading.className = 'section-intro';
    loading.textContent = 'Testimonials loading\u2026';
    root.appendChild(loading);

    return fetch(dataUrl)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var items = (data && data.testimonials) || [];
        while (root.firstChild) root.removeChild(root.firstChild);
        mountCarousel(root, items);
      })
      .catch(function (err) {
        console.error('[MoTestimonials]', err);
        while (root.firstChild) root.removeChild(root.firstChild);
        var fail = document.createElement('p');
        fail.className = 'section-intro';
        fail.textContent = 'Unable to load testimonials.';
        root.appendChild(fail);
      });
  }

  global.MoTestimonials = {
    init: init,
    createCard: createCard,
    mountCarousel: mountCarousel
  };
})(typeof window !== 'undefined' ? window : this);
