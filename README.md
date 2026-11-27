# makefun-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/thelxy535/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/thelxy535/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

数读中国 · China in Figures — a national statistics site for China built entirely from official figures. Every number comes from the National Bureau of Statistics of China's annual Statistical Communiqué (国民经济和社会发展统计公报) or the customs statistics it carries, and each indicator page names its source and methodology. It shows the latest year (2025) at a glance — GDP of ¥1,401,879 hundred-million yuan (+5.0%), population of 1,404.89 million, CPI flat on the year, surveyed urban unemployment averaging 5.2%, goods trade of ¥454,687 hundred-million yuan — plus a library of 12 core indicators with verified historical series back to 2016 (population, births, urbanisation, disposable income, CPI, GDP growth, unemployment, trade, grain output), drawn as charts with full year-by-year tables. A compare tool lines any two years up side by side across all indicators, and a sources page explains the official revisions behind the figures (final verification, the Fifth National Economic Census revision of 2023 GDP). The site is plain static files: no build step, no network requests, works offline on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. To produce the hand-in output (app/, screenshots/ and dossier.json) run `MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

Entered on [make.fun](https://make.fun/?ref=thelxy535&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards
