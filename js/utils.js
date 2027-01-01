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
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/\"/g, '"')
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
   * Split a class-name string (or array) into valid tokens for classList.
   * classList.add/remove reject strings that contain spaces.
   * @param {string|string[]} value
   * @returns {string[]}
   */
  function classTokens(value) {
    if (Array.isArray(value)) {
      return value
        .map(function (part) {
          return String(part || '').trim();
        })
        .filter(Boolean);
    }
    return String(value || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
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
    var collapsedTokens = classTokens(collapsedClass);
    var onToggle = typeof opts.onToggle === 'function' ? opts.onToggle : null;

    // Prefer data-full if already set (e.g. by renderers); otherwise use current textContent.
    var fullText =
      textEl.getAttribute('data-full') ||
      textEl.textContent ||
      '';
    textEl.setAttribute('data-full', fullText);

    var preview = truncateCardText(fullText, maxWords);

    function addCollapsed() {
      if (collapsedTokens.length) {
        textEl.classList.add.apply(textEl.classList, collapsedTokens);
      }
    }

    function removeCollapsed() {
      if (collapsedTokens.length) {
        textEl.classList.remove.apply(textEl.classList, collapsedTokens);
      }
    }

    function renderCollapsed() {
      addCollapsed();
      textEl.innerHTML = '';
      textEl.appendChild(document.createTextNode(preview.short + ' '));
      if (preview.needsMore) {
        var btn = document.createElement('button');
        btn.type = 'button';
        // className accepts a space-separated list; classList does not
        btn.className = toggleClass;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = moreLabel;
        textEl.appendChild(btn);
      }
    }

    function renderExpanded() {
      removeCollapsed();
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
      if (!target || !target.classList) {
        return;
      }
      // Support multi-token toggleClass by checking the first token (or any)
      var toggleTokens = classTokens(toggleClass);
      var isToggle = toggleTokens.some(function (token) {
        return target.classList.contains(token);
      });
      if (!isToggle) {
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
      removeCollapsed();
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
