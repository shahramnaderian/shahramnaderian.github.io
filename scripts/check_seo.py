#!/usr/bin/env python3
"""Dependency-free SEO sanity checks for the GitHub Pages site."""
from html.parser import HTMLParser
from pathlib import Path
import json
import sys
import xml.etree.ElementTree as ET

BASE = "https://shahramnaderian.github.io"
PAGES = {
    "index.html": {"canonical": BASE + "/", "schema": "Person"},
    "mohandes-yar/index.html": {"canonical": BASE + "/mohandes-yar/", "schema": "WebApplication"},
}

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonicals = []
        self.title_parts = []
        self.h1_count = 0
        self.lang = None
        self.direction = None
        self.jsonld = []
        self._title = False
        self._jsonld = False
        self._jsonld_parts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
            self.direction = attrs.get("dir")
        elif tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key:
                self.meta[key.lower()] = attrs.get("content", "")
        elif tag == "link" and attrs.get("rel", "").lower() == "canonical":
            self.canonicals.append(attrs.get("href", ""))
        elif tag == "title":
            self._title = True
        elif tag == "h1":
            self.h1_count += 1
        elif tag == "script" and attrs.get("type") == "application/ld+json":
            self._jsonld = True
            self._jsonld_parts = []

    def handle_data(self, data):
        if self._title:
            self.title_parts.append(data)
        if self._jsonld:
            self._jsonld_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "title":
            self._title = False
        elif tag == "script" and self._jsonld:
            self.jsonld.append("".join(self._jsonld_parts))
            self._jsonld = False
            self._jsonld_parts = []

def fail(message):
    print("ERROR:", message)
    sys.exit(1)

canonicals = []
for filename, expected in PAGES.items():
    path = Path(filename)
    if not path.is_file():
        fail(f"Missing page: {filename}")
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8"))
    title = "".join(parser.title_parts).strip()
    description = parser.meta.get("description", "").strip()
    robots = parser.meta.get("robots", "").lower()
    if not title:
        fail(f"{filename}: missing title")
    if len(description) < 50:
        fail(f"{filename}: missing or too-short meta description")
    if parser.canonicals != [expected["canonical"]]:
        fail(f"{filename}: canonical must be exactly {expected['canonical']}")
    if "index" not in robots or "noindex" in robots:
        fail(f"{filename}: page is not explicitly indexable")
    if parser.h1_count != 1:
        fail(f"{filename}: expected exactly one H1, found {parser.h1_count}")
    if not parser.lang or not parser.direction:
        fail(f"{filename}: html lang/dir attributes are required")
    if not parser.meta.get("og:title") or not parser.meta.get("og:description"):
        fail(f"{filename}: Open Graph title/description missing")
    if not parser.jsonld:
        fail(f"{filename}: JSON-LD structured data missing")
    found_types = []
    for raw in parser.jsonld:
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            fail(f"{filename}: invalid JSON-LD: {exc}")
        if isinstance(data, dict):
            found_types.append(data.get("@type"))
    if expected["schema"] not in found_types:
        fail(f"{filename}: expected JSON-LD type {expected['schema']}")
    canonicals.extend(parser.canonicals)
    print(f"PASS {filename}: title, description, canonical, indexability, H1, social metadata, JSON-LD")

sitemap = Path("sitemap.xml")
if not sitemap.is_file():
    fail("Missing sitemap.xml")
try:
    root = ET.parse(sitemap).getroot()
except ET.ParseError as exc:
    fail(f"Invalid sitemap.xml: {exc}")
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
locations = [node.text.strip() for node in root.findall("sm:url/sm:loc", ns) if node.text]
if set(locations) != set(canonicals):
    fail("sitemap.xml URLs must match the canonical URLs of the audited pages")
robots_text = Path("robots.txt").read_text(encoding="utf-8")
if BASE + "/sitemap.xml" not in robots_text:
    fail("robots.txt does not reference the sitemap")
print("PASS sitemap.xml and robots.txt")
