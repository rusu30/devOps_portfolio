#!/usr/bin/env python3
"""Hourly Live Wire + Sports updater: free RSS headlines -> static pages.

Headlines, source names, timestamps and links only. No article text copied.
Runs on GitHub Actions (zero token cost); Python standard library only.

Fix history (29 Dec 2026): the old version used BBC feeds only. When every
BBC fetch failed from the Actions runner, the script exited with
"No headlines fetched" and the page stayed stale for days. Now every topic
has a Google News RSS fallback, fetches retry once, and the Sports page is
rebuilt from the same cricket/football headlines so it can never show an
old score as "today" again.
"""
import html, json, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

IST = timezone(timedelta(hours=5, minutes=30))
PER_FEED = 6
CACHE_V = "20261229b"


def gnews(query):
    q = urllib.parse.quote(query)
    return (f"https://news.google.com/rss/search?q={q}"
            "&hl=en-IN&gl=IN&ceid=IN:en")


# topic, [(source label, feed url), ...] — first that returns items wins
FEEDS = [
    ("World", [("BBC News", "https://feeds.bbci.co.uk/news/world/rss.xml"),
               ("Google News", gnews("world news"))]),
    ("India & Business", [("BBC News", "https://feeds.bbci.co.uk/news/business/rss.xml"),
                          ("Google News", gnews("India business Sensex Nifty"))]),
    ("Technology & AI", [("BBC News", "https://feeds.bbci.co.uk/news/technology/rss.xml"),
                         ("Google News", gnews("technology artificial intelligence India"))]),
    ("Cricket", [("BBC Sport", "https://feeds.bbci.co.uk/sport/cricket/rss.xml"),
                 ("Google News", gnews("cricket India match result"))]),
    ("Football", [("BBC Sport", "https://feeds.bbci.co.uk/sport/football/rss.xml"),
                  ("Google News", gnews("football Premier League result"))]),
    ("Entertainment", [("BBC News", "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml"),
                       ("Google News", gnews("entertainment Bollywood film"))]),
]

HEADERS = {
    "User-Agent": ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                   "(KHTML, like Gecko) Chrome/126.0 Safari/537.36 "
                   "sumedhlokhande.in LiveWire/2.0"),
    "Accept": "application/rss+xml, application/xml, text/xml, */*",
    "Accept-Language": "en-IN,en;q=0.9",
}


def fetch(url):
    last = None
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20) as r:
                return ET.fromstring(r.read())
        except Exception as e:  # retry once, then caller tries fallback feed
            last = e
            time.sleep(2)
    raise last


def parse_date(text):
    try:
        dt = parsedate_to_datetime(text)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(IST)
    except Exception:
        return None


def topic_items(topic, sources):
    for source, url in sources:
        items = []
        try:
            root = fetch(url)
            for item in root.iter("item"):
                title = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                if not title or not link.startswith("http"):
                    continue
                src = source
                if source == "Google News" and " - " in title:
                    title, src = title.rsplit(" - ", 1)
                    title, src = title.strip(), src.strip() or source
                dt = parse_date(item.findtext("pubDate") or "")
                items.append({
                    "title": title, "link": link, "source": src,
                    "published_ist": dt.strftime("%d %b %Y, %I:%M %p IST") if dt else "",
                })
                if len(items) >= PER_FEED:
                    break
        except Exception as e:
            print(f"WARN {topic} via {source}: {e}")
        if items:
            print(f"OK {topic}: {len(items)} headlines via {source}")
            return items
    print(f"WARN {topic}: every feed failed, section skipped")
    return []


NAV = (
    '<nav class="top-tabs" aria-label="Main tabs">'
    '<a href="../../index.html">🏠 Portfolio</a>'
    '<a href="../../work/index.html">💼 Work</a>'
    '<a href="../../blog/index.html">📝 Blog</a>'
    '<a href="../index.html">📰 Daily Signal</a>'
    '<a href="../../business-samples/index.html">🌐 Launch Your Website</a>'
    '<a href="../../index.html#freelance" class="hire-me-link">🚀 Hire Me</a>'
    '<a href="../../Sumedh_Lokhande_Resume_Updated.pdf" download>⬇️ Resume</a></nav>'
)

STYLE = (
    "body{font-family:system-ui,sans-serif;margin:0;background:#0b1020;color:#eef2ff}"
    "main{max-width:980px;margin:auto;padding:28px 18px 60px}"
    "h1{font-size:2rem;margin:.2em 0}.sub{color:#aebadd}"
    ".grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:22px}"
    ".card{background:#151c36;border:1px solid #26325e;border-radius:16px;padding:18px}"
    ".card h2{margin-top:0;color:#7dd3fc}"
    "ul{list-style:none;padding:0;margin:0}"
    "li{padding:10px 0;border-top:1px solid #26325e}li:first-child{border-top:0}"
    "a{color:#fff;text-decoration:none;font-weight:600}a:hover{color:#7dd3fc}"
    "li span{display:block;color:#93a4cf;font-size:.82rem;margin-top:3px}"
    ".back{color:#7dd3fc}"
    ".top-tabs{display:flex;gap:8px;overflow-x:auto;padding:14px 18px 4px;max-width:980px;margin:auto}"
    ".top-tabs a{flex:0 0 auto;padding:8px 14px;border-radius:999px;border:1px solid #24466f;"
    "background:rgba(13,32,63,.85);font-weight:800;font-size:.92rem;white-space:nowrap}"
    ".top-tabs a.hire-me-link{color:#03170d;background:linear-gradient(135deg,#34ff8c,#20d9ff);"
    "border-color:transparent;box-shadow:0 4px 18px rgba(52,255,140,.45)}"
)


