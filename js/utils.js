/**
 * js/utils.js
 * Shared helpers for any card-style UI (testimonials, books, contact, future sections).
 *
 * Exposed on window.MoUtils so non-module scripts can call these without a bundler.
 * Consumers:
 *   - js/testimonials.js → truncateCardText, attachExpandableText, escapeHtml, initialsFromName
 *   - Future: books or long copy cards can reuse the same truncate API
 */
(function (global) {
  'use strict';

  /**
   * Count words in a string (whitespace-separated tokens).
   * @param {string} str
   * @returns {number}
   */
  function wordCount(str) {
    return String(str || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }

  /**
   * Escape text for safe insertion into HTML attribute or text nodes via string templates.
   * @param {string} str
   * @returns {string}
   */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Build initials from a display name (max 2 characters).
   * @param {string} name
   * @returns {string}
   */
  function initialsFromName(name) {
    return String(name || '?')
      .split(/\s+/)
      .filter(Boolean)
      .map(function (part) {
        return part.charAt(0);
      })
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  /**
   * Truncate by word count for card previews.
   * Reusable for testimonials, long book blurbs, FAQ answers, etc.
   *
   * @param {string} text - Full original text (must not be altered upstream)
   * @param {number} [maxWords=30] - Preview word budget
   * @returns {{ short: string, full: string, needsMore: boolean, wordCount: number }}
   */
  function truncateCardText(text, maxWords) {
    var full = String(text == null ? '' : text);
    var limit = typeof maxWords === 'number' && maxWords > 0 ? maxWords : 30;
    var words = full.trim().split(/\s+/).filter(Boolean);
    var count = words.length;

    if (count <= limit) {
      return {
        short: full,
        full: full,
        needsMore: false,
        wordCount: count
      };
    }

    return {
      short: words.slice(0, limit).join(' ') + '\u2026',
      full: full,
      needsMore: true,
      wordCount: count
    };
  }

  /**
   * Attach expand/collapse behavior to a text element that may be truncated.
   * Works for any card type: pass the body element and options.
   *
   * Expected markup after init (when truncated):
   *   <p class="card-text is-collapsed" data-full="...">preview…
   *     <button type="button" class="card-text-toggle" aria-expanded="false">more…</button>
   *   </p>
   *
   * @param {HTMLElement} textEl - Element that holds the card body text
   * @param {object} [options]
   * @param {number} [options.maxWords=30]
   * @param {string} [options.moreLabel='more…']
   * @param {string} [options.lessLabel='less']
   * @param {string} [options.toggleClass='card-text-toggle']
   * @param {string} [options.collapsedClass='is-collapsed']
   * @param {function} [options.onToggle] - Optional callback(expanded:boolean)
   * @returns {{ destroy: function }} cleanup handle
   */
  function attachExpandableText(textEl, options) {
    if (!textEl) {
      return { destroy: function () {} };
    }

    var opts = options || {};
    var maxWords = opts.maxWords != null ? opts.maxWords : 30;
    var moreLabel = opts.moreLabel != null ? opts.moreLabel : 'more\u2026';
    var lessLabel = opts.lessLabel != null ? opts.lessLabel : 'less';
    var toggleClass = opts.toggleClass || 'card-text-toggle';
    var collapsedClass = opts.collapsedClass || 'is-collapsed';
    var onToggle = typeof opts.onToggle === 'function' ? opts.onToggle : null;

    // Prefer data-full if already set (e.g. by renderers); otherwise use current textContent.
    var fullText =
      textEl.getAttribute('data-full') ||
      textEl.textContent ||
      '';
    textEl.setAttribute('data-full', fullText);

    var preview = truncateCardText(fullText, maxWords);

    function renderCollapsed() {
      textEl.classList.add(collapsedClass);
      textEl.innerHTML = '';
      textEl.appendChild(document.createTextNode(preview.short + ' '));
      if (preview.needsMore) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = toggleClass;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = moreLabel;
        textEl.appendChild(btn);
      }
    }

    function renderExpanded() {
      textEl.classList.remove(collapsedClass);
      textEl.innerHTML = '';
      textEl.appendChild(document.createTextNode(fullText + ' '));
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = toggleClass;
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = lessLabel;
      textEl.appendChild(btn);
    }

    function onClick(event) {
      var target = event.target;
      if (!target || !target.classList || !target.classList.contains(toggleClass)) {
        return;
      }
      event.preventDefault();
      var expanded = target.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        renderCollapsed();
        if (onToggle) onToggle(false);
      } else {
        renderExpanded();
        if (onToggle) onToggle(true);
      }
    }

    if (preview.needsMore) {
      renderCollapsed();
      textEl.addEventListener('click', onClick);
    } else {
      textEl.textContent = fullText;
      textEl.classList.remove(collapsedClass);
    }

    return {
      destroy: function () {
        textEl.removeEventListener('click', onClick);
      }
    };
  }

  global.MoUtils = {
    wordCount: wordCount,
    escapeHtml: escapeHtml,
    initialsFromName: initialsFromName,
    truncateCardText: truncateCardText,
    attachExpandableText: attachExpandableText
  };
})(typeof window !== 'undefined' ? window : this);
