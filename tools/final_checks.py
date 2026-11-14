#!/usr/bin/env python3
"""Final checks across all pages: tag balance, one H1 per page, unique titles/descriptions,
required head tags, image attributes, internal link + anchor integrity, sitemap/robots."""
import re, os, sys, collections
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

PAGES = sorted(f for f in os.listdir(".") if f.endswith(".html"))
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr","param"}

errors, warnings = [], []

class BalanceChecker(HTMLParser):
    def __init__(self, page):
        super().__init__(convert_charrefs=False)
        self.page, self.stack, self.imgs, self.ids = page, [], [], []
        self.dup_attrs = []
    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append((tag, self.getpos()))
        d = [k for k, _ in attrs]
        if len(d) != len(set(d)):
            self.dup_attrs.append((self.getpos(), tag, d))
        ad = dict(attrs)
        if tag == "img":
            self.imgs.append((self.getpos(), ad))
        if ad.get("id"):
            self.ids.append(ad["id"])
    def handle_startendtag(self, tag, attrs):
        d = [k for k, _ in attrs]
        if len(d) != len(set(d)):
            self.dup_attrs.append((self.getpos(), tag, d))
        ad = dict(attrs)
        if tag == "img":
            self.imgs.append((self.getpos(), ad))
        if ad.get("id"):
            self.ids.append(ad["id"])
    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            errors.append(f"{self.page}: closing </{tag}> at {self.getpos()} with empty stack")
            return
        if self.stack[-1][0] == tag:
            self.stack.pop()
        else:
            # search down the stack (mismatch)
            names = [t for t, _ in self.stack]
            if tag in names:
                while self.stack and self.stack[-1][0] != tag:
                    t, pos = self.stack.pop()
                    errors.append(f"{self.page}: <{t}> opened at {pos} never closed (closed by </{tag}> at {self.getpos()})")
                self.stack.pop()
            else:
                errors.append(f"{self.page}: stray closing </{tag}> at {self.getpos()} (top of stack: {self.stack[-1]})")

titles, descs = {}, {}
all_ids_per_page = {}
refs = []  # (page, refstring)
jsonld_counts = {}

for page in PAGES:
    src = open(page).read()
    p = BalanceChecker(page)
    p.feed(src)
    p.close()
    for t, pos in p.stack:
        errors.append(f"{page}: <{t}> opened at {pos} never closed at EOF")
    for pos, tag, d in p.dup_attrs:
        errors.append(f"{page}: duplicate attributes {d} on <{tag}> at {pos}")
    dup = [i for i, c in collections.Counter(p.ids).items() if c > 1]
    if dup:
        errors.append(f"{page}: duplicate IDs {dup}")
    all_ids_per_page[page] = set(p.ids)

    # collect refs (href, src, srcset, preload href, url() in inline styles)
    for m in re.findall(r'(?:href|src)="([^"]+)"', src):
        refs.append((page, m))
    for m in re.findall(r'srcset="([^"]+)"', src):
        for part in m.split(","):
            refs.append((page, part.strip().split(" ")[0]))
    for m in re.findall(r'url\((?:&#39;|\'|")?([^\'")]+)', src):
        refs.append((page, m))

    # titles / descriptions / headings
    t = re.search(r"<title>(.*?)</title>", src, re.S)
    d = re.search(r'<meta name="description" content="([^"]*)"', src)
    h1s = re.findall(r"<h1[\s>]", src)
    titles[page] = t.group(1).strip() if t else None
    descs[page] = d.group(1).strip() if d else None
    if not t: errors.append(f"{page}: missing <title>")
    if not d: errors.append(f"{page}: missing meta description")
    if len(h1s) != 1: errors.append(f"{page}: {len(h1s)} <h1> elements (expected 1)")

    # required tags
    for token, label in [
        ('rel="canonical"', "canonical"),
        ('property="og:title"', "og:title"),
        ('property="og:image"', "og:image"),
        ('name="twitter:card"', "twitter:card"),
        ('name="theme-color"', "theme-color"),
        ('rel="apple-touch-icon"', "apple-touch-icon"),
        ('googletagmanager.com/gtm.js', "GTM head snippet"),
        ('googletagmanager.com/ns.html', "GTM noscript"),
        ('class="skip-link"', "skip link"),
        ('<main id="main">', "main#main"),
        ('name="google-site-verification"', "GSC verification meta"),
    ]:
        if token not in src:
            errors.append(f"{page}: missing {label}")

    if page == "404.html":
        if 'noindex' not in src:
            errors.append("404.html: missing noindex")
    else:
        if 'content="index,follow"' not in src:
            errors.append(f"{page}: missing robots index,follow")

    # images: width/height required; below-fold should be lazy
    for pos, ad in p.imgs:
        if not ad.get("width") or not ad.get("height"):
            errors.append(f"{page}: <img> at {pos} ({ad.get('src','?')}) missing width/height")
        if not ad.get("alt") and not ad.get("aria-hidden"):
            errors.append(f"{page}: <img> at {pos} ({ad.get('src','?')}) missing alt")

    # JSON-LD parse check
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', src, re.S):
        import json
        try:
            json.loads(block)
        except Exception as e:
            errors.append(f"{page}: invalid JSON-LD: {e}")
        jsonld_counts[page] = jsonld_counts.get(page, 0) + 1

