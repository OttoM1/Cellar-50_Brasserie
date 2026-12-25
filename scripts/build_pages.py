#!/usr/bin/env python3
"""Build the static GitHub Pages UI demo into docs/."""

from __future__ import annotations

import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
SCAFFOLD = ROOT / "scaffold"
DEMO = ROOT / "demo"

CATALOG = [
    {"name": "Château Margaux", "region": "Bordeaux", "year": 2015, "type": "Red", "tags": "Oaky,Leather"},
    {"name": "Château d'Issan", "region": "Margaux, Bordeaux", "year": 2022, "type": "Red", "tags": "Tobacco, Silk"},
    {"name": "Harlan Estate", "region": "Oakville, Napa Valley", "year": 2021, "type": "Red", "tags": "Blackberry, Earthy"},
    {"name": "Ciacci Piccolomini d'Aragona", "region": "Brunello di Montalcino", "year": 2020, "type": "Red", "tags": "Licorice, Cocoa"},
    {"name": "Beaulieu Vineyard Georges de Latour", "region": "Napa Valley", "year": 2021, "type": "Red", "tags": "Dark Fruit, Polished"},
    {"name": "Château Giscours", "region": "Margaux, Bordeaux", "year": 2022, "type": "Red", "tags": "Graphite, Dark Berries"},
    {"name": "Cloudy Bay", "region": "Marlborough", "year": 2022, "type": "White", "tags": "Citrus, Grass"},
    {"name": "Dog Point", "region": "Marlborough", "year": 2023, "type": "White", "tags": "Citrus, Smoke, Melon"},
    {"name": "Astrolabe", "region": "Marlborough", "year": 2025, "type": "White", "tags": "Lime, Green Pepper"},
    {"name": "Clos Henri", "region": "Marlborough", "year": 2025, "type": "White", "tags": "Grapefruit, Mineral"},
    {"name": "Simon Family Estate 'Golden Ore'", "region": "Rutherford, Napa", "year": 2022, "type": "White", "tags": "Electric, Vibrant"},
    {"name": "Markus Huber Berg EL", "region": "Traisental, Austria", "year": 2024, "type": "White", "tags": "Pepper, Lime, Zesty"},
    {"name": "Louis Roederer Brut Nature Rosé", "region": "Champagne, France", "year": 2018, "type": "Sparkling", "tags": "Dry, Strawberry, Citrus"},
    {"name": "Nyetimber Blanc de Blancs", "region": "West Sussex, England", "year": 2016, "type": "Sparkling", "tags": "Brioche, Lemon Curd"},
    {"name": "Veuve Monsigny", "region": "Champagne, France", "year": "NV", "type": "Sparkling", "tags": "Crisp, Apple, Floral"},
    {"name": "Philipponnat Blanc de Noirs", "region": "Champagne, France", "year": 2019, "type": "Sparkling", "tags": "Black Cherry, Hazelnut"},
    {"name": "De Margerie Grand Cru Brut", "region": "Bouzy, Champagne", "year": "NV", "type": "Sparkling", "tags": "Red Fruit, Delicate"},
    {"name": "Château d'Esclans 'Rock Angel'", "region": "Provence, France", "year": 2024, "type": "Rosé", "tags": "Honey, Almond, Mineral"},
    {"name": "M de Minuty", "region": "Côtes de Provence, France", "year": 2024, "type": "Rosé", "tags": "Peach, Orange"},
    {"name": "Sancerre 'Le Rabault'", "region": "Loire Valley, France", "year": 2024, "type": "Rosé", "tags": "Floral, Spicy"},
    {"name": "Saracina Vineyards Rosé", "region": "Mendocino, California", "year": 2024, "type": "Rosé", "tags": "Grapefruit, Intense Saline"},
    {"name": "Pikasi Barbera Rosé", "region": "Vipava Valley, Slovenia", "year": 2024, "type": "Rosé", "tags": "Mixed Berries, Juicy"},
]

SAMPLE_JOURNAL = [
    {
        "wine_name": "Wine 1 · Flight A", "grape": "Nebbiolo", "date": "Dec 12, 2026",
        "region": "Piedmont", "year": 2018, "price": 62, "scent": "Rose, tar",
        "flavour": "Cherry, leather", "aftertaste": "Long, drying", "color": "Pale",
        "acidity": 7, "tannin": 8, "score": 4.5,
    },
    {
        "wine_name": "Wine 2 · Flight A", "grape": "Sauvignon Blanc", "date": "Dec 12, 2026",
        "region": "Marlborough", "year": 2023, "price": 24, "scent": "Gooseberry, lime",
        "flavour": "Citrus, grass", "aftertaste": "Crisp", "color": "Pale",
        "acidity": 8, "tannin": 2, "score": 4,
    },
    {
        "wine_name": "Wine 3 · Flight A", "grape": "Blend", "date": "Dec 12, 2026",
        "region": "Champagne", "year": 2016, "price": 48, "scent": "Brioche, lemon",
        "flavour": "Apple, almond", "aftertaste": "Fine bubbles", "color": "Pale",
        "acidity": 7, "tannin": 1, "score": 4.5,
    },
]

