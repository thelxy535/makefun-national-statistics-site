// main.js — hash router and event wiring for 数读中国.
// Routes: #/ (home) · #/indicators · #/indicator/<id> · #/compare · #/about

(function () {
  var app = document.getElementById('app');
  var libState = { query: '', category: 'all' };
  var detailMode = {}; // indicator id -> 'line' | 'bar'
  var compareYears = { a: 2020, b: 2025 };

  function render() {
    var hash = location.hash || '#/';
    var parts = hash.replace(/^#\/?/, '').split('/');
    var head = parts[0] || '';
    window.scrollTo(0, 0);

    if (head === '' ) {
      app.innerHTML = Views.home();
    } else if (head === 'indicators') {
      app.innerHTML = Views.library(libState);
      wireLibrary();
    } else if (head === 'indicator' && parts[1]) {
      var id = parts[1];
      app.innerHTML = Views.detail(id, detailMode[id] || 'line');
      wireDetail(id);
    } else if (head === 'compare') {
      app.innerHTML = Views.compare(compareYears.a, compareYears.b);
      wireCompare();
    } else if (head === 'about') {
      app.innerHTML = Views.about();
    } else {
      app.innerHTML = Views.home();
    }
  }

  function wireLibrary() {
    var input = document.getElementById('q');
    if (input) {
      input.addEventListener('input', function () {
        libState.query = input.value;
        var pos = input.selectionStart;
        app.innerHTML = Views.library(libState);
        wireLibrary();
        var again = document.getElementById('q');
        again.focus();
        try { again.setSelectionRange(pos, pos); } catch (e) {}
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-cat]'), function (btn) {
      btn.addEventListener('click', function () {
        libState.category = btn.getAttribute('data-cat');
        app.innerHTML = Views.library(libState);
        wireLibrary();
      });
    });
  }

  function wireDetail(id) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (btn) {
      btn.addEventListener('click', function () {
        detailMode[id] = btn.getAttribute('data-mode');
        app.innerHTML = Views.detail(id, detailMode[id]);
        wireDetail(id);
      });
    });
  }

  function wireCompare() {
    var a = document.getElementById('yearA');
    var b = document.getElementById('yearB');
    function onChange() {
      compareYears.a = Number(a.value);
      compareYears.b = Number(b.value);
      app.innerHTML = Views.compare(compareYears.a, compareYears.b);
      wireCompare();
    }
    if (a) a.addEventListener('change', onChange);
    if (b) b.addEventListener('change', onChange);
  }

  window.addEventListener('hashchange', render);
  render();
})();
