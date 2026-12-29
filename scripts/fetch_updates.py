#!/usr/bin/env python3
"""
Zero-dependency updater for kvcache-ai.com.

Fetches:
  1. Latest GitHub releases (and stars / pushed_at) for tracked repositories in data/content.json
  2. Recent arXiv papers related to KV-cache / prefill-decode disaggregation / prefix caching

Outputs:
  - data/auto-feed.json
  - rss.xml (curated dispatch items)
  - sitemap.xml (updated lastmod)
"""

from __future__ import annotations

import datetime as dt
import html
import json
import os
import pathlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT_PATH = ROOT / "data" / "content.json"
AUTO_FEED_PATH = ROOT / "data" / "auto-feed.json"
RSS_PATH = ROOT / "rss.xml"
SITEMAP_PATH = ROOT / "sitemap.xml"

USER_AGENT = "kvcache-ai-updater/1.0 (+https://kvcache-ai.com)"
GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""

ARXIV_QUERY = (
    'cat:(cs.DC OR cs.LG OR cs.CL OR cs.AI) AND '
    '(ti:"KV cache" OR ti:"KV-cache" OR ti:"KVCache" OR ti:"key-value cache" '
    'OR ti:"PagedAttention" OR ti:"RadixAttention" OR ti:"prefix caching" '
    'OR abs:"KV cache" OR abs:"KV-cache" OR abs:"KVCache" OR abs:"prefill-decode disaggregation")'
)
MAX_ARXIV = 12


def http_get(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> bytes:
    req_headers = {"User-Agent": USER_AGENT}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def fetch_github_repo(slug: str) -> dict:
    headers = {"Accept": "application/vnd.github+json"}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"

    info: dict = {
        "slug": slug,
        "stars": None,
        "pushedAt": None,
        "latestRelease": None,
    }

    try:
        raw = http_get(f"https://api.github.com/repos/{slug}", headers=headers)
        meta = json.loads(raw.decode("utf-8"))
        info["stars"] = meta.get("stargazers_count")
        info["pushedAt"] = meta.get("pushed_at")
    except Exception as exc:
        print(f"[warn] GitHub repo meta failed for {slug}: {exc}", file=sys.stderr)

    try:
        raw = http_get(f"https://api.github.com/repos/{slug}/releases/latest", headers=headers)
        rel = json.loads(raw.decode("utf-8"))
        tag = rel.get("tag_name")
        if tag:
            info["latestRelease"] = {
                "tag": tag,
                "name": rel.get("name") or tag,
                "publishedAt": rel.get("published_at"),
                "url": rel.get("html_url") or f"https://github.com/{slug}/releases",
            }
    except urllib.error.HTTPError as exc:
        if exc.code != 404:
            print(f"[warn] GitHub latest release HTTP {exc.code} for {slug}", file=sys.stderr)
    except Exception as exc:
        print(f"[warn] GitHub latest release failed for {slug}: {exc}", file=sys.stderr)

    return info


def fetch_arxiv_papers() -> list[dict]:
    params = urllib.parse.urlencode(
        {
            "search_query": ARXIV_QUERY,
            "sortBy": "submittedDate",
            "sortOrder": "descending",
            "max_results": MAX_ARXIV,
        }
    )
    url = f"https://export.arxiv.org/api/query?{params}"
    ns = {"atom": "http://www.w3.org/2005/Atom"}
    try:
        xml_bytes = http_get(url, timeout=30)
        root = ET.fromstring(xml_bytes)
    except Exception as exc:
        print(f"[warn] arXiv fetch failed: {exc}", file=sys.stderr)
        return []

    papers: list[dict] = []
    for entry in root.findall("atom:entry", ns):
        raw_id = (entry.findtext("atom:id", default="", namespaces=ns) or "").strip()
        m = re.search(r"arxiv\.org/abs/([^\s?#]+)", raw_id)
        arxiv_id = m.group(1) if m else raw_id
        arxiv_id_base = re.sub(r"v\d+$", "", arxiv_id)

        title = re.sub(r"\s+", " ", (entry.findtext("atom:title", default="", namespaces=ns) or "")).strip()
        summary = re.sub(r"\s+", " ", (entry.findtext("atom:summary", default="", namespaces=ns) or "")).strip()
        published = (entry.findtext("atom:published", default="", namespaces=ns) or "").strip()
        authors = [
            re.sub(r"\s+", " ", (a.findtext("atom:name", default="", namespaces=ns) or "")).strip()
            for a in entry.findall("atom:author", ns)
        ]
        cats = [c.attrib.get("term", "") for c in entry.findall("atom:category", ns) if c.attrib.get("term")]
        if not title or not arxiv_id_base:
            continue
        papers.append(
            {
                "id": arxiv_id_base,
                "title": title,
                "authors": authors[:4],
                "publishedAt": published,
                "categories": cats[:3],
                "summary": (summary[:260] + "...") if len(summary) > 260 else summary,
                "url": f"https://arxiv.org/abs/{arxiv_id_base}",
            }
        )
    return papers


def generate_rss(content: dict, build_dt: dt.datetime) -> str:
    items_xml: list[str] = []
    for w in content.get("wire", []):
        yr, mo = w["date"].split(".")
        pub = dt.datetime(int(yr), int(mo), 1, 0, 0, 0, tzinfo=dt.timezone.utc)
        link = f"https://kvcache-ai.com/#wire-{w['id']}"
        title = w["title"]["en"]
        desc = f"[{w['badge']}] {w['summary']['en']} — Take: {w['curatorNote']['en']} Source: {w['url']}"
        items_xml.append(
            "    <item>\n"
            f"      <title>{html.escape(title)}</title>\n"
            f"      <link>{html.escape(link)}</link>\n"
            f'      <guid isPermaLink="true">{html.escape(link)}</guid>\n'
            f'      <pubDate>{pub.strftime("%a, %d %b %Y %H:%M:%S +0000")}</pubDate>\n'
            f"      <category>{html.escape(w['category'])}</category>\n"
            f"      <description>{html.escape(desc)}</description>\n"
            "    </item>"
        )

    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n'
        "  <channel>\n"
        "    <title>KVCACHE.AI — KV-Cache Frontier Dispatch</title>\n"
        "    <link>https://kvcache-ai.com/</link>\n"
        '    <atom:link href="https://kvcache-ai.com/rss.xml" rel="self" type="application/rss+xml" />\n'
        "    <description>Independent frontier dispatch, open-source radar, and verified paper briefs for KV-cache systems — curated by Zhang Hengyuan.</description>\n"
        "    <language>en</language>\n"
        f'    <lastBuildDate>{build_dt.strftime("%a, %d %b %Y %H:%M:%S +0000")}</lastBuildDate>\n'
        + "\n".join(items_xml)
        + "\n  </channel>\n</rss>\n"
    )