SAMPLE_STATS = [
    {"wine_name": "Wine 1 · Flight A", "grape": "Nebbiolo", "rating_count": 1, "avg_score": 4.5, "avg_year": 2018, "avg_price": 62},
    {"wine_name": "Wine 3 · Flight A", "grape": "Blend", "rating_count": 1, "avg_score": 4.5, "avg_year": 2016, "avg_price": 48},
    {"wine_name": "Wine 2 · Flight A", "grape": "Sauvignon Blanc", "rating_count": 1, "avg_score": 4.0, "avg_year": 2023, "avg_price": 24},
]

SAMPLE_SUMMARY = [
    {"wine_name": "Wine 1 · Flight A", "rating_count": 6, "avg_score": 86.0, "avg_acidity": 7.2, "avg_tannin": 7.8},
    {"wine_name": "Wine 2 · Flight A", "rating_count": 6, "avg_score": 78.5, "avg_acidity": 8.1, "avg_tannin": 2.4},
    {"wine_name": "Wine 3 · Flight A", "rating_count": 5, "avg_score": 91.0, "avg_acidity": 6.8, "avg_tannin": 1.6},
]


def rewrite_html(html: str) -> str:
    replacements = [
        ('href="/components.css"', 'href="components.css"'),
        ('src="/interface.js"', 'src="interface.js"'),
        ('href="/discover"', 'href="discover.html"'),
        ('href="/basics"', 'href="basics.html"'),
        ('href="/cellar"', 'href="cellar.html"'),
        ('href="/tasting"', 'href="tasting.html"'),
        ('href="/cheatsheet"', 'href="cheatsheet.html"'),
        ('href="/"', 'href="index.html"'),
        ("window.location.href='/tasting'", "window.location.href='tasting.html'"),
        ('window.location.href="/tasting"', 'window.location.href="tasting.html"'),
        ('window.location.href = "/tasting"', 'window.location.href = "tasting.html"'),
        ("window.location.href = '/tasting'", "window.location.href = 'tasting.html'"),
        ('action="/discover"', 'action="discover.html"'),
        ('"/create_event"', '"create_event"'),
        ('"/join_event"', '"join_event"'),
        ('"/save_tasting"', '"save_tasting"'),
        ("'/create_event'", "'create_event'"),
        ("'/join_event'", "'join_event'"),
        ("'/save_tasting'", "'save_tasting'"),
    ]
    for old, new in replacements:
        html = html.replace(old, new)

    html = html.replace(
        '<script src="interface.js" defer></script>',
        '<link rel="stylesheet" href="demo.css" />\n'
        '  <script src="interface.js" defer></script>\n'
        '  <script src="demo.js" defer></script>',
    )
    html = html.replace(
        "<body>",
        "<body>\n"
        '  <div class="demo-banner">UI demo — no server needed. Join with room code <strong>WINE</strong>.</div>',
        1,
    )
    return html


def rewrite_css(css: str) -> str:
    return css.replace('url("/static/', 'url("static/').replace("url('/static/", "url('static/")


def main() -> None:
    if DOCS.exists():
        shutil.rmtree(DOCS)
    DOCS.mkdir()

    env = Environment(
        loader=FileSystemLoader(str(SCAFFOLD)),
        autoescape=select_autoescape(["html"]),
    )

    pages = {
        "index.html": ("home.html", {"active_page": "home"}),
        "basics.html": ("basics.html", {"active_page": "basics"}),
        "discover.html": ("discover.html", {
            "active_page": "discover",
            "wines": CATALOG,
            "filter_type": "",
            "search_q": "",
        }),
        "tasting.html": ("tasting.html", {
            "active_page": "tasting",
            "current_wine": "Wine 1 · Flight A",
            "current_index": 1,
            "total_wines": 3,
            "event_name": "Friday Blind Flight",
            "room_code": "WINE",
        }),
        "summary.html": ("summary.html", {
            "active_page": "tasting",
            "event": {"event_name": "Friday Blind Flight", "host_name": "Cellar50"},
            "stats": SAMPLE_SUMMARY,
            "room_code": "WINE",
        }),
        "cellar.html": ("cellar.html", {
            "active_page": "cellar",
            "tastings": SAMPLE_JOURNAL,
            "stats": SAMPLE_STATS,
        }),
        "cheatsheet.html": ("cheatsheet.html", {
            "active_page": "tasting",
            "current_wine": "Wine 1 · Flight A",
            "current_index": 1,
            "total_wines": 3,
            "room_code": "WINE",
        }),
    }

    for outfile, (template_name, context) in pages.items():
        html = env.get_template(template_name).render(**context)
        (DOCS / outfile).write_text(rewrite_html(html), encoding="utf-8")

    css = (ROOT / "components.css").read_text(encoding="utf-8")
    (DOCS / "components.css").write_text(rewrite_css(css), encoding="utf-8")
    shutil.copy2(ROOT / "interface.js", DOCS / "interface.js")
    shutil.copy2(DEMO / "demo.js", DOCS / "demo.js")
    shutil.copy2(DEMO / "demo.css", DOCS / "demo.css")
    shutil.copytree(ROOT / "static", DOCS / "static")
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    (DOCS / "404.html").write_text(
        "<!doctype html><meta charset='utf-8'><title>Cellar50</title>"
        "<script>location.replace(location.pathname.replace(/\\/?[^/]*$/, '/index.html'))</script>"
        "<p><a href='index.html'>Cellar50 demo</a></p>",
        encoding="utf-8",
    )
    print(f"Wrote GitHub Pages demo to {DOCS}")


if __name__ == "__main__":
    main()
