/**
 * js/main.js
 * Site bootstrap: wires modules and global interaction handlers.
 *
 * Load order (see index.html):
 *   1. js/utils.js         → window.MoUtils
 *   2. js/testimonials.js  → window.MoTestimonials (uses MoUtils)
 *   3. js/books.js         → window.MoBooks
 *   4. js/main.js          → calls MoTestimonials.init(), MoBooks.init(), binds CTA tracking
 */
(function (global) {
  'use strict';

  /**
   * Push cta_click events to dataLayer for GA4/GTM when measurement is connected.
   * Bound once at document level; reads data-channel / data-placement on links.
   */
  function bindCtaTracking() {
    document.addEventListener('click', function (event) {
      var el = event.target && event.target.closest
        ? event.target.closest('[data-channel]')
        : null;
      if (!el) return;

      global.dataLayer = global.dataLayer || [];
      global.dataLayer.push({
        event: 'cta_click',
        channel: el.getAttribute('data-channel') || '',
        placement: el.getAttribute('data-placement') || '',
        copy_variant: (el.textContent || '').trim().slice(0, 80)
      });
    });
  }

  function boot() {
    bindCtaTracking();

    // Testimonials section: DOM population + reusable truncate from utils
    if (global.MoTestimonials && typeof global.MoTestimonials.init === 'function') {
      global.MoTestimonials.init();
    } else {
      console.warn('[main] MoTestimonials not available');
    }

    // Books section: DOM population from JSON with cover images
    if (global.MoBooks && typeof global.MoBooks.init === 'function') {
      global.MoBooks.init();
    } else {
      console.warn('[main] MoBooks not available');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(typeof window !== 'undefined' ? window : this);
