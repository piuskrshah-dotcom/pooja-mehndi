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
        # Validate every candidate in responsive srcset/imagesrcset attributes.
        for attribute in ("srcset", "imagesrcset"):
            if a.get(attribute):
                for candidate in a[attribute].split(","):
                    candidate_url = candidate.strip().split()
                    if candidate_url:
                        self.links.append(candidate_url[0])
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
    if parser.canonical != 1 and path.name != "404.html":
        fail(path, f"expected exactly one canonical link, found {parser.canonical}")
    for ref in parser.links:
        check_local_reference(path, ref)

def jpeg_dimensions(path):
    """Read intrinsic dimensions from a JPEG SOF marker using only the stdlib."""
    data = path.read_bytes()
    if len(data) < 4 or data[:2] != b"\xff\xd8":
        return None
    i = 2
    sof_markers = {0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF}
    while i < len(data):
        while i < len(data) and data[i] != 0xFF:
            i += 1
        while i < len(data) and data[i] == 0xFF:
            i += 1
        if i >= len(data):
            break
        marker = data[i]
        i += 1
        if marker in (0xD9, 0xDA):
            break
        if 0xD0 <= marker <= 0xD7 or marker == 0x01:
            continue
        if i + 1 >= len(data):
            break
        segment_length = (data[i] << 8) | data[i + 1]
        if segment_length < 2 or i + segment_length > len(data):
            break
        if marker in sof_markers and segment_length >= 7:
            height = (data[i + 3] << 8) | data[i + 4]
            width = (data[i + 5] << 8) | data[i + 6]
            return [width, height]
        i += segment_length
    return None

def check_home_performance_hints():
    home = ROOT / "index.html"
    html = home.read_text(encoding="utf-8")
    image_preloads = re.findall(
        r'<link\b(?=[^>]*\brel=["\']preload["\'])(?=[^>]*\bas=["\']image["\'])[^>]*\bhref=["\']([^"\']+)',
        html,
        flags=re.I,
    )
    if image_preloads != ["assets/optimized/p03-640.avif"]:
        ERRORS.append(f"index.html: expected only the responsive AVIF variant of the identified LCP image to be preloaded, found {image_preloads}")
    font_links = re.findall(r'<link\b[^>]*fonts\.googleapis\.com/css2[^>]*>', html, flags=re.I)
    font_preload = any('rel="preload"' in tag and 'as="style"' in tag for tag in font_links)
    font_async = any('rel="stylesheet"' in tag and 'media="print"' in tag and 'onload=' in tag for tag in font_links)
    if not (font_preload and font_async):
        ERRORS.append("index.html: Google Fonts stylesheet should be preloaded and applied asynchronously")
    if ".im picture{display:block;width:100%;height:100%}" not in (ROOT / "style.css").read_text(encoding="utf-8"):
        ERRORS.append("style.css: responsive picture elements must fill the existing .im image frame")
    if "<noscript><link" not in html or "fonts.googleapis.com/css2" not in html.split("<noscript>", 1)[-1].split("</noscript>", 1)[0]:
        ERRORS.append("index.html: Google Fonts noscript fallback is missing")
    if not re.search(r'<script\s+src=["\']app\.js["\']\s+defer(?:\s|>)', html, flags=re.I):
        ERRORS.append("index.html: app.js should use defer")

def check_responsive_hero_rotation():
    app_js = (ROOT / "app.js").read_text(encoding="utf-8")
    match = re.search(r"function swapHero\(element\) \{([\s\S]*?)\n\}", app_js, flags=re.S)
    if not match:
        ERRORS.append("app.js: swapHero function not found")
        return
    body = match.group(1)
    if "imageFrame.innerHTML = pic(w, true, false)" not in body:
        ERRORS.append("app.js: hero rotation must replace the complete responsive picture through pic()")
    if re.search(r"\bimg\.src\s*=\s*w\.s", body):
        ERRORS.append("app.js: hero rotation must not update only the JPEG fallback source")


