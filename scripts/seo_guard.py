#!/usr/bin/env python3
"""SEO Guard for sumedhlokhande.in — zero-token, standard library only.

Purpose: future design/content changes must never silently break SEO.
It compares the key SEO fields of the important pages against a saved
baseline (scripts/seo-baseline.json) and FAILS (exit 1) if a title,
meta description, canonical, OG tag or H1 was removed/changed, if the
sitemap lost a key page, or if robots.txt stopped protecting /mpsc-app/.

Usage:
  python3 scripts/seo_guard.py            # check (run before/after any change)
  python3 scripts/seo_guard.py --update   # save a new baseline (ONLY after an
                                          # intentional, reviewed SEO change)

Runs locally and in GitHub Actions (.github/workflows/seo-guard.yml) on
every push that touches HTML/XML/TXT. No tokens, no cost.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASELINE = ROOT / "scripts" / "seo-baseline.json"

KEY_PAGES = [
    "index.html", "work/index.html", "blog/index.html", "insights/index.html",
    "business-samples/index.html", "contact/index.html", "about/index.html",
    "incident-room/index.html", "fintech/index.html",
    "insights/live-wire/index.html",
    "blog/kubernetes-cpu-throttling/index.html",
    "blog/devops-zero-to-hero-masterclass/index.html",
]
SITEMAP_MUST_HAVE = [
    "https://sumedhlokhande.in/", "https://sumedhlokhande.in/work/",
    "https://sumedhlokhande.in/blog/", "https://sumedhlokhande.in/insights/",
    "https://sumedhlokhande.in/business-samples/",
    "https://sumedhlokhande.in/contact/", "https://sumedhlokhande.in/about/",
    "https://sumedhlokhande.in/incident-room/",
    "https://sumedhlokhande.in/fintech/",
]

def field(pattern, text):
    m = re.search(pattern, text, re.S | re.I)
    return re.sub(r"\s+", " ", m.group(1)).strip() if m else None

def snapshot():
    pages = {}
    for rel in KEY_PAGES:
        p = ROOT / rel
        if not p.exists():
            pages[rel] = {"missing": True}
            continue
        s = p.read_text(encoding="utf-8", errors="ignore")
        pages[rel] = {
            "title": field(r"<title>(.*?)</title>", s),
            "description": field(r'name="description" content="(.*?)"', s),
            "canonical": field(r'rel="canonical" href="(.*?)"', s),
            "og_title": field(r'property="og:title" content="(.*?)"', s),
            "og_image": field(r'property="og:image" content="(.*?)"', s),
            "h1_count": len(re.findall(r"<h1[\s>]", s)),
            "twitter_card": field(r'name="twitter:card" content="(.*?)"', s),
        }
    return pages

def check():
    problems = []
    if not BASELINE.exists():
        print("No baseline yet. Run: python3 scripts/seo_guard.py --update")
        return 1
    base = json.loads(BASELINE.read_text())
    now = snapshot()
    for rel, old in base.items():
        new = now.get(rel, {"missing": True})
        if new.get("missing"):
            problems.append(f"{rel}: PAGE MISSING")
            continue
        for key in ("title", "description", "canonical", "og_title", "og_image", "twitter_card"):
            if not new.get(key):
                problems.append(f"{rel}: {key} REMOVED (was: {old.get(key)!r})")
            elif new[key] != old.get(key):
                problems.append(f"{rel}: {key} CHANGED\n  was: {old.get(key)!r}\n  now: {new[key]!r}")
        if new["h1_count"] != 1:
            problems.append(f"{rel}: H1 count is {new['h1_count']}, must be exactly 1")
        desc = new.get("description") or ""
        if len(desc) > 165:
            problems.append(f"{rel}: meta description {len(desc)} chars (>165, Google will cut it)")
    sm = ROOT / "sitemap.xml"
    if not sm.exists():
        problems.append("sitemap.xml MISSING")
    else:
        text = sm.read_text()
        for url in SITEMAP_MUST_HAVE:
            if url not in text:
                problems.append(f"sitemap.xml: key page missing: {url}")
        if "/mpsc-app/" in text:
            problems.append("sitemap.xml: /mpsc-app/ must NEVER be in sitemap (private app)")
    rb = ROOT / "robots.txt"
    if not rb.exists():
        problems.append("robots.txt MISSING")
    elif "Disallow: /mpsc-app/" not in rb.read_text():
        problems.append("robots.txt: 'Disallow: /mpsc-app/' removed — private app exposed!")
    if problems:
        print("SEO GUARD FAILED — do not publish until fixed or baseline updated intentionally:\n")
        for p in problems:
            print(" -", p)
        return 1
    print(f"SEO GUARD PASS: {len(base)} key pages match baseline, sitemap + robots OK.")
    return 0

if __name__ == "__main__":
    if "--update" in sys.argv:
        BASELINE.write_text(json.dumps(snapshot(), indent=1, ensure_ascii=False) + "\n")
        print(f"Baseline saved to {BASELINE} ({len(KEY_PAGES)} pages).")
    else:
        sys.exit(check())
