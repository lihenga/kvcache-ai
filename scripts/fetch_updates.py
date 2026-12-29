#!/usr/bin/env python3
"""
Zero-dependency daily updater for kvcache-ai.com.

Fetches:
  1. Latest GitHub releases (stars, pushed_at, release notes snippet) for tracked repos
  2. Recent arXiv papers related to KV-cache / prefill-decode disaggregation / prefix caching

Optional AI briefing (when LLM_API_KEY + LLM_BASE_URL are set):
  - Strictly grounded ONLY in real fetched arXiv papers and GitHub releases
  - Validates every returned URL against the fetched source whitelist (zero hallucinated links)
  - Appends concise bilingual (EN + ZH) entries to data/content.json wire (never overwrites curated entries)
  - Optionally appends standout new papers to data/content.json papers (never touches existing foundation papers)

Outputs:
  - data/auto-feed.json
  - data/content.json (updated edition + validated daily entries when available)
  - rss.xml
  - sitemap.xml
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

USER_AGENT = "kvcache-ai-updater/2.0 (+https://kvcache-ai.com)"
GITHUB_TOKEN = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
LLM_API_KEY = os.environ.get("LLM_API_KEY") or ""
LLM_BASE_URL = (os.environ.get("LLM_BASE_URL") or "").rstrip("/")
LLM_MODEL = os.environ.get("LLM_MODEL") or "deepseek-v4.1-flash-1214"
LLM_REASONING_EFFORT = os.environ.get("LLM_REASONING_EFFORT") or "ultra"

ARXIV_QUERY = (
    'cat:(cs.DC OR cs.LG OR cs.CL OR cs.AI) AND '
    '(ti:"KV cache" OR ti:"KV-cache" OR ti:"KVCache" OR ti:"key-value cache" '
    'OR ti:"PagedAttention" OR ti:"RadixAttention" OR ti:"prefix caching" '
    'OR abs:"KV cache" OR abs:"KV-cache" OR abs:"KVCache" OR abs:"prefill-decode disaggregation")'
)
MAX_ARXIV = 20
MAX_WIRE_ITEMS = 30
MAX_DAILY_ADD = 3


def http_get(url: str, headers: dict[str, str] | None = None, timeout: int = 25) -> bytes:
    req_headers = {"User-Agent": USER_AGENT}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def http_post_json(url: str, payload: dict, headers: dict[str, str], timeout: int = 60) -> dict:
    body = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=body, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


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
            raw_notes = re.sub(r"\s+", " ", (rel.get("body") or "")).strip()
            info["latestRelease"] = {
                "tag": tag,
                "name": rel.get("name") or tag,
                "publishedAt": rel.get("published_at"),
                "url": rel.get("html_url") or f"https://github.com/{slug}/releases",
                "notes": raw_notes[:700],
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
                "summary": (summary[:520] + "...") if len(summary) > 520 else summary,
                "url": f"https://arxiv.org/abs/{arxiv_id_base}",
            }
        )
    return papers


def extract_json_object(text: str) -> dict:
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError("No JSON object found in LLM response")
    return json.loads(cleaned[start : end + 1])


def safe_slug(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:48] or "item"


def run_ai_briefing(content: dict, repos_out: dict[str, dict], arxiv_out: list[dict], now: dt.datetime) -> tuple[int, int]:
    if not (LLM_API_KEY and LLM_BASE_URL):
        print("[info] LLM credentials not set; skipping daily AI briefing.")
        return 0, 0

    existing_urls = {w.get("url", "").rstrip("/") for w in content.get("wire", [])}
    existing_ids = {w.get("id", "") for w in content.get("wire", [])}
    existing_paper_refs = {p.get("ref", "") for p in content.get("papers", [])}

    # Build strict whitelist of fresh real sources
    candidates_arxiv = [
        p for p in arxiv_out
        if p["url"].rstrip("/") not in existing_urls and p["id"] not in existing_paper_refs
    ][:10]
    candidates_releases = []
    for slug, info in repos_out.items():
        rel = info.get("latestRelease")
        if not rel or not rel.get("url"):
            continue
        if rel["url"].rstrip("/") in existing_urls:
            continue
        candidates_releases.append(
            {
                "slug": slug,
                "tag": rel["tag"],
                "publishedAt": rel.get("publishedAt") or "",
                "url": rel["url"],
                "notes": rel.get("notes") or "",
            }
        )

    if not candidates_arxiv and not candidates_releases:
        print("[info] No unseen arXiv papers or releases for AI briefing.")
        return 0, 0

    whitelist: dict[str, dict] = {}
    for p in candidates_arxiv:
        whitelist[p["url"].rstrip("/")] = {"kind": "paper", "date": (p["publishedAt"] or now.isoformat())[:7].replace("-", "."), "badge": f"arXiv:{p['id']}", "ref": p["id"], "year": (p["publishedAt"] or now.isoformat())[:7].replace("-", "."), "venue": "arXiv '" + (p["publishedAt"] or now.isoformat())[2:4]}
    for r in candidates_releases:
        pub = (r["publishedAt"] or now.isoformat())[:7].replace("-", ".")
        whitelist[r["url"].rstrip("/")] = {"kind": "opensource", "date": pub, "badge": f"{r['slug'].split('/')[1]} {r['tag']}", "sourceLabel": "Release ↗"}

    prompt = (
        f"You are the technical editor for kvcache-ai.com, a restrained research-notes site on LLM KV-cache systems. "
        f"Today is {now.strftime('%Y-%m-%d')}.\n\n"
        f"Below are REAL newly fetched candidates. Select at most {MAX_DAILY_ADD} genuinely high-signal items for the Frontier Dispatch "
        f"(prefer LLM serving systems papers—PD disaggregation, tiered KV offload, prefix caching, MoE/KV co-design, SSD indexing, stability—and notable OSS releases). "
        f"Skip minor patch releases, unrelated vision/audio papers, or hype. If nothing is strong, return empty arrays.\n\n"
        f"STRICT RULES:\n"
        f"- Copy `url` EXACTLY from the provided candidates. NEVER invent or alter a URL.\n"
        f"- Keep English and Chinese crisp, factual, sober, and engineer-grade (no emojis, no exclamation marks, no hype words like 'revolutionary').\n"
        f"- `summary` must be 1–2 concise sentences. `curatorNote` must be 1 sharp engineering takeaway.\n"
        f"- Optionally pick at most 1 standout paper from `arxiv` to add to `newPapers` (track: offload|compression|serving|eviction).\n"
        f"- Return ONLY a valid JSON object matching this exact schema (use 「」 or single quotes inside text values, never unescaped double quotes):\n"
        f'{{"wire": [{{"url": "...", "category": "paper|opensource|industry", "title": {{"en": "...", "zh": "..."}}, "summary": {{"en": "...", "zh": "..."}}, "curatorNote": {{"en": "...", "zh": "..."}}, "tags": ["..."]}}], '
        f'"newPapers": [{{"url": "...", "name": "ShortName", "track": "offload|compression|serving|eviction", "takeaway": {{"en": "...", "zh": "..."}}, "detail": {{"en": "...", "zh": "..."}}}}]}}\n\n'
        f"CANDIDATES_ARXIV:\n{json.dumps(candidates_arxiv, ensure_ascii=False)}\n\n"
        f"CANDIDATES_RELEASES:\n{json.dumps(candidates_releases, ensure_ascii=False)}"
    )

    def call_llm(use_json_mode: bool) -> dict:
        payload = {
            "model": LLM_MODEL,
            "messages": [
                {"role": "system", "content": "Output strictly a single valid RFC-8259 JSON object with no markdown fences and no prose."},
                {"role": "user", "content": prompt},
            ],
            "reasoning_effort": LLM_REASONING_EFFORT,
            "temperature": 0.2,
            "max_tokens": 8000,
        }
        if use_json_mode:
            payload["response_format"] = {"type": "json_object"}
        resp = http_post_json(
            f"{LLM_BASE_URL}/chat/completions",
            payload,
            headers={
                "Authorization": f"Bearer {LLM_API_KEY}",
                "Content-Type": "application/json",
            },
            timeout=180,
        )
        return extract_json_object(resp["choices"][0]["message"]["content"])

    try:
        try:
            parsed = call_llm(use_json_mode=True)
        except urllib.error.HTTPError as he:
            if he.code == 400:
                parsed = call_llm(use_json_mode=False)
            else:
                raise
        except Exception as first_err:
            print(f"[warn] AI briefing attempt 1 failed ({first_err}); retrying once...", file=sys.stderr)
            parsed = call_llm(use_json_mode=True)
    except Exception as exc:
        print(f"[warn] AI briefing failed cleanly (keeping existing curated content): {exc}", file=sys.stderr)
        return 0, 0

    added_wire = 0
    new_wire_items: list[dict] = []
    for item in (parsed.get("wire") or [])[:MAX_DAILY_ADD]:
        url = str(item.get("url") or "").strip().rstrip("/")
        meta = whitelist.get(url)
        if not meta or url in existing_urls:
            continue
        title = item.get("title") or {}
        summary = item.get("summary") or {}
        note = item.get("curatorNote") or {}
        if not (title.get("en") and title.get("zh") and summary.get("en") and summary.get("zh") and note.get("en") and note.get("zh")):
            continue
        cat = item.get("category") if item.get("category") in ("paper", "opensource", "industry") else meta["kind"]
        wid = f"auto-{safe_slug(meta['badge'])}"
        if wid in existing_ids:
            wid = f"{wid}-{now.strftime('%m%d')}"
        if wid in existing_ids:
            continue
        tags = [str(t)[:28] for t in (item.get("tags") or []) if str(t).strip()][:4]
        new_wire_items.append(
            {
                "id": wid,
                "date": meta["date"],
                "category": cat,
                "badge": meta["badge"],
                "source": "auto",
                "title": {"en": str(title["en"]).strip(), "zh": str(title["zh"]).strip()},
                "summary": {"en": str(summary["en"]).strip(), "zh": str(summary["zh"]).strip()},
                "curatorNote": {"en": str(note["en"]).strip(), "zh": str(note["zh"]).strip()},
                "tags": tags,
                "url": url,
                "sourceLabel": meta.get("sourceLabel") or ("arXiv ↗" if cat == "paper" else "GitHub ↗"),
            }
        )
        existing_urls.add(url)
        existing_ids.add(wid)
        added_wire += 1

    if new_wire_items:
        combined = new_wire_items + content.get("wire", [])
        # Sort newest first by date, keeping original order within same month
        combined.sort(key=lambda w: w.get("date", ""), reverse=True)
        # Never drop manually curated entries; only trim oldest auto entries if over MAX_WIRE_ITEMS
        if len(combined) > MAX_WIRE_ITEMS:
            kept: list[dict] = []
            auto_count = 0
            curated_count = sum(1 for w in combined if w.get("source") != "auto")
            auto_budget = max(6, MAX_WIRE_ITEMS - curated_count)
            for w in combined:
                if w.get("source") == "auto":
                    if auto_count < auto_budget:
                        kept.append(w)
                        auto_count += 1
                else:
                    kept.append(w)
            combined = kept
        content["wire"] = combined

    added_papers = 0
    for p in (parsed.get("newPapers") or [])[:1]:
        url = str(p.get("url") or "").strip().rstrip("/")
        meta = whitelist.get(url)
        if not meta or meta.get("kind") != "paper":
            continue
        ref = meta["ref"]
        if ref in existing_paper_refs:
            continue
        track = p.get("track")
        if track not in ("offload", "compression", "serving", "eviction"):
            track = "offload"
        takeaway = p.get("takeaway") or {}
        detail = p.get("detail") or {}
        name = str(p.get("name") or "").strip()[:64]
        if not (name and takeaway.get("en") and takeaway.get("zh") and detail.get("en") and detail.get("zh")):
            continue
        content.setdefault("papers", []).insert(
            0,
            {
                "id": safe_slug(ref),
                "year": meta["year"],
                "venue": meta["venue"],
                "track": track,
                "name": name,
                "ref": ref,
                "url": url,
                "source": "auto",
                "takeaway": {"en": str(takeaway["en"]).strip(), "zh": str(takeaway["zh"]).strip()},
                "detail": {"en": str(detail["en"]).strip(), "zh": str(detail["zh"]).strip()},
            },
        )
        existing_paper_refs.add(ref)
        added_papers += 1

    return added_wire, added_papers


def generate_rss(content: dict, build_dt: dt.datetime) -> str:
    items_xml: list[str] = []
    for w in content.get("wire", []):
        yr, mo = w["date"].split(".")
        pub = dt.datetime(int(yr), int(mo), 1, 0, 0, 0, tzinfo=dt.timezone.utc)
        link = f"https://kvcache-ai.com/#wire-{w['id']}"
        title = w["title"]["en"]
        desc = f"[{w['badge']}] {w['summary']['en']} — Note: {w['curatorNote']['en']} Source: {w['url']}"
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
        "    <description>Notes on memory, routing, and throughput in LLM serving — curated by Zhang Hengyuan.</description>\n"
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
        "    <changefreq>daily</changefreq>\n"
        "    <priority>1.0</priority>\n"
        "  </url>\n"
        "</urlset>\n"
    )


def fetch_repo_stars(slug: str) -> int | None:
    headers = {"Accept": "application/vnd.github+json"}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"
    try:
        raw = http_get(f"https://api.github.com/repos/{slug}", headers=headers)
        meta = json.loads(raw.decode("utf-8"))
        stars = meta.get("stargazers_count")
        return int(stars) if isinstance(stars, int) else None
    except Exception as exc:
        print(f"[warn] GitHub stars failed for {slug}: {exc}", file=sys.stderr)
        return None


def main() -> int:
    now = dt.datetime.now(dt.timezone.utc)
    content = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))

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
        if fetched["stars"] is None and fetched["latestRelease"] is None and slug in prev.get("repos", {}):
            repos_out[slug] = prev["repos"][slug]
        else:
            repos_out[slug] = fetched

    arxiv_out = fetch_arxiv_papers()
    if not arxiv_out and prev.get("arxiv"):
        arxiv_out = prev["arxiv"]

    added_wire, added_papers = run_ai_briefing(content, repos_out, arxiv_out, now)

    # Update edition date string cleanly
    content.setdefault("meta", {})["edition"] = {
        "en": now.strftime("%B %Y"),
        "zh": f"{now.year} 年 {now.month} 月",
    }
    CONTENT_PATH.write_text(json.dumps(content, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Deduplicate arXiv list against curated+auto archive
    curated_refs = {p["ref"] for p in content.get("papers", [])}
    arxiv_new = [
        {k: v for k, v in p.items()} for p in arxiv_out if p["id"] not in curated_refs
    ][:8]

    # Store clean repos telemetry (strip verbose release notes from browser payload)
    repos_public = {}
    for slug, info in repos_out.items():
        rel = info.get("latestRelease")
        repos_public[slug] = {
            "slug": slug,
            "stars": info.get("stars"),
            "pushedAt": info.get("pushedAt"),
            "latestRelease": (
                {
                    "tag": rel["tag"],
                    "name": rel["name"],
                    "publishedAt": rel["publishedAt"],
                    "url": rel["url"],
                }
                if rel
                else None
            ),
        }

    site_stars = fetch_repo_stars("lihenga/kvcache-ai")
    if site_stars is None and isinstance(prev.get("siteRepoStars"), int):
        site_stars = prev["siteRepoStars"]

    auto_feed = {
        "updatedAt": now.replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "siteRepoStars": site_stars,
        "repos": repos_public,
        "arxiv": arxiv_new,
    }
    AUTO_FEED_PATH.write_text(json.dumps(auto_feed, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    RSS_PATH.write_text(generate_rss(content, now), encoding="utf-8")
    SITEMAP_PATH.write_text(generate_sitemap(now), encoding="utf-8")

    rel_count = sum(1 for v in repos_public.values() if v.get("latestRelease"))
    print(
        f"Daily refresh done: {len(repos_public)} repos ({rel_count} with releases), "
        f"{len(arxiv_new)} arXiv signals, +{added_wire} wire items, +{added_papers} archived papers."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
