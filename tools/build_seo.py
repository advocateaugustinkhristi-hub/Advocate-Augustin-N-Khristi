#!/usr/bin/env python3
"""Builds crawlable pages for search engines: blog/<id>.html, blog/index.html, sitemap.xml.
Only posts whose date is today (India time) or earlier are published, same rule as the website."""
import json, re, html, os, datetime
SITE = "https://advocateaugustinkhristi.in"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, "data.json"), encoding="utf-8"))
ist = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
today = datetime.datetime.now(ist).strftime("%Y-%m-%d")
posts = [p for p in d["posts"] if p["date"] <= today]
posts.sort(key=lambda p: (not str(p.get("pin")).lower() == "true", ), reverse=False)
posts.sort(key=lambda p: p["date"], reverse=True)
E = html.escape
c = d.get("contact", {})

def inline(t):
    t = E(t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"\*(.+?)\*", r"<em>\1</em>", t)
    return t

def body_html(text):
    out, lst, kind = [], [], None
    def flush():
        nonlocal lst, kind
        if lst:
            out.append("<%s>%s</%s>" % (kind, "".join("<li>%s</li>" % inline(x) for x in lst), kind)); lst = []; kind = None
    para = []
    def fp():
        nonlocal para
        if para: out.append("<p>%s</p>" % inline(" ".join(para))); para = []
    for line in text.split("\n"):
        s = line.strip()
        if not s: fp(); flush(); continue
        m = re.match(r"^(#{2,3}) (.+)", s)
        if m: fp(); flush(); out.append("<h%d>%s</h%d>" % (len(m.group(1)), inline(m.group(2)), len(m.group(1)))); continue
        m = re.match(r"^- (.+)", s)
        if m:
            fp()
            if kind != "ul": flush(); kind = "ul"
            lst.append(m.group(1)); continue
        m = re.match(r"^\d+\. (.+)", s)
        if m:
            fp()
            if kind != "ol": flush(); kind = "ol"
            lst.append(m.group(1)); continue
        flush(); para.append(s)
    fp(); flush()
    return "\n".join(out)

CSS = """:root{--bg:#fff;--ink:#16222f;--mute:#5a6b7d;--accent:#1d4e89;--line:#d9e1ea;--box:#f3f6fa}
@media (prefers-color-scheme:dark){:root{--bg:#0f1b2b;--ink:#e8eef5;--mute:#9fb0c3;--accent:#8fbaf0;--line:#2a3d55;--box:#16273c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.7 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.w{max-width:720px;margin:0 auto;padding:20px 18px 60px}a{color:var(--accent)}
header{border-bottom:1px solid var(--line);padding:14px 0;margin-bottom:20px;font-weight:700}header a{text-decoration:none;color:var(--ink)}
.note{background:var(--box);border:1px solid var(--line);border-radius:8px;padding:12px 14px;font-size:14.5px;line-height:1.55;color:var(--mute)}
h1{font-size:1.9rem;line-height:1.2;margin:.8em 0 .3em}h2{font-size:1.3rem;margin:1.6em 0 .4em}.meta{color:var(--mute);font-size:14px}
li{margin:.3em 0}footer{margin-top:40px;padding-top:16px;border-top:1px solid var(--line);font-size:14px;color:var(--mute)}
.more li{margin:.5em 0}"""
NOTE = ('<p class="note"><strong>Information only.</strong> The Bar Council of India does not permit an advocate to advertise or solicit work through a website. '
        'This page is general information, not legal advice, and no advocate-client relationship is created by reading it. Rules change, so check the latest notification before acting.</p>')

def page(title, desc, canon, inner, ld=None, extra_head=""):
    j = ('<script type="application/ld+json">%s</script>' % json.dumps(ld, ensure_ascii=False)) if ld else ""
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      '<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s">'
      '<meta property="og:type" content="article"><meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s"><meta property="og:site_name" content="Advocate Augustin N Khristi">'
      '<meta name="twitter:card" content="summary"><style>%s</style>%s%s</head><body><div class="w">'
      '<header><a href="%s/">Advocate Augustin N Khristi</a></header>%s</div></body></html>') % (E(title), E(desc, True), canon, E(title, True), E(desc, True), canon, CSS, extra_head, j, SITE, inner)

def footer():
    return ('<footer><p><strong>Advocate Augustin N Khristi</strong>, Vadodara, Gujarat. Enrolment No. %s.<br>'
            'Phone %s | <a href="mailto:%s">%s</a> | <a href="%s/">advocateaugustinkhristi.in</a></p></footer>') % (
            E(c.get("enrol", "")), E(c.get("phone", "")), E(c.get("email", "")), E(c.get("email", "")), SITE)

os.makedirs(os.path.join(ROOT, "blog"), exist_ok=True)
for p in posts:
    desc = p.get("excerpt") or re.sub(r"\s+", " ", re.sub(r"[#*]", "", p["body"]))[:155]
    url = "%s/blog/%s.html" % (SITE, p["id"])
    others = [q for q in posts if q["id"] != p["id"]][:8]
    more = "<h2>More notes</h2><ul class=\"more\">%s</ul><p><a href=\"%s/blog/\">All notes</a> | <a href=\"%s/#post-%s\">Read this on the full website</a></p>" % (
        "".join('<li><a href="%s.html">%s</a></li>' % (q["id"], E(q["title"])) for q in others), SITE, SITE, p["id"])
    inner = "%s<h1>%s</h1><p class=\"meta\">%s | %s | By Advocate Augustin N Khristi</p>%s%s%s" % (
        NOTE, E(p["title"]), E(p.get("cat", "")), datetime.datetime.strptime(p["date"], "%Y-%m-%d").strftime("%d %B %Y"), body_html(p["body"]), more, footer())
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": p["title"], "description": desc, "datePublished": p["date"], "dateModified": p["date"],
          "mainEntityOfPage": url, "author": {"@type": "Person", "name": "Augustin N Khristi", "jobTitle": "Advocate", "url": SITE + "/"},
          "publisher": {"@type": "Person", "name": "Augustin N Khristi"}, "inLanguage": "en-IN"}
    open(os.path.join(ROOT, "blog", p["id"] + ".html"), "w", encoding="utf-8").write(
        page(p["title"] + " | Advocate Augustin N Khristi", desc, url, inner, ld))

lst = "".join('<li><a href="%s.html">%s</a> <span class="meta">(%s)</span></li>' % (p["id"], E(p["title"]), p["date"]) for p in posts)
idx = '%s<h1>Notes on customs, foreign trade, company and intellectual property law</h1><ul class="more">%s</ul><p><a href="%s/">Open the full website</a></p>%s' % (NOTE, lst, SITE, footer())
open(os.path.join(ROOT, "blog", "index.html"), "w", encoding="utf-8").write(
    page("Notes on customs and trade law | Advocate Augustin N Khristi", "Plain-language notes on customs, foreign trade policy, FTAs, company law and intellectual property, by Advocate Augustin N Khristi, Vadodara.", SITE + "/blog/", idx))

urls = [(SITE + "/", today), (SITE + "/blog/", today)] + [("%s/blog/%s.html" % (SITE, p["id"]), p["date"]) for p in posts]
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n' % "\n".join(
        "<url><loc>%s</loc><lastmod>%s</lastmod></url>" % (u, m) for u, m in urls))
print("built", len(posts), "posts for", today)