def generate_sitemap(build_dt: dt.datetime) -> str:
    lastmod = build_dt.strftime("%Y-%m-%d")
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "  <url>\n"
        "    <loc>https://kvcache-ai.com/</loc>\n"
        f"    <lastmod>{lastmod}</lastmod>\n"
        "    <changefreq>weekly</changefreq>\n"
        "    <priority>1.0</priority>\n"
        "  </url>\n"
        "</urlset>\n"
    )


def main() -> int:
    now = dt.datetime.now(dt.timezone.utc)
    content = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))

    # Preserve previous auto-feed on partial network failure
    prev: dict = {"repos": {}, "arxiv": []}
    if AUTO_FEED_PATH.exists():
        try:
            prev = json.loads(AUTO_FEED_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass

    repos_out: dict[str, dict] = {}
    for repo in content.get("repos", []):
        slug = repo["slug"]
        fetched = fetch_github_repo(slug)
        # Keep prior data if live call failed completely
        if fetched["stars"] is None and fetched["latestRelease"] is None and slug in prev.get("repos", {}):
            repos_out[slug] = prev["repos"][slug]
        else:
            repos_out[slug] = fetched

    arxiv_out = fetch_arxiv_papers()
    if not arxiv_out and prev.get("arxiv"):
        arxiv_out = prev["arxiv"]

    # Deduplicate arXiv papers already in curated archive
    curated_refs = {p["ref"] for p in content.get("papers", [])}
    arxiv_new = [p for p in arxiv_out if p["id"] not in curated_refs][:8]

    auto_feed = {
        "updatedAt": now.replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "repos": repos_out,
        "arxiv": arxiv_new,
    }
    AUTO_FEED_PATH.write_text(json.dumps(auto_feed, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    RSS_PATH.write_text(generate_rss(content, now), encoding="utf-8")
    SITEMAP_PATH.write_text(generate_sitemap(now), encoding="utf-8")

    rel_count = sum(1 for v in repos_out.values() if v.get("latestRelease"))
    print(f"Updated auto-feed.json: {len(repos_out)} repos ({rel_count} with releases), {len(arxiv_new)} recent arXiv papers.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