def check_image_dimensions():
    app_js = ROOT / "app.js"
    match = re.search(r"const IMG_DIMENSIONS = (\[[^\n]+\]);", app_js.read_text(encoding="utf-8"))
    if not match:
        ERRORS.append("app.js: IMG_DIMENSIONS array not found")
        return
    try:
        declared = json.loads(match.group(1))
    except ValueError as exc:
        ERRORS.append(f"app.js: IMG_DIMENSIONS is not valid JSON: {exc}")
        return
    if len(declared) != 17:
        ERRORS.append(f"app.js: expected 17 image dimension entries, found {len(declared)}")
        return
    for index, expected in enumerate(declared, start=1):
        image = ROOT / f"p{index:02d}.jpg"
        if not image.exists():
            fail(image, "portfolio image is missing")
            continue
        actual = jpeg_dimensions(image)
        if actual is None:
            fail(image, "could not read JPEG intrinsic dimensions")
        elif actual != expected:
            fail(app_js, f"p{index:02d}.jpg dimensions are declared as {expected} but file is {actual}")


if not HTML_FILES:
    ERRORS.append("No HTML files found")

def check_inline_style_escapes_and_anchors():
    ids_by_file = {}
    links_by_file = {}
    for path in HTML_FILES:
        text = path.read_text(encoding="utf-8")
        for style_block in re.findall(r"<style\b[^>]*>([\s\S]*?)</style>", text, flags=re.I):
            if "\\n" in style_block:
                fail(path, "inline <style> contains literal \\n escape sequence")
        parser = SiteParser(path)
        parser.feed(text)
        parser.close()
        ids_by_file[path.resolve()] = parser.ids
        links_by_file[path.resolve()] = parser.links
    # Also check JS-rendered deep links pointing to local HTML pages with fragments.
    app_js = (ROOT / "app.js").read_text(encoding="utf-8")
    js_links = re.findall(r'href="(/[^"#]+#[^"]+)"', app_js)
    links_by_file[(ROOT / "app.js").resolve()] = js_links
    home_path = (ROOT / "index.html").resolve()
    spa_routes = {"home", "work", "services", "book", "about"}
    for source, links in links_by_file.items():
        for raw in links:
            parsed = urlparse(raw)
            if parsed.scheme or parsed.netloc or not parsed.path or not parsed.fragment:
                continue
            path_text = unquote(parsed.path)
            target = (ROOT / path_text.lstrip("/")) if path_text.startswith("/") else (source.parent / path_text)
            target = target.resolve()
            if target.is_dir():
                target = (target / "index.html").resolve()
            if target == home_path and parsed.fragment in spa_routes:
                continue
            if target in ids_by_file and parsed.fragment not in ids_by_file[target]:
                ERRORS.append(f"{source.relative_to(ROOT)}: broken fragment link {raw} (#{parsed.fragment} missing in {target.relative_to(ROOT)})")

check_home_performance_hints()
check_responsive_hero_rotation()
check_image_dimensions()
check_inline_style_escapes_and_anchors()

sitemap = ROOT / "sitemap.xml"
robots = ROOT / "robots.txt"
if not sitemap.exists():
    ERRORS.append("sitemap.xml is missing")
else:
    text = sitemap.read_text(encoding="utf-8")
    url_blocks = re.findall(r"<url\b[^>]*>([\s\S]*?)</url>", text, flags=re.I)
    locations = re.findall(r"<loc>\s*(.*?)\s*</loc>", text, flags=re.I | re.S)
    if not locations:
        ERRORS.append("sitemap.xml contains no loc entries")
    for block in url_blocks:
        loc_match = re.search(r"<loc>\s*(.*?)\s*</loc>", block, flags=re.I | re.S)
        if loc_match and not re.search(r"<lastmod>\s*\d{4}-\d{2}-\d{2}\s*</lastmod>", block, flags=re.I):
            WARNINGS.append(f"sitemap.xml missing <lastmod> for {loc_match.group(1).strip()}")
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
