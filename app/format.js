// format.js — number and change formatting helpers for 数读中国.

function fmtNum(value, decimals) {
  var d = decimals == null ? 0 : decimals;
  var fixed = Number(value).toFixed(d);
  var parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

function fmtSigned(value, decimals) {
  var d = decimals == null ? 1 : decimals;
  var v = Number(value);
  var sign = v > 0 ? '+' : (v < 0 ? '−' : '');
  return sign + fmtNum(Math.abs(v), d);
}

function fmtPctChange(from, to) {
  if (from === 0 || from == null || to == null) return '—';
  var pct = ((to - from) / Math.abs(from)) * 100;
  return fmtSigned(pct, 1) + '%';
}

function escHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function indicatorById(id) {
  var list = CN_DATA.indicators;
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function categoryName(id) {
  var cats = CN_DATA.categories;
  for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].name;
  return '';
}

function latestOf(ind) {
  var n = ind.values.length;
  return { year: ind.years[n - 1], value: ind.values[n - 1] };
}

function valueInYear(ind, year) {
  for (var i = 0; i < ind.years.length; i++) if (ind.years[i] === year) return ind.values[i];
  return null;
}

// Rank of the latest value inside its own series, 1 = highest.
function rankOfLatest(ind) {
  var latest = ind.values[ind.values.length - 1];
  var sorted = ind.values.slice().sort(function (a, b) { return b - a; });
  return { rank: sorted.indexOf(latest) + 1, of: ind.values.length };
}
