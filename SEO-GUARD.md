# SEO Guard — website change kartana SEO tutnar nahi

**Matlab simple madhe:** he ek automatic chaukidar ahe. Website var kahihi
change kela (design, photo, text) ani tyamule Google sathi mahatvache
title/description/link chukun delete kinva change zale, tar he lagech
sangte "STOP, SEO tutla ahe". Har bar manually check karaychi garaj nahi.

## Kay check hote
- Saglya main pages che title, meta description, canonical link, OG tags
- Pratyek page var fakt 1 H1
- Description 165 characters peksha lamb nahi
- sitemap.xml madhe main pages ahet, MPSC app tyat nahi
- robots.txt madhe MPSC app block ahe

## Kase vaprayche
- Change kelyavar: `python3 scripts/seo_guard.py`
  - `PASS` ala = SEO safe ahe, publish kara.
  - `FAILED` ala = kay tutla te exact sangte, aadhi fix kara.
- GitHub var push kela ki he automatic pan chalte
  (`.github/workflows/seo-guard.yml`). Lal cross ala tar SEO tutla ahe.
- Title/description **janun-bujun** badalla asel tarach baseline update kara:
  `python3 scripts/seo_guard.py --update`

## Files
- `scripts/seo_guard.py` — chaukidar script (free, zero token)
- `scripts/seo-baseline.json` — barobar SEO chi saved copy
- `.github/workflows/seo-guard.yml` — push var automatic check
