/**
 * js/books.js
 * Loads books.json and populates #books-grid via DOM APIs.
 *
 * Depends on (load order in index.html):
 *   1. js/utils.js  → window.MoUtils (optional for future truncation)
 *   2. this file    → window.MoBooks.init()
 *
 * Data source: /db/books.json
 * Mount point: #books-grid inside #books.
 */
(function (global) {
  'use strict';

  var DATA_URL = 'db/books.json';
  var ROOT_SELECTOR = '#books-grid';

  /**
   * Build one book card with optional cover image.
   * @param {object} book
   * @returns {HTMLElement}
   */
  function createCard(book) {
    var article = document.createElement('article');
    article.className = 'book-card';

    if (book.coverImage) {
      var img = document.createElement('img');
      img.className = 'book-cover';
      img.src = book.coverImage;
      img.alt = (book.title || 'Book') + ' cover';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      article.appendChild(img);
    }

    var h3 = document.createElement('h3');
    h3.textContent = book.title || '';
    article.appendChild(h3);

    var p = document.createElement('p');
    p.textContent = book.description || '';
    article.appendChild(p);

    var a = document.createElement('a');
    a.href = book.amazonUrl || '#';
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'View on Amazon';
    article.appendChild(a);

    return article;
  }

  /**
   * Public entry: fetch JSON and mount into the books section.
   * Called from js/main.js.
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
      console.warn('[MoBooks] Mount point not found:', rootSelector);
      return Promise.resolve();
    }

    var loading = document.createElement('p');
    loading.className = 'section-intro';
    loading.textContent = 'Books loading…';
    root.appendChild(loading);

    return fetch(dataUrl)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var items = (data && data.books) || [];
        while (root.firstChild) root.removeChild(root.firstChild);
        items.forEach(function (book) {
          root.appendChild(createCard(book));
        });
        if (!items.length) {
          var empty = document.createElement('p');
          empty.className = 'section-intro';
          empty.textContent = 'No books available.';
          root.appendChild(empty);
        }
      })
      .catch(function (err) {
        console.error('[MoBooks]', err);
        while (root.firstChild) root.removeChild(root.firstChild);
        var fail = document.createElement('p');
        fail.className = 'section-intro';
        fail.textContent = 'Unable to load books.';
        root.appendChild(fail);
      });
  }

  global.MoBooks = {
    init: init,
    createCard: createCard
  };
})(typeof window !== 'undefined' ? window : this);
