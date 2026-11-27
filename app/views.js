// views.js — page renderers for 数读中国 (home, library, detail,
// compare, sources). Every number shown comes from CN_DATA in data.js.

var Views = (function () {
  function el(html) { return html; }

  function header(active) {
    function link(route, zh, en) {
      return '<a href="#' + route + '" class="navlink' + (active === route ? ' on' : '') + '">' + zh + '<span>' + en + '</span></a>';
    }
    return '<header class="topbar">' +
      '<a class="brand" href="#/"><span class="brand-mark">数</span><span class="brand-text">数读中国<small>CHINA IN FIGURES · 国家统计图鉴</small></span></a>' +
      '<nav class="nav">' +
      link('/', '概览', 'Overview') +
      link('/indicators', '指标库', 'Indicators') +
      link('/compare', '对比', 'Compare') +
      link('/about', '数据来源', 'Sources') +
      '</nav></header>';
  }

  function footer() {
    return '<footer class="foot">' +
      '<p>数据来源：国家统计局历年《国民经济和社会发展统计公报》及海关总署统计（详见“数据来源”页）。本站为离线静态页面，数据为公报发布口径的摘编，引用请以国家统计局原始发布为准。</p>' +
      '<p class="foot-line">数读中国 · China in Figures — built for the make.fun national statistics bounty.</p>' +
      '</footer>';
  }

  function page(active, body) {
    return header(active) + '<main>' + body + '</main>' + footer();
  }

  // ---------- home ----------
  function home() {
    var snap = CN_DATA.snapshot;
    var cards = snap.cards.map(function (c) {
      return '<a class="stat-card" href="' + c.href + '"><span class="stat-label">' + escHtml(c.label) + '</span>' +
        '<span class="stat-value">' + escHtml(c.value) + (c.unit ? '<small>' + escHtml(c.unit) + '</small>' : '') + '</span>' +
        '<span class="stat-delta">' + escHtml(c.delta) + '</span></a>';
    }).join('');

    var gdp = indicatorById('gdp-growth');
    var pop = indicatorById('population');
    var parts = snap.gdpStructure.map(function (p) {
      return '<li><i style="background:' + ['#c08a2e', '#24506e', '#b3372f'][snap.gdpStructure.indexOf(p)] + '"></i>' +
        '<b>' + p.name + '</b><span>' + fmtNum(p.value, 0) + ' 亿元 · 占 ' + fmtNum(p.share, 1) + '% · 增长 ' + fmtNum(p.growth, 1) + '%</span></li>';
    }).join('');

    var facts = snap.facts.map(function (f) {
      return '<div class="fact"><h4>' + escHtml(f.k) + '</h4><p>' + escHtml(f.v) + '</p></div>';
    }).join('');

    var body =
      '<section class="hero">' +
        '<p class="kicker">中华人民共和国 · 官方统计数据</p>' +
        '<h1>用官方数字，读懂中国这一年</h1>' +
        '<p class="lede">本站收录国家统计局《国民经济和社会发展统计公报》发布的核心指标：最新年度（2025 年）全景、近十年历史序列、逐项标注的来源与口径。所有图表均由本站数据现场绘制，无估算、无插值。</p>' +
        '<p class="hero-actions"><a class="btn" href="#/indicators">浏览全部指标</a><a class="btn ghost" href="#/compare">做一次今昔对比</a></p>' +
      '</section>' +
      '<section><h2 class="sec-title">2025 年 · 关键数字</h2><div class="stat-grid">' + cards + '</div>' +
      '<p class="src-note">' + escHtml(snap.source) + '</p></section>' +
      '<section class="two-col">' +
        '<div class="panel"><h3>GDP 增速（2019–2025，%）</h3>' + Charts.line(gdp, { width: 560, height: 250 }) +
        '<p class="panel-note">' + escHtml(gdp.insight) + ' <a href="#/indicator/gdp-growth">查看详情 →</a></p></div>' +
        '<div class="panel"><h3>2025 年三次产业结构</h3><div class="donut-wrap">' + Charts.donut(snap.gdpStructure) +
        '<ul class="legend">' + parts + '</ul></div>' +
        '<p class="panel-note">第三产业占 57.7%，为 GDP 第一大部门。来源：2025 年统计公报。</p></div>' +
      '</section>' +
      '<section class="two-col">' +
        '<div class="panel"><h3>年末总人口（2016–2025，万人）</h3>' + Charts.bar(pop, { width: 560, height: 250 }) +
        '<p class="panel-note">' + escHtml(pop.insight) + ' <a href="#/indicator/population">查看详情 →</a></p></div>' +
        '<div class="panel cta-panel"><h3>从这里开始</h3>' +
        '<ul class="start-list">' +
        '<li><a href="#/indicators">指标库</a> — 12 项核心指标，可搜索、可按分类浏览，每项都有完整历史序列与数据表。</li>' +
        '<li><a href="#/indicator/income">居民收入</a> — 人均可支配收入十年由 23,821 元增至 43,377 元。</li>' +
        '<li><a href="#/compare">对比工具</a> — 任选两个年份，逐项比较全部指标的变化幅度。</li>' +
        '<li><a href="#/about">数据来源</a> — 每项数字对应的公报与公告，以及修订口径说明。</li>' +
        '</ul></div>' +
      '</section>' +
      '<section><h2 class="sec-title">2025 年 · 年度要点</h2><div class="fact-grid">' + facts + '</div></section>';

    return page('/', body);
  }

  // ---------- indicator library ----------
  function library(state) {
    var q = (state.query || '').trim();
    var cat = state.category || 'all';
    var chips = [{ id: 'all', name: '全部' }].concat(CN_DATA.categories).map(function (c) {
      return '<button class="chip' + (cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '">' + c.name + '</button>';
    }).join('');

    var list = CN_DATA.indicators.filter(function (ind) {
      if (cat !== 'all' && ind.category !== cat) return false;
      if (!q) return true;
      var hay = (ind.name + ind.short + ind.en + categoryName(ind.category)).toLowerCase();
      return hay.indexOf(q.toLowerCase()) !== -1;
    });

    var cards = list.map(function (ind) {
      var last = latestOf(ind);
      var range = ind.years.length > 1 ? ind.years[0] + '–' + ind.years[ind.years.length - 1] + ' 年' : '最新公报数';
      return '<a class="ind-card" href="#/indicator/' + ind.id + '">' +
        '<span class="ind-cat">' + escHtml(categoryName(ind.category)) + '</span>' +
        '<h3>' + escHtml(ind.name) + '</h3>' +
        '<p class="ind-en">' + escHtml(ind.en) + '</p>' +
        '<p class="ind-value">' + fmtNum(last.value, ind.decimals) + '<small>' + escHtml(ind.unit) + '</small></p>' +
        '<p class="ind-meta">' + last.year + ' 年 · ' + range + '</p>' +
        Charts.spark(ind) +
        '</a>';
    }).join('');

    var body =
      '<section class="page-head"><h1>指标库</h1>' +
      '<p>共 ' + CN_DATA.indicators.length + ' 项核心指标。搜索名称，或按分类浏览；点开任一指标可看图表、逐年数据表与来源口径。</p></section>' +
      '<div class="tools"><input id="q" type="search" placeholder="搜索指标，如：人口、失业率、出口…" value="' + escHtml(q) + '" aria-label="搜索指标">' +
      '<div class="chips">' + chips + '</div></div>' +
      (list.length ? '<div class="ind-grid">' + cards + '</div>'
                   : '<p class="empty">没有匹配的指标。换个关键词试试，例如“收入”或“粮食”。</p>');

    return page('/indicators', body);
  }

  // ---------- indicator detail ----------
  function detail(id, mode) {
    var ind = indicatorById(id);
    if (!ind) return page('/indicators', '<p class="empty">未找到该指标。<a href="#/indicators">返回指标库</a></p>');
    mode = mode === 'bar' ? 'bar' : 'line';
    var last = latestOf(ind);
    var vals = ind.values;
    var maxI = vals.indexOf(Math.max.apply(null, vals));
    var minI = vals.indexOf(Math.min.apply(null, vals));
    var rk = rankOfLatest(ind);

    var chart = '';
    if (vals.length >= 2) {
      chart = '<div class="chart-tools">' +
        '<button class="chip' + (mode === 'line' ? ' on' : '') + '" data-mode="line">折线图</button>' +
        '<button class="chip' + (mode === 'bar' ? ' on' : '') + '" data-mode="bar">柱状图</button></div>' +
        (mode === 'line' ? Charts.line(ind) : Charts.bar(ind));
    } else {
      chart = '<p class="big-single">' + fmtNum(last.value, ind.decimals) + '<small>' + escHtml(ind.unit) + '（' + last.year + ' 年）</small></p>';
    }

    var rows = ind.years.map(function (y, i) {
      var prev = i > 0 ? vals[i - 1] : null;
      var chg = prev == null ? '—' : fmtSigned(vals[i] - prev, ind.decimals === 0 ? 0 : 1);
      return '<tr' + (i === vals.length - 1 ? ' class="last"' : '') + '><td>' + y + '</td><td>' + fmtNum(vals[i], ind.decimals) + '</td><td>' + chg + '</td></tr>';
    }).join('');

    var body =
      '<p class="crumb"><a href="#/indicators">← 指标库</a> · ' + escHtml(categoryName(ind.category)) + '</p>' +
      '<section class="page-head"><h1>' + escHtml(ind.name) + '</h1><p class="ind-en">' + escHtml(ind.en) + '</p></section>' +
      '<div class="detail-grid"><div class="panel chart-panel">' + chart +
      '<p class="panel-note">' + escHtml(ind.insight) + '</p></div>' +
      '<aside class="panel side">' +
        '<h3>最新值</h3><p class="side-big">' + fmtNum(last.value, ind.decimals) + '<small>' + escHtml(ind.unit) + '</small></p>' +
        '<p class="side-sub">' + last.year + ' 年</p>' +
        '<dl class="side-dl">' +
        '<div><dt>序列内最高</dt><dd>' + fmtNum(vals[maxI], ind.decimals) + ' ' + escHtml(ind.unit) + '（' + ind.years[maxI] + ' 年）</dd></div>' +
        '<div><dt>序列内最低</dt><dd>' + fmtNum(vals[minI], ind.decimals) + ' ' + escHtml(ind.unit) + '（' + ind.years[minI] + ' 年）</dd></div>' +
        (vals.length > 1 ? '<div><dt>最新值在本序列排名</dt><dd>第 ' + rk.rank + ' 位 / 共 ' + rk.of + ' 年</dd></div>' : '') +
        '</dl>' +
        '<h3>口径与来源</h3><p class="side-note">' + escHtml(ind.note) + '</p><p class="side-note">' + escHtml(ind.source) + '</p>' +
      '</aside></div>' +
      '<section class="panel table-panel"><h3>逐年数据</h3>' +
      '<table class="data-table"><thead><tr><th>年份</th><th>数值（' + escHtml(ind.unit) + '）</th><th>比上年变化</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="src-note">' + escHtml(ind.source) + '</p></section>';

    return page('/indicators', body);
  }

  // ---------- compare ----------
  function compare(yearA, yearB) {
    var allYears = [];
    CN_DATA.indicators.forEach(function (ind) {
      ind.years.forEach(function (y) { if (allYears.indexOf(y) === -1) allYears.push(y); });
    });
    allYears.sort(function (a, b) { return a - b; });
    function options(sel) {
      return allYears.map(function (y) { return '<option value="' + y + '"' + (y === sel ? ' selected' : '') + '>' + y + ' 年</option>'; }).join('');
    }
    var rows = CN_DATA.indicators.map(function (ind) {
      var a = valueInYear(ind, yearA), b = valueInYear(ind, yearB);
      if (a == null || b == null) {
        return '<tr><td><a href="#/indicator/' + ind.id + '">' + escHtml(ind.short) + '</a></td><td colspan="4" class="na">该指标无 ' + (a == null ? yearA : yearB) + ' 年数据</td></tr>';
      }
      var diff = b - a;
      var rateCell = ind.unit === '%' ? '—' : fmtPctChange(a, b);
      return '<tr><td><a href="#/indicator/' + ind.id + '">' + escHtml(ind.short) + '</a><span class="unit">' + escHtml(ind.unit) + '</span></td>' +
        '<td>' + fmtNum(a, ind.decimals) + '</td><td>' + fmtNum(b, ind.decimals) + '</td>' +
        '<td class="' + (diff > 0 ? 'up' : diff < 0 ? 'down' : '') + '">' + fmtSigned(diff, ind.decimals === 0 ? 0 : 1) + '</td>' +
        '<td class="' + (diff > 0 ? 'up' : diff < 0 ? 'down' : '') + '">' + rateCell + '</td></tr>';
    }).join('');

    var ranks = CN_DATA.indicators.filter(function (ind) { return ind.values.length > 1; }).map(function (ind) {
      var rk = rankOfLatest(ind);
      var tag = rk.rank === 1 ? '序列最高' : (rk.rank === ind.values.length ? '序列最低' : '第 ' + rk.rank + ' 位');
      return '<li><a href="#/indicator/' + ind.id + '">' + escHtml(ind.short) + '</a><span>2025 年 ' + fmtNum(latestOf(ind).value, ind.decimals) + ' ' + escHtml(ind.unit) + ' · ' + tag + '（共 ' + rk.of + ' 年）</span></li>';
    }).join('');

    var body =
      '<section class="page-head"><h1>今昔对比</h1>' +
      '<p>任选两个年份，逐项比较全部指标的数值变化。变化率由本站按表中数值计算；某指标在所选年份无官方数据时明确标注，不作推算。</p></section>' +
      '<div class="compare-tools"><label>年份 A <select id="yearA">' + options(yearA) + '</select></label>' +
      '<span class="vs">对比</span><label>年份 B <select id="yearB">' + options(yearB) + '</select></label></div>' +
      '<section class="panel table-panel"><table class="data-table compare-table"><thead><tr><th>指标</th><th>' + yearA + ' 年</th><th>' + yearB + ' 年</th><th>变化</th><th>变化率</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="src-note">数据来源：国家统计局历年《国民经济和社会发展统计公报》；进出口为海关总署统计。比率类指标（单位为 %）的变化以百分点计，不再换算变化率。</p></section>' +
      '<section class="panel"><h3>2025 年在各自历史序列中的位置</h3><ul class="rank-list">' + ranks + '</ul></section>';

    return page('/compare', body);
  }

  // ---------- sources / about ----------
  function about() {
    var src = CN_DATA.sources.map(function (s) {
      return '<li><b>' + escHtml(s.name) + '</b><span class="src-by">' + escHtml(s.by) + '</span><p>' + escHtml(s.use) + '</p></li>';
    }).join('');
    var body =
      '<section class="page-head"><h1>数据来源与口径</h1>' +
      '<p>本站所有数字均摘自下列官方发布，并逐项在指标页标注来源。整理时间为 2026 年 11 月；页面为离线静态文件，不联网更新。</p></section>' +
      '<section class="panel"><h3>引用来源</h3><ul class="src-list">' + src + '</ul></section>' +
      '<section class="panel"><h3>口径说明</h3>' +
      '<ul class="note-list">' +
      '<li><b>初步核算与最终核实：</b>年度 GDP 先发布初步核算数，次年发布最终核实数；逢经济普查年份还会按普查结果修订。本站增速序列采用修订后的口径（如 2021 年 8.4%）。</li>' +
      '<li><b>2023 年 GDP 修订：</b>第五次全国经济普查后，2023 年 GDP 由初步核算 1,260,582 亿元修订为 1,294,272 亿元；2024 年公报数 1,349,084 亿元即按修订后基数核算。</li>' +
      '<li><b>不拼接不同口径：</b>个别指标（如社会消费品零售总额）往年基数经普查修订后与旧公报数不可直接相比，本站只列示最新公报数并注明原因，不自行拼接序列。</li>' +
      '<li><b>计算值标注：</b>贸易顺差等由本站计算的数字，均在文中注明计算方法；变化率、排名为本站按所列数值计算。</li>' +
      '<li><b>免责：</b>本站为数据摘编与可视化作品，非官方发布渠道；正式引用请查对国家统计局原文。</li>' +
      '</ul></section>';
    return page('/about', body);
  }

  return { home: home, library: library, detail: detail, compare: compare, about: about };
})();
