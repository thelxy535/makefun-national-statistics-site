// charts.js — dependency-free SVG charts: line, bar, donut, sparkline.
// All charts are drawn from the data in data.js; axis labels show the
// real figures, so a screenshot of any chart is readable on its own.

var Charts = (function () {
  var INK = '#1d2733';
  var GRID = '#d9dee5';
  var ACCENT = '#b3372f';
  var BLUE = '#24506e';
  var GOLD = '#c08a2e';

  function niceTicks(min, max, count) {
    if (min === max) { min -= 1; max += 1; }
    var span = max - min;
    var step0 = span / count;
    var mag = Math.pow(10, Math.floor(Math.log10(step0)));
    var norm = step0 / mag;
    var step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
    var lo = Math.floor(min / step) * step;
    var hi = Math.ceil(max / step) * step;
    var ticks = [];
    for (var v = lo; v <= hi + step * 0.001; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
    return { lo: lo, hi: hi, ticks: ticks };
  }

  function lineChart(ind, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 320;
    var padL = 64, padR = 18, padT = 26, padB = 34;
    var xs = ind.years, ys = ind.values;
    var min = Math.min.apply(null, ys), max = Math.max.apply(null, ys);
    var t = niceTicks(min - (max - min) * 0.08, max + (max - min) * 0.12, 4);
    var iw = w - padL - padR, ih = h - padT - padB;
    function X(i) { return padL + (xs.length === 1 ? iw / 2 : (i / (xs.length - 1)) * iw); }
    function Y(v) { return padT + ih - ((v - t.lo) / (t.hi - t.lo)) * ih; }
    var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" class="chart" role="img" aria-label="' + escHtml(ind.name) + '">';
    t.ticks.forEach(function (tv) {
      var y = Y(tv);
      s += '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="' + GRID + '" stroke-width="1"/>';
      s += '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" class="tick">' + fmtNum(tv, ind.decimals > 0 ? 1 : 0) + '</text>';
    });
    var pts = ys.map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ');
    s += '<polyline points="' + pts + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    ys.forEach(function (v, i) {
      var last = i === ys.length - 1;
      s += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="' + (last ? 5 : 3.5) + '" fill="' + (last ? ACCENT : '#fff') + '" stroke="' + (last ? ACCENT : BLUE) + '" stroke-width="2"/>';
      var anchor = i === 0 ? 'start' : (last ? 'end' : 'middle');
      s += '<text x="' + X(i) + '" y="' + (Y(v) - 10) + '" text-anchor="' + anchor + '" class="pt' + (last ? ' pt-last' : '') + '">' + fmtNum(v, ind.decimals) + '</text>';
      s += '<text x="' + X(i) + '" y="' + (h - 10) + '" text-anchor="middle" class="tick">' + xs[i] + '</text>';
    });
    s += '</svg>';
    return s;
  }

  function barChart(ind, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 320;
    var padL = 64, padR = 18, padT = 26, padB = 34;
    var xs = ind.years, ys = ind.values;
    var min = Math.min(0, Math.min.apply(null, ys)), max = Math.max.apply(null, ys);
    var t = niceTicks(min, max * 1.1, 4);
    var iw = w - padL - padR, ih = h - padT - padB;
    function Y(v) { return padT + ih - ((v - t.lo) / (t.hi - t.lo)) * ih; }
    var slot = iw / xs.length, bw = Math.min(46, slot * 0.62);
    var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" class="chart" role="img" aria-label="' + escHtml(ind.name) + '">';
    t.ticks.forEach(function (tv) {
      var y = Y(tv);
      s += '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="' + GRID + '" stroke-width="1"/>';
      s += '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" class="tick">' + fmtNum(tv, ind.decimals > 0 ? 1 : 0) + '</text>';
    });
    ys.forEach(function (v, i) {
      var x = padL + slot * i + (slot - bw) / 2;
      var last = i === ys.length - 1;
      s += '<rect x="' + x + '" y="' + Y(v) + '" width="' + bw + '" height="' + Math.max(1, Y(0) - Y(v)) + '" fill="' + (last ? ACCENT : BLUE) + '" rx="2"/>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (Y(v) - 8) + '" text-anchor="middle" class="pt' + (last ? ' pt-last' : '') + '">' + fmtNum(v, ind.decimals) + '</text>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (h - 10) + '" text-anchor="middle" class="tick">' + xs[i] + '</text>';
    });
    s += '</svg>';
    return s;
  }

  function donut(parts, opts) {
    opts = opts || {};
    var size = opts.size || 240, r = size / 2 - 8, cx = size / 2, cy = size / 2, inner = r * 0.58;
    var colors = [GOLD, BLUE, ACCENT];
    var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
    var angle = -Math.PI / 2;
    var s = '<svg viewBox="0 0 ' + size + ' ' + size + '" class="chart" role="img" aria-label="三次产业结构">';
    parts.forEach(function (p, i) {
      var frac = p.value / total;
      var a2 = angle + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var ix2 = cx + inner * Math.cos(a2), iy2 = cy + inner * Math.sin(a2);
      var ix1 = cx + inner * Math.cos(angle), iy1 = cy + inner * Math.sin(angle);
      s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
           ' L' + ix2.toFixed(1) + ' ' + iy2.toFixed(1) + ' A' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + ix1.toFixed(1) + ' ' + iy1.toFixed(1) + ' Z" fill="' + colors[i % colors.length] + '"/>';
      angle = a2;
    });
    s += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" class="donut-num">140.19</text>';
    s += '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="tick">万亿元 · 2025 GDP</text>';
    s += '</svg>';
    return s;
  }

  function sparkline(ind, w, h) {
    w = w || 120; h = h || 34;
    var ys = ind.values;
    if (ys.length < 2) return '';
    var min = Math.min.apply(null, ys), max = Math.max.apply(null, ys);
    var span = (max - min) || 1;
    var pts = ys.map(function (v, i) {
      var x = 3 + (i / (ys.length - 1)) * (w - 6);
      var y = 4 + (1 - (v - min) / span) * (h - 8);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="spark" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  return { line: lineChart, bar: barChart, donut: donut, spark: sparkline, INK: INK };
})();
