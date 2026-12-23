#!/usr/bin/env python3
"""Dependency-free structural checks for the Pooja Mehndi static website."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = sorted(p for p in ROOT.rglob("*.html") if not any(x in p.parts for x in (".git", "node_modules")))
ERRORS = []
WARNINGS = []

def fail(path, message):
    ERRORS.append(f"{path.relative_to(ROOT)}: {message}")

class SiteParser(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.h1 = 0
        self.title = 0
        self.description = 0
        self.canonical = 0
        self.ids = set()
        self.links = []
        self.jsonld = []
        self._script_jsonld = False
        self._script_text = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            if a["id"] in self.ids:
                fail(self.path, f"duplicate id attribute: {a['id']}")
            self.ids.add(a["id"])
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self.title += 1
        if tag == "meta" and a.get("name", "").lower() == "description" and a.get("content", "").strip():
            self.description += 1
        if tag == "link" and a.get("rel", "").lower() == "canonical" and a.get("href"):
            self.canonical += 1
        if tag in ("a", "link") and a.get("href"):
            self.links.append(a["href"])
        if tag in ("img", "source", "script") and a.get("src"):
            self.links.append(a["src"])
        if tag == "img" and "alt" not in a:
            fail(self.path, "img element is missing alt attribute")
        if tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self._script_jsonld = True
            self._script_text = []

    def handle_data(self, data):
        if self._script_jsonld:
            self._script_text.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self._script_jsonld:
            raw = "".join(self._script_text).strip()
            try:
                json.loads(raw)
            except (ValueError, TypeError) as exc:
                fail(self.path, f"invalid JSON-LD: {exc}")
            self._script_jsonld = False
            self._script_text = []

def check_local_reference(source, raw):
    parsed = urlparse(raw)
    if parsed.scheme or parsed.netloc or not parsed.path:
        return
    path_text = unquote(parsed.path)
    if path_text.startswith("/"):
        target = ROOT / path_text.lstrip("/")
    else:
        target = source.parent / path_text
    target = target.resolve()
    if not target.is_relative_to(ROOT.resolve()):
        fail(source, f"local reference escapes site root: {raw}")
        return
    if target.is_dir():
        target = target / "index.html"
    if not target.exists():
        fail(source, f"local file reference not found: {raw}")

for path in HTML_FILES:
    parser = SiteParser(path)
    try:
        parser.feed(path.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        fail(path, f"HTML parsing failed: {exc}")
        continue
    if parser.h1 != 1:
        fail(path, f"expected exactly one H1, found {parser.h1}")
    if parser.title != 1:
        fail(path, f"expected exactly one title element, found {parser.title}")
    if parser.description != 1:
        fail(path, f"expected exactly one non-empty meta description, found {parser.description}")
    if parser.canonical != 1:
        fail(path, f"expected exactly one canonical link, found {parser.canonical}")
    for ref in parser.links:
        check_local_reference(path, ref)

if not HTML_FILES:
    ERRORS.append("No HTML files found")

sitemap = ROOT / "sitemap.xml"
robots = ROOT / "robots.txt"
if not sitemap.exists():
    ERRORS.append("sitemap.xml is missing")
else:
    text = sitemap.read_text(encoding="utf-8")
    locations = re.findall(r"<loc>\s*(.*?)\s*</loc>", text, flags=re.I | re.S)
    if not locations:
        ERRORS.append("sitemap.xml contains no loc entries")
    for loc in locations:
        parsed = urlparse(loc)
        if parsed.scheme not in ("http", "https"):
            ERRORS.append(f"sitemap contains invalid URL: {loc}")
            continue
        local = ROOT / unquote(parsed.path).lstrip("/")
        if local.is_dir():
            local = local / "index.html"
        if not local.exists():
            ERRORS.append(f"sitemap URL has no matching local file: {loc}")
if not robots.exists():
    ERRORS.append("robots.txt is missing")
elif "sitemap:" not in robots.read_text(encoding="utf-8").lower():
    ERRORS.append("robots.txt does not declare a sitemap")

print(f"Checked {len(HTML_FILES)} HTML file(s).")
for warning in WARNINGS:
    print(f"WARNING: {warning}")
for error in ERRORS:
    print(f"ERROR: {error}")
if ERRORS:
    sys.exit(1)
print("All static site validation checks passed.")
