#!/usr/bin/env python3
"""Hourly Live Wire updater: free RSS headlines -> static page + JSON.
Headlines, source names, timestamps and links only. No article text is copied.
Runs on GitHub Actions; uses only the Python standard library."""
import html, json, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

IST = timezone(timedelta(hours=5, minutes=30))
FEEDS = [
    ("World", "BBC News", "https://feeds.bbci.co.uk/news/world/rss.xml"),
    ("India & Business", "BBC News", "https://feeds.bbci.co.uk/news/business/rss.xml"),
    ("Technology & AI", "BBC News", "https://feeds.bbci.co.uk/news/technology/rss.xml"),
    ("Cricket", "BBC Sport", "https://feeds.bbci.co.uk/sport/cricket/rss.xml"),
    ("Football", "BBC Sport", "https://feeds.bbci.co.uk/sport/football/rss.xml"),
    ("Entertainment", "BBC News", "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml"),
]
PER_FEED = 6

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "sumedhlokhande.in LiveWire/1.0"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return ET.fromstring(r.read())

def parse_date(text):
    try:
        dt = parsedate_to_datetime(text)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(IST)
    except Exception:
        return None

def main():
    sections, total = [], 0
    for topic, source, url in FEEDS:
        items = []
        try:
            root = fetch(url)
            for item in root.iter("item"):
                title = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                if not title or not link.startswith("http"):
                    continue
                dt = parse_date(item.findtext("pubDate") or "")
                items.append({"title": title, "link": link, "source": source,
                              "published_ist": dt.strftime("%d %b %Y, %I:%M %p IST") if dt else ""})
                if len(items) >= PER_FEED:
                    break
        except Exception as e:
            print(f"WARN {topic}: {e}")
        if items:
            sections.append({"topic": topic, "items": items})
            total += len(items)
    if total == 0:
        raise SystemExit("No headlines fetched; keeping previous page.")
    now = datetime.now(IST)
    stamp = now.strftime("%d %b %Y, %I:%M %p IST")
    root_dir = Path(__file__).resolve().parent.parent
    data = {"updated_ist": stamp, "sections": sections}
    (root_dir / "assets/data").mkdir(parents=True, exist_ok=True)
    (root_dir / "assets/data/live-wire.json").write_text(json.dumps(data, indent=1), encoding="utf-8")

    cards = []
    for s in sections:
        lis = "".join(
            f'<li><a href="{html.escape(i["link"])}" target="_blank" rel="noopener">{html.escape(i["title"])}</a>'
            f'<span>{html.escape(i["source"])} · {html.escape(i["published_ist"])}</span></li>'
            for i in s["items"])
        cards.append(f'<section class="card"><h2>{html.escape(s["topic"])}</h2><ul>{lis}</ul></section>')
    page = f"""<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<title>Live Wire: Hourly News Headlines | Sumedh Lokhande Insights</title>
<meta name="description" content="Hourly auto-updated world, business, technology, cricket, football and entertainment headlines with source links.">
<link rel="canonical" href="https://sumedhlokhande.in/insights/live-wire/">
<meta property="og:type" content="website">
<meta property="og:title" content="Live Wire: Hourly News Headlines | Sumedh Lokhande Insights">
<meta property="og:description" content="Hourly auto-updated world, business, technology, cricket, football and entertainment headlines with source links.">
<meta property="og:url" content="https://sumedhlokhande.in/insights/live-wire/">
<meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="https://sumedhlokhande.in/assets/img/sumedh-og.jpg"><meta name="twitter:image" content="https://sumedhlokhande.in/assets/img/sumedh-og.jpg"><meta name="google-site-verification" content="zv1_FUy6rTaJsyBn-XqstAYFnoBIyPIShOaRWiTeeMc"><script async src="https://www.googletagmanager.com/gtag/js?id=G-PQ7GT63FR8"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-PQ7GT63FR8');</script>
<style>body{{font-family:system-ui,sans-serif;margin:0;background:#0b1020;color:#eef2ff}}main{{max-width:980px;margin:auto;padding:28px 18px 60px}}h1{{font-size:2rem;margin:.2em 0}}.sub{{color:#aebadd}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:22px}}.card{{background:#151c36;border:1px solid #26325e;border-radius:16px;padding:18px}}.card h2{{margin-top:0;color:#7dd3fc}}ul{{list-style:none;padding:0;margin:0}}li{{padding:10px 0;border-top:1px solid #26325e}}li:first-child{{border-top:0}}a{{color:#fff;text-decoration:none;font-weight:600}}a:hover{{color:#7dd3fc}}li span{{display:block;color:#93a4cf;font-size:.82rem;margin-top:3px}}.back{{color:#7dd3fc}}.top-tabs{{display:flex;gap:8px;overflow-x:auto;padding:14px 18px 4px;max-width:980px;margin:auto}}.top-tabs a{{flex:0 0 auto;padding:8px 14px;border-radius:999px;border:1px solid #24466f;background:rgba(13,32,63,.85);font-weight:800;font-size:.92rem;white-space:nowrap}}.top-tabs a.tab-youtube{{background:#ff0000;border-color:#ff0000}}.top-tabs a[aria-current]{{border-color:#34ff8c;color:#34ff8c}}</style></head>
<body><nav class="top-tabs" aria-label="Main tabs"><a href="../../index.html">🏠 Portfolio</a><a href="../../work/index.html">💼 Work</a><a href="../../blog/index.html">📝 Blog</a><a href="../index.html">📰 Daily Signal</a><a href="../../index.html#freelance">🚀 Hire Me</a><a href="../../Sumedh_Lokhande_Resume_Updated.pdf" download>⬇️ Resume</a></nav><main><a class="back" href="../index.html">← Daily Signal</a>
<h1>Live Wire ⚡ Hourly News</h1>
<p class="sub">Auto-updated every hour from free public news feeds. Headlines link to the original source. Last updated: <strong>{stamp}</strong></p>
<div class="grid">{''.join(cards)}</div>
<p class="sub" style="margin-top:26px">Headlines and links belong to their respective publishers. This page adds no copied article text and no investment tips. Original explainers: <a class="back" href="../market-pulse/index.html">Market Pulse</a> · <a class="back" href="../sports/index.html">Sports Live</a> · <a class="back" href="../entertainment/index.html">Entertainment</a></p>
</main><script src="../../assets/js/main.js?v=20261225b" defer></script></body></html>
"""
    out = root_dir / "insights/live-wire"
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    print(f"Updated {total} headlines across {len(sections)} topics at {stamp}")

if __name__ == "__main__":
    main()
