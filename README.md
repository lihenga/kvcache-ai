# KVCACHE.AI

Independent frontier dispatch, open-source radar, and verified paper archive for KV-cache systems — curated by [Zhang Hengyuan](https://lihenga.cv) ([GitHub](https://github.com/lihenga) · [X](https://x.com/yonghengbit)).

Live site: **https://kvcache-ai.com** (also served via Cloudflare Pages `kvcache-ai.pages.dev`).

> **Independent Notice:** `kvcache-ai.com` is an independent personal curation site and is not officially affiliated with the `github.com/kvcache-ai` open-source organization.

## Architecture

Zero-build, static HTML/CSS/JS backed by two JSON files:

- `data/content.json` — single source of truth for curated dispatches, tracked repositories, the 5-layer systems stack (referenced by ID, no duplication), and verified paper briefs.
- `data/auto-feed.json` — automatically updated weekly by `.github/workflows/refresh-feed.yml` via `scripts/fetch_updates.py` (GitHub releases, stars, and recent arXiv KV-cache papers).
- `rss.xml`, `sitemap.xml` — regenerated alongside `data/auto-feed.json`.
- `404.html`, `_headers`, `robots.txt`, `og-image.png` — production routing, security headers, SEO, and social preview assets.

## Local Preview & Refresh

```bash
# Serve locally (needed so fetch('./data/*.json') works)
python3 -m http.server 8000

# Refresh live GitHub releases + arXiv feed + RSS + sitemap
python3 scripts/fetch_updates.py
```

## Deploy Bundle

Only copy public web assets to Cloudflare Pages (keeps `scripts/`, `.github/`, and docs out of the public origin):

```bash
mkdir -p _site/data
cp index.html styles.css app.js 404.html _headers robots.txt sitemap.xml rss.xml og-image.png _site/
cp data/content.json data/auto-feed.json _site/data/
```
