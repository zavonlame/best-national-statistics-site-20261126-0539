# NusaStat — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zavonlame/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zavonlame/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for the make.fun competition **[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)** ($50, 10 places).

NusaStat is an original national statistics portal for Indonesia — a working static site with real, verified BPS figures for 2024. No network requests, no build step, works on desktop and on a phone.

## What the site covers

- **Beranda** — six headline indicators (population, GDP, GDP per capita, inflation, unemployment, poverty), GDP and HDI trend charts, the BPS releases behind every number.
- **Penduduk** — population 2015–2024 (line/bar toggle), Java vs rest-of-Indonesia donut, the 10 largest provinces in a sortable, searchable table with CSV download.
- **Ekonomi** — GDP 2015–2024 (year-range toggle), growth bars with the 2020 contraction marked, exports vs imports and a trade-balance table.
- **Ketenagakerjaan** — unemployment 4.91% (Aug 2024), labour force 152.11 million, TPAK 70.63%, with a plain-language guide to reading TPT.
- **Harga** — December inflation 2020–2024 and a working purchasing-power calculator built from the inflation series.
- **Sosial** — tabs for poverty (8.57%), human development (IPM 75.02 with all four components), and inequality (Gini 0.379).
- **Daerah** — compare any two of the 10 largest provinces, plus density charts for Java.
- **Sumber** — every figure traced to its BPS publication, the formulas for derived numbers, and what the site deliberately does not claim.

Every figure carries its source and year. All charts are hand-drawn on canvas from one data file (`app/data.js`); every control on every page works.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `buildDossier` from `vendor/makefun-frontend.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