def head(title, desc, canonical):
    return (
        '<!DOCTYPE html>\n<html lang="en-IN"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<link rel="icon" href="/assets/img/logo-icon.svg" type="image/svg+xml">'
        f"<title>{html.escape(title)}</title>"
        f'<meta name="description" content="{html.escape(desc)}">'
        f'<link rel="canonical" href="{canonical}">'
        '<meta property="og:type" content="website">'
        f'<meta property="og:title" content="{html.escape(title)}">'
        f'<meta property="og:description" content="{html.escape(desc)}">'
        f'<meta property="og:url" content="{canonical}">'
        '<meta name="twitter:card" content="summary_large_image">'
        '<meta property="og:image" content="https://sumedhlokhande.in/assets/img/sumedh-og.jpg">'
        '<meta name="twitter:image" content="https://sumedhlokhande.in/assets/img/sumedh-og.jpg">'
        '<meta name="google-site-verification" content="zv1_FUy6rTaJsyBn-XqstAYFnoBIyPIShOaRWiTeeMc">'
        '<script async src="https://www.googletagmanager.com/gtag/js?id=G-PQ7GT63FR8"></script>'
        "<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}"
        "gtag('js',new Date());gtag('config','G-PQ7GT63FR8');</script>"
        f"<style>{STYLE}</style></head>\n<body>{NAV}"
    )


def cards_html(sections):
    cards = []
    for s in sections:
        lis = "".join(
            f'<li><a href="{html.escape(i["link"])}" target="_blank" rel="noopener">'
            f'{html.escape(i["title"])}</a>'
            f'<span>{html.escape(i["source"])} · {html.escape(i["published_ist"])}</span></li>'
            for i in s["items"])
        cards.append(f'<section class="card"><h2>{html.escape(s["topic"])}</h2><ul>{lis}</ul></section>')
    return "".join(cards)


def live_wire_page(sections, stamp):
    return (
        head("Live Wire: Hourly News Headlines | Sumedh Lokhande Insights",
             "Hourly auto-updated world, business, technology, cricket, football and "
             "entertainment headlines with source links.",
             "https://sumedhlokhande.in/insights/live-wire/")
        + '<main><a class="back" href="../index.html">← Daily Signal</a>'
        + "<h1>Live Wire ⚡ Hourly News</h1>"
        + '<p class="sub">Auto-updated every hour from free public news feeds. '
        + f'Headlines link to the original source. Last updated: <strong>{stamp}</strong></p>'
        + f'<div class="grid">{cards_html(sections)}</div>'
        + '<p class="sub" style="margin-top:26px">Headlines and links belong to their '
        + "respective publishers. This page adds no copied article text and no investment "
        + 'tips. Original explainers: <a class="back" href="../market-pulse/index.html">'
        + 'Market Pulse</a> · <a class="back" href="../sports/index.html">Sports Live</a> · '
        + '<a class="back" href="../entertainment/index.html">Entertainment</a></p>'
        + f'</main><script src="../../assets/js/main.js?v={CACHE_V}" defer></script></body></html>\n'
    )


def sports_page(sections, stamp):
    sport = [s for s in sections if s["topic"] in ("Cricket", "Football")]
    return (
        head("Sports Live: Latest Cricket & Football Headlines | Sumedh Lokhande",
             "Latest cricket and football headlines, auto-updated every hour with "
             "source links and IST timestamps. No stale scores shown as today.",
             "https://sumedhlokhande.in/insights/sports/")
        + '<main><a class="back" href="../index.html">← Daily Signal</a>'
        + "<h1>Sports Live 🏏⚽</h1>"
        + '<p class="sub">Latest cricket and football headlines, auto-updated every hour. '
        + "Every headline links to the original source — open it for the full live score. "
        + f'Last updated: <strong>{stamp}</strong></p>'
        + f'<div class="grid">{cards_html(sport)}</div>'
        + '<p class="sub" style="margin-top:26px">Headlines and links belong to their '
        + 'respective publishers. More: <a class="back" href="../live-wire/index.html">'
        + 'Live Wire hourly news</a> · <a class="back" href="../index.html">Daily Signal</a></p>'
        + f'</main><script src="../../assets/js/main.js?v={CACHE_V}" defer></script></body></html>\n'
    )


def main():
    sections, total = [], 0
    for topic, sources in FEEDS:
        items = topic_items(topic, sources)
        if items:
            sections.append({"topic": topic, "items": items})
            total += len(items)
    if total == 0:
        raise SystemExit("No headlines fetched from any feed; keeping previous pages.")
    stamp = datetime.now(IST).strftime("%d %b %Y, %I:%M %p IST")
    root = Path(__file__).resolve().parent.parent
    (root / "assets/data").mkdir(parents=True, exist_ok=True)
    (root / "assets/data/live-wire.json").write_text(
        json.dumps({"updated_ist": stamp, "sections": sections}, indent=1),
        encoding="utf-8")
    for rel, page in (("insights/live-wire/index.html", live_wire_page(sections, stamp)),
                      ("insights/sports/index.html", sports_page(sections, stamp))):
        out = root / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page, encoding="utf-8")
    print(f"Updated {total} headlines across {len(sections)} topics at {stamp}")


if __name__ == "__main__":
    main()
