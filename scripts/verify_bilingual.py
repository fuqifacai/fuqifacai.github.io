#!/usr/bin/env python3
"""Verify bilingual completeness of a built Jekyll _site."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
POSTS = ROOT / "_posts"
INCLUDES = ROOT / "_includes" / "i18n" / "posts"

CJK_RE = re.compile(r"[\u4e00-\u9fff]")
FRONT_RE = re.compile(r"^---\n(.*?)\n---\n?(.*)$", re.S)


def parse_front_matter(text: str):
    match = FRONT_RE.match(text)
    if not match:
        return {}, text
    data = {}
    current = None
    for raw in match.group(1).splitlines():
        if re.match(r"^[A-Za-z0-9_-]+:", raw):
            key, value = raw.split(":", 1)
            current = key.strip()
            data[current] = value.strip().strip('"')
        elif current == "tags" and raw.strip().startswith("- "):
            data.setdefault("tags_list", []).append(raw.split("- ", 1)[1].strip())
    return data, match.group(2)


def strip_code_and_urls(text: str) -> str:
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"`[^`]+`", " ", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]+\)", " ", text)
    text = re.sub(r"\[[^\]]*\]\([^)]+\)", " ", text)
    text = re.sub(r"https?://\S+", " ", text)
    text = re.sub(r"/img/\S+", " ", text)
    return text


def fail(errors, message):
    errors.append(message)


def main() -> int:
    errors = []
    published = []

    for path in sorted(POSTS.glob("*.md")):
        meta, body = parse_front_matter(path.read_text(encoding="utf-8"))
        published_flag = str(meta.get("published", "true")).lower() != "false"
        title_en = (meta.get("title_en") or "").strip()
        i18n_en = (meta.get("i18n_en") or "").strip()
        if not published_flag:
            continue
        published.append(path.name)
        if not title_en:
            fail(errors, f"{path.name}: missing title_en")
        if CJK_RE.search(title_en):
            fail(errors, f"{path.name}: title_en still contains Chinese: {title_en}")
        if not i18n_en:
            fail(errors, f"{path.name}: missing i18n_en")
            continue
        include_path = ROOT / "_includes" / i18n_en
        if not include_path.exists():
            fail(errors, f"{path.name}: missing English include {i18n_en}")
            continue
        english = include_path.read_text(encoding="utf-8").strip()
        if not english or english == "Translation pending.":
            fail(errors, f"{path.name}: English body is empty or pending")
            continue
        zh_plain = re.sub(r"\s+", " ", body).strip()
        en_plain = re.sub(r"\s+", " ", english).strip()
        if len(en_plain) < max(80, int(len(zh_plain) * 0.35)):
            fail(
                errors,
                f"{path.name}: English body looks truncated ({len(en_plain)} vs ZH {len(zh_plain)})",
            )
        leftover = CJK_RE.findall(strip_code_and_urls(english))
        if leftover:
            sample = "".join(leftover[:24])
            fail(errors, f"{path.name}: untranslated Chinese remains in English body: {sample}")

        built = None
        for html_path in SITE.rglob("index.html"):
            html = html_path.read_text(encoding="utf-8", errors="ignore")
            if f'data-post-body="en"' in html and (meta.get("title") or "") in html:
                built = html
                break
        if built is None:
            fail(errors, f"{path.name}: built post page not found")
            continue
        if 'data-post-body="en"' not in built or 'data-post-body="zh"' not in built:
            fail(errors, f"{path.name}: built page missing ZH/EN body containers")
        en_match = re.search(
            r'data-post-body="en"[^>]*>(.*?)</div>\s*<div class="article-tags"|data-post-body="en"[^>]*>(.*?)</div>\s*<section class="related-posts"',
            built,
            re.S,
        )
        if not en_match:
            # Fall back to a looser slice.
            start = built.find('data-post-body="en"')
            end = built.find('class="article-tags"', start)
            en_html = built[start:end] if start >= 0 and end > start else ""
        else:
            en_html = en_match.group(1) or en_match.group(2) or ""
        visible = re.sub(r"<pre[\s\S]*?</pre>", " ", en_html)
        visible = re.sub(r"<code[\s\S]*?</code>", " ", visible)
        visible = re.sub(r"<[^>]+>", " ", visible)
        visible = re.sub(r"/img/\S+", " ", visible)
        leftover_html = CJK_RE.findall(visible)
        if leftover_html:
            sample = "".join(leftover_html[:24])
            fail(errors, f"{path.name}: built EN container still has Chinese prose: {sample}")

    search_path = SITE / "search.json"
    if not search_path.exists():
        fail(errors, "search.json missing from _site")
    else:
        try:
            data = json.loads(search_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            fail(errors, f"search.json is invalid JSON: {exc}")
            data = []
        if not isinstance(data, list) or not data:
            fail(errors, "search.json is not a non-empty list")
        required = ["title", "title_en", "tags", "tags_en", "url", "date", "content", "content_en"]
        for item in data:
            missing = [key for key in required if key not in item]
            if missing:
                fail(errors, f"search.json entry missing {missing}: {item.get('url')}")
                continue
            if not str(item.get("title_en") or "").strip():
                fail(errors, f"search.json missing title_en for {item.get('url')}")
            if CJK_RE.search(str(item.get("title_en") or "")):
                fail(errors, f"search.json title_en still Chinese for {item.get('url')}")
            if not str(item.get("content_en") or "").strip() or item.get("content_en") == "Translation pending.":
                fail(errors, f"search.json missing English content for {item.get('url')}")

    if not published:
        fail(errors, "no published posts found")

    if errors:
        print("Bilingual verification failed:")
        for item in errors:
            print(" -", item)
        return 1

    print(f"Bilingual verification passed for {len(published)} published posts.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
