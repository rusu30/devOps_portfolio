# Deploy guide — sumedhlokhande.in on GitHub Pages

Repository: https://github.com/rusu30/devOps_portfolio  
Branch: `main`  
Domain: `sumedhlokhande.in` (bought from Hostinger)

This package was built locally and **not published**. Upload it only when Sumedh approves.

## What is in this package

- `index.html` — improved portfolio home
- `blog/index.html` — Production Down Hai blog listing
- `blog/crashloopbackoff-kubernetes/index.html` — full article
- `blog/oomkilled-kubernetes-exit-code-137/index.html` — full article
- `about/index.html`, `contact/index.html`
- `privacy-policy/index.html`, `terms/index.html`, `disclaimer/index.html`
- `assets/css/style.css`, `assets/js/main.js`, `favicon.svg`
- `sitemap.xml`, `robots.txt`, `CNAME`
- `ads.txt.example` — instructions only; do not rename until AdSense approval

## Before uploading

Keep these existing repo files:

- `CNAME` — this package also contains the same domain; keep one correct `CNAME` with only `sumedhlokhande.in`
- `Sumedh_Lokhande_Resume_Updated.pdf` — the new home page links to this exact filename
- `README.md` — optional; keep or update separately

Delete or ignore:

- `index.html.html` — duplicate-looking file; delete it from the repo to avoid confusion
- Old root `style.css` and `script.js` are replaced by `assets/css/style.css` and `assets/js/main.js`; remove old root copies after confirming the new site works, or leave them unused if you prefer a safer first upload

Do not upload passwords, tokens, OTPs, private keys or ID documents to GitHub.

## Upload steps using GitHub website

1. Open https://github.com/rusu30/devOps_portfolio
2. Confirm branch is `main`.
3. Click **Add file → Upload files**.
4. Upload the contents of this `devOps_portfolio` package folder, preserving folders (`assets`, `blog`, `about`, etc.). Do not upload the outer folder as an extra nested folder.
5. If GitHub asks about replacing `index.html`, confirm replace.
6. Commit with a message like: `Add portfolio blog and SEO pages`.
7. Wait a few minutes, then open https://sumedhlokhande.in and check Home, Blog, both articles, About, Contact, Privacy, Terms and Disclaimer.
8. Also check the resume button opens `Sumedh_Lokhande_Resume_Updated.pdf`.

## GitHub Pages settings check

In the repo: **Settings → Pages**

- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`
- Custom domain: `sumedhlokhande.in`
- Enforce HTTPS: enabled if available

If the custom domain is already working, do not remove it.

## Hostinger DNS note

The domain was bought from Hostinger and the live site already appears to be served by GitHub Pages. **Do not change DNS if the site already works.**

Only touch Hostinger DNS for:

- Search Console domain verification TXT record, or
- fixing the domain if GitHub Pages shows a DNS error.

For Search Console TXT: Google gives a value like `google-site-verification=...`. In Hostinger, add a TXT record for the root domain (`@`) with that exact value. Do not delete existing GitHub Pages A/CNAME records.

## Google Search Console setup

1. Go to Google Search Console and add a **Domain** property: `sumedhlokhande.in`.
2. Choose DNS verification and copy the TXT value.
3. Add the TXT record in Hostinger DNS.
4. Return to Search Console and click Verify. DNS can take time.
5. After verification, submit sitemap: `https://sumedhlokhande.in/sitemap.xml`
6. Use URL Inspection for the home page and both articles, then request indexing.

## Google Analytics 4 setup

1. Create a GA4 property for `sumedhlokhande.in`.
2. Create a Web data stream.
3. Copy the real Measurement ID (`G-...`) from Google.
4. Replace the GA4 placeholder comment in each HTML `<head>` with the exact gtag.js code Google provides. Better: ask Muse to insert it once you share only the Measurement ID (not password).
5. Check GA4 Realtime after publishing.

## Google AdSense steps

Do not apply with only two articles if you can avoid it. Practical target: publish **15–25 substantial original articles** first, keep About/Contact/Privacy/Terms/Disclaimer live, and get some real traffic from YouTube, LinkedIn, GitHub and Google search.

Then:

1. Create/use **one** AdSense account in Sumedh's legal name. Do not create multiple accounts.
2. Add site `sumedhlokhande.in`.
3. Add the exact AdSense verification code Google provides to the HTML head, replacing the placeholder comment.
4. After approval, create `ads.txt` in repo root using the exact publisher line from AdSense. Use `ads.txt.example` only as a format reminder.
5. Complete identity, address/PIN, tax and bank steps inside AdSense when Google asks. Never share OTPs, bank details or ID documents in chat or GitHub.
6. Place ads carefully: below intro, mid-article and end of article. Never ask anyone to click ads.

## Publishing new articles later

For each long YouTube video:

1. Create `blog/TOPIC-SLUG/index.html` using Basic → Bottleneck → Solution.
2. Add the article card to `blog/index.html` and home Latest articles.
3. Add the URL to `sitemap.xml`.
4. Link YouTube description/pinned comment to the article after external-link verification.
5. Share on LinkedIn and GitHub profile/README where relevant.