# unique titles/descs
for name, table in [("title", titles), ("description", descs)]:
    seen = {}
    for page, val in table.items():
        if val in seen:
            errors.append(f"DUPLICATE {name}: '{val[:50]}' in both {seen[val]} and {page}")
        seen[val] = page

# ref integrity
broken = 0
for page, ref in refs:
    if ref.startswith(("http", "mailto:", "tel:", "data:", "//")):
        continue
    path = ref.split("?")[0].split("#")[0]
    if not path:
        continue
    # root-absolute refs (404.html) resolve against the site root = repo root
    if not os.path.exists(path) and not os.path.exists(path.lstrip("/")):
        errors.append(f"BROKEN REF: {page} -> {ref}")
        broken += 1
    if path.endswith((".webp", ".jpg", ".png", ".woff2", ".svg", ".ico")) and path not in [
        "assets/img/truck.webp", "assets/img/truck.jpg"]:
        pass

# anchors (same-page and cross-page)
anchor_targets = set()
for page, ref in refs:
    if "#" in ref:
        target_page, frag = (ref.split("#")[0], ref.split("#")[1]) if "#" in ref and ref.split("#")[0] else (page, ref.split("#")[1])
        target_page = target_page.lstrip("/")  # root-absolute links (404.html)
        if target_page.endswith(".html"):
            anchor_targets.add((target_page, frag))
for tp, frag in sorted(anchor_targets):
    if tp in all_ids_per_page and frag and frag not in all_ids_per_page[tp]:
        errors.append(f"BROKEN ANCHOR: {tp}#{frag}")

# sitemap + robots
sm = open("sitemap.xml").read()
for page in PAGES:
    if page == "404.html":
        if f"/{page}" in sm:
            errors.append("sitemap.xml should not list 404.html")
        continue
    if f"/{page}" not in sm and page != "index.html":
        errors.append(f"sitemap.xml missing {page}")
if "/" not in sm:
    errors.append("sitemap.xml missing homepage")
rb = open("robots.txt").read()
if "sitemap.xml" not in rb or "Disallow" not in rb.replace("User-agent","") and "Allow: /" not in rb:
    if "Allow: /" not in rb:
        errors.append("robots.txt missing 'Allow: /'")
if "Sitemap:" not in rb:
    errors.append("robots.txt missing Sitemap line")

print(f"Pages checked: {len(PAGES)}")
print(f"Internal references checked: {len(refs)}, broken: {broken}")
print(f"JSON-LD blocks: {sum(jsonld_counts.values())} across {len(jsonld_counts)} pages")
print(f"Title lengths: " + ", ".join(f"{p.split('.')[0][:14]}={len(t) if t else '?'}" for p, t in sorted(titles.items())))
print(f"Desc lengths:  " + ", ".join(f"{p.split('.')[0][:14]}={len(d) if d else '?'}" for p, d in sorted(descs.items())))
print()
if errors:
    print(f"ERRORS ({len(errors)}):")
    for e in errors:
        print("  ✗", e)
    sys.exit(1)
print("ALL CHECKS PASSED ✓")
