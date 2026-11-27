// data.js — 数读中国 · China in Figures
// Every figure below was transcribed from official publications of the
// National Bureau of Statistics of China (NBS) — the annual Statistical
// Communiqué (国民经济和社会发展统计公报) — and, for trade, the General
// Administration of Customs figures as published in the same communiqués.
// Each indicator carries its own source line; the snapshot block is the
// 2025 communiqué (published 28 Feb 2026). No figure is estimated or
// interpolated: where a series has gaps in the official record, the
// series simply starts later.

var CN_DATA = (function () {
  var COMMUNIQUE = '国家统计局《国民经济和社会发展统计公报》';
  var SERIES_SOURCE = '来源：国家统计局历年《国民经济和社会发展统计公报》';

  var indicators = [
    {
      id: 'gdp-growth',
      name: '国内生产总值增长率',
      short: 'GDP 增速',
      en: 'GDP growth, year on year',
      unit: '%',
      decimals: 1,
      category: 'economy',
      years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [6.0, 2.2, 8.4, 3.0, 5.2, 5.0, 5.0],
      source: SERIES_SOURCE,
      note: '按不变价格计算。2019、2020 年为最终核实数（较初步核算各下调 0.1 个百分点），2021 年为最终核实数 8.4%；2023 年增速经第五次全国经济普查修订后仍为 5.2%。',
      insight: '2021 年增速 8.4% 为近十年最高；2024、2025 年连续保持 5.0%。'
    },
    {
      id: 'cpi',
      name: '居民消费价格涨幅',
      short: 'CPI 涨幅',
      en: 'Consumer price inflation',
      unit: '%',
      decimals: 1,
      category: 'economy',
      years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2, 0.0],
      source: SERIES_SOURCE,
      note: '全年居民消费价格比上年涨跌幅。2025 年全年 CPI 与上年持平，扣除食品和能源的核心 CPI 上涨 0.7%。',
      insight: '2019 年涨幅 2.9% 为近十年最高；2023 年以来涨幅回落到 0.2% 及以下。'
    },
    {
      id: 'retail-sales',
      name: '社会消费品零售总额',
      short: '社零总额',
      en: 'Total retail sales of consumer goods',
      unit: '亿元',
      decimals: 0,
      category: 'economy',
      snapshotOnly: true,
      years: [2025],
      values: [501202],
      source: '来源：国家统计局《2025年国民经济和社会发展统计公报》',
      note: '2025 年社会消费品零售总额 501,202 亿元，比上年增长 3.7%。因经济普查修订了往年基数，本站不拼接不同口径的历史序列，仅列示最新公报数。',
      insight: '2025 年首次突破 50 万亿元。'
    },
    {
      id: 'population',
      name: '年末总人口',
      short: '总人口',
      en: 'Total population, year end',
      unit: '万人',
      decimals: 0,
      category: 'population',
      years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [138271, 139008, 139538, 140005, 141178, 141260, 141175, 140967, 140828, 140489],
      source: SERIES_SOURCE,
      note: '年末全国人口，包括 31 个省、自治区、直辖市和现役军人人口，不包括居住在境内的港澳台居民和外籍人员。2020 年数据与第七次全国人口普查结果衔接。',
      insight: '总人口 2021 年达 141,260 万人峰值后转降，2025 年末为 140,489 万人，全年减少 339 万人。'
    },
    {
      id: 'births',
      name: '全年出生人口',
      short: '出生人口',
      en: 'Births during the year',
      unit: '万人',
      decimals: 0,
      category: 'population',
      years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [1786, 1723, 1523, 1465, 1200, 1062, 956, 902, 954, 792],
      source: SERIES_SOURCE,
      note: '2025 年出生人口 792 万人，出生率 5.63‰；死亡人口 1,131 万人，死亡率 8.04‰；自然增长率 −2.41‰。',
      insight: '出生人口 2016 年为 1,786 万人，2025 年降至 792 万人；2024 年曾小幅回升至 954 万人。'
    },
    {
      id: 'urban-rate',
      name: '常住人口城镇化率',
      short: '城镇化率',
      en: 'Urbanisation rate of permanent residents',
      unit: '%',
      decimals: 2,
      category: 'population',
      years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [57.35, 58.52, 59.58, 60.60, 63.89, 64.72, 65.22, 66.16, 67.00, 67.89],
      source: SERIES_SOURCE,
      note: '城镇常住人口占全国人口比重。2020 年升幅较大，与第七次全国人口普查后口径衔接有关。2025 年末城镇常住人口 95,380 万人。',
      insight: '十年间城镇化率由 57.35% 升至 67.89%，提高 10.54 个百分点。'
    },
    {
      id: 'income',
      name: '全国居民人均可支配收入',
      short: '人均可支配收入',
      en: 'Per capita disposable income of residents',
      unit: '元',
      decimals: 0,
      category: 'livelihood',
      years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314, 43377],
      source: SERIES_SOURCE,
      note: '名义值。2025 年全国居民人均可支配收入 43,377 元，名义与实际均增长 5.0%；城镇居民 56,502 元，农村居民 24,456 元，中位数 36,231 元。',
      insight: '十年间名义收入由 23,821 元增至 43,377 元，累计增长约 82%。'
    },
    {
      id: 'unemployment',
      name: '全国城镇调查失业率（年平均）',
      short: '调查失业率',
      en: 'Surveyed urban unemployment rate, annual average',
      unit: '%',
      decimals: 1,
      category: 'livelihood',
      years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [5.2, 5.6, 5.1, 5.6, 5.2, 5.1, 5.2],
      source: SERIES_SOURCE,
      note: '全年全国城镇调查失业率平均值。2025 年平均值 5.2%，年末值为 5.1%；全年城镇新增就业 1,267 万人。',
      insight: '七年间平均失业率在 5.1%–5.6% 区间内波动，2020、2022 年相对较高。'
    },
    {
      id: 'trade-total',
      name: '货物进出口总额',
      short: '进出口总额',
      en: 'Total imports and exports of goods',
      unit: '亿元',
      decimals: 0,
      category: 'trade',
      years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [315446, 321557, 391009, 420678, 417568, 438468, 454687],
      source: '来源：海关总署统计，国家统计局历年《国民经济和社会发展统计公报》转引',
      note: '以人民币计价。2025 年进出口总额 454,687 亿元，增长 3.8%；对共建“一带一路”国家进出口占 51.9%。',
      insight: '2021 年进出口跃升至 39.10 万亿元，2025 年达 45.47 万亿元，创历史新高。'
    },
    {
      id: 'exports',
      name: '货物出口额',
      short: '出口额',
      en: 'Exports of goods',
      unit: '亿元',
      decimals: 0,
      category: 'trade',
      years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [172342, 179326, 217348, 236654, 237726, 254545, 269892],
      source: '来源：海关总署统计，国家统计局历年《国民经济和社会发展统计公报》转引',
      note: '2025 年出口 269,892 亿元，增长 6.1%；其中高技术产品出口增长 13.2%，民营企业进出口占总额 57.3%。',
      insight: '出口额连续增长，2025 年首次超过 26 万亿元。'
    },
    {
      id: 'imports',
      name: '货物进口额',
      short: '进口额',
      en: 'Imports of goods',
      unit: '亿元',
      decimals: 0,
      category: 'trade',
      years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [143104, 142231, 173661, 184024, 179842, 183923, 184795],
      source: '来源：海关总署统计，国家统计局历年《国民经济和社会发展统计公报》转引',
      note: '2025 年进口 184,795 亿元，增长 0.5%。贸易顺差 85,097 亿元为本站按出口额减进口额计算。',
      insight: '进口额 2022 年达 184,024 亿元，2025 年以 184,795 亿元小幅刷新高点。'
    },
    {
      id: 'grain',
      name: '粮食总产量',
      short: '粮食产量',
      en: 'Total grain output',
      unit: '万吨',
      decimals: 0,
      category: 'agriculture',
      years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
      values: [65779, 66384, 66949, 68285, 68653, 69541, 70650, 71488],
      source: SERIES_SOURCE,
      note: '2025 年粮食产量 71,488 万吨，增产 1.2%；其中谷物 66,021 万吨，稻谷 20,904 万吨，小麦 14,007 万吨，玉米 30,124 万吨，大豆 2,091 万吨。',
      insight: '粮食产量连续增产，2024 年站上 7 亿吨台阶，2025 年达 71,488 万吨。'
    }
  ];

  var categories = [
    { id: 'economy', name: '经济运行', en: 'Economy' },
    { id: 'population', name: '人口', en: 'Population' },
    { id: 'livelihood', name: '就业与民生', en: 'Jobs & livelihood' },
    { id: 'trade', name: '对外贸易', en: 'Foreign trade' },
    { id: 'agriculture', name: '农业', en: 'Agriculture' }
  ];

  // Headline snapshot: the 2025 communiqué (NBS, 28 Feb 2026).
  var snapshot2025 = {
    year: 2025,
    source: '国家统计局《中华人民共和国2025年国民经济和社会发展统计公报》（2026年2月28日发布）',
    cards: [
      { label: '国内生产总值', value: '1,401,879', unit: '亿元', delta: '比上年增长 5.0%', href: '#/indicator/gdp-growth' },
      { label: '人均国内生产总值', value: '99,665', unit: '元', delta: '比上年增长 5.1%', href: '#/indicator/gdp-growth' },
      { label: '年末总人口', value: '140,489', unit: '万人', delta: '比上年末减少 339 万人', href: '#/indicator/population' },
      { label: '居民消费价格', value: '持平', unit: '', delta: '核心 CPI 上涨 0.7%', href: '#/indicator/cpi' },
      { label: '城镇调查失业率（年平均）', value: '5.2', unit: '%', delta: '年末值 5.1%', href: '#/indicator/unemployment' },
      { label: '货物进出口总额', value: '454,687', unit: '亿元', delta: '比上年增长 3.8%', href: '#/indicator/trade-total' }
    ],
    gdpStructure: [
      { name: '第一产业', value: 93347, share: 6.7, growth: 3.9 },
      { name: '第二产业', value: 499653, share: 35.6, growth: 4.5 },
      { name: '第三产业', value: 808879, share: 57.7, growth: 5.4 }
    ],
    facts: [
      { k: '国民总收入', v: '1,393,700 亿元，增长 5.1%' },
      { k: '城镇化率', v: '67.89%，城镇常住人口 95,380 万人' },
      { k: '人口结构', v: '60 岁及以上 32,338 万人（23.0%），65 岁及以上 22,365 万人（15.9%）' },
      { k: '出生 / 死亡', v: '出生 792 万人（5.63‰），死亡 1,131 万人（8.04‰），自然增长率 −2.41‰' },
      { k: '就业', v: '就业人员 72,504 万人，城镇新增就业 1,267 万人，农民工总量 30,115 万人' },
      { k: '居民收入', v: '人均可支配收入 43,377 元（城镇 56,502 元，农村 24,456 元），中位数 36,231 元' },
      { k: '居民消费', v: '人均消费支出 29,476 元，恩格尔系数 29.3%' },
      { k: '贸易顺差', v: '85,097 亿元（本站按出口 269,892 亿元减进口 184,795 亿元计算）' },
      { k: '粮食', v: '总产量 71,488 万吨，增产 1.2%；猪牛羊禽肉产量 10,072 万吨，首次超过 1 亿吨' },
      { k: '消费市场', v: '社会消费品零售总额 501,202 亿元，增长 3.7%' },
      { k: '服务业亮点', v: '信息传输、软件和信息技术服务业增加值增长 11.1%，租赁和商务服务业增长 10.3%' },
      { k: '交通', v: '货物运输总量 597 亿吨，港口货物吞吐量 183 亿吨' }
    ]
  };

  var sources = [
    {
      name: '《中华人民共和国2025年国民经济和社会发展统计公报》',
      by: '国家统计局，2026年2月28日',
      use: '本站 2025 年全部数据、三次产业结构与年度要点。'
    },
    {
      name: '《中华人民共和国2024年国民经济和社会发展统计公报》',
      by: '国家统计局，2025年2月28日',
      use: '2024 年各指标数值：GDP 1,349,084 亿元、年末人口 140,828 万人、CPI 上涨 0.2% 等。'
    },
    {
      name: '历年《国民经济和社会发展统计公报》（2016–2023）',
      by: '国家统计局',
      use: '各指标历史序列的对应年份数值。'
    },
    {
      name: '《2023年国内生产总值修订公告》与第五次全国经济普查结果',
      by: '国家统计局，2024年12月',
      use: '2023 年 GDP 修订为 1,294,272 亿元（增加 33,690 亿元）；本站据此说明增速口径。'
    },
    {
      name: '《2021年国内生产总值最终核实公告》',
      by: '国家统计局，2022年12月27日',
      use: '2021 年 GDP 最终核实为 1,149,237 亿元，增速 8.4%。'
    },
    {
      name: '海关总署进出口统计（经统计公报转引）',
      by: '海关总署',
      use: '货物进出口总额、出口额、进口额序列。'
    }
  ];

  return { indicators: indicators, categories: categories, snapshot: snapshot2025, sources: sources };
})();
