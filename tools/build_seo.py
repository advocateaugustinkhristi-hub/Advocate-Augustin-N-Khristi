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
idx = '%s<h1>Notes on customs, foreign trade, company and intellectual property law</h1><ul class="more">%s</ul><p><a href="%s/schemes/">All schemes and topics explained</a> | <a href="%s/guides/">Practical guides</a> | <a href="%s/">Open the full website</a></p>%s' % (NOTE, lst, SITE, SITE, SITE, footer())
open(os.path.join(ROOT, "blog", "index.html"), "w", encoding="utf-8").write(
    page("Notes on customs and trade law | Advocate Augustin N Khristi", "Plain-language notes on customs, foreign trade policy, FTAs, company law and intellectual property, by Advocate Augustin N Khristi, Vadodara.", SITE + "/blog/", idx))

# ---------- scheme and topic pages (vetted summary only: what it is, benefits, legal basis) ----------
SCH = json.load(open(os.path.join(ROOT, "tools", "schemes.json"), encoding="utf-8"))
TITLE = {"Asia": "India's free trade agreements with Asian countries", "South Asia and developing world": "India's trade agreements with South Asia and developing countries",
         "Gulf, Africa and Oceania": "India's trade agreements with the Gulf, Africa and Oceania", "UK, EFTA and EU": "India's trade agreements with the UK, EFTA and the EU",
         "Americas and talks": "India's trade agreements and talks in the Americas", "All agreements at a glance": "India's free trade agreements at a glance",
         "LLP or company?": "LLP or private limited company: which to choose", "Who owns the IP?": "Who owns the IP: employer, contractor or creator",
         "Design": "Design registration in India", "Trademark": "Trademark registration in India", "Copyright": "Copyright registration in India", "Patent": "Patent registration in India",
         "Appeals": "Customs appeals: Commissioner (Appeals), CESTAT and beyond", "SEZ": "Special Economic Zones (SEZ) in India", "100% EOU": "100% Export Oriented Unit (EOU) scheme",
         "Customs refund": "Customs refund under section 27", "Show cause notice": "Customs show cause notice: what to do", "Advance ruling": "Customs advance ruling",
         "Directors and DIN": "Directors and DIN under the Companies Act", "Annual compliance": "Annual compliance for companies and LLPs", "Arbitration": "Arbitration in India", "Legal notice": "Legal notice in India", "Business agreements": "Business agreements: key points"}
def slug(x): return re.sub(r"[^a-z0-9]+", "-", x.lower()).strip("-")
os.makedirs(os.path.join(ROOT, "schemes"), exist_ok=True)
live_ids = {p["id"] for p in posts}
spages = []
for it in SCH:
    sl = slug(it["label"]); ttl = TITLE.get(it["label"], it["label"] + " explained"); spages.append((sl, ttl, it))
for sl, ttl, it in spages:
    url = "%s/schemes/%s.html" % (SITE, sl)
    desc = re.sub(r"\s+", " ", it["what"])[:155]
    rel = "".join('<li><a href="%s.html">%s</a></li>' % (s2, E(t2)) for s2, t2, i2 in spages if i2["cat"] == it["cat"] and s2 != sl)
    if it["label"] == "MOOWR":
        import sys; sys.path.insert(0, os.path.join(ROOT, "tools")); from guides_data import G
        rel = "".join('<li><a href="../guides/%s.html">%s</a></li>' % (g_[0], E(g_[1])) for g_ in G if g_[2] == "MOOWR scheme") + rel
    postlink = ('<p><a href="../blog/%s.html">Read the full note on this topic</a></p>' % it["post"]) if it.get("post") in live_ids else ""
    inner = ('%s<p class="meta">%s</p><h1>%s</h1><h2>What is it?</h2><p>%s</p><h2>%s</h2><ul>%s</ul><h2>Legal basis</h2><ul>%s</ul>%s'
             '<h2>Related topics</h2><ul class="more">%s</ul><p><a href="./">All schemes and topics</a> | <a href="../blog/">All notes</a> | <a href="%s/">Open the full website</a></p>%s') % (
             NOTE, E(it["cat"]), E(ttl), E(it["what"]), E(it.get("hh") or "Benefits"), "".join("<li>%s</li>" % E(b) for b in it["ben"]),
             "".join("<li>%s</li>" % E(b) for b in it["law"]), postlink, rel, SITE, footer())
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": ttl, "description": desc, "datePublished": "2026-12-29", "dateModified": today,
          "mainEntityOfPage": url, "author": {"@type": "Person", "name": "Augustin N Khristi", "jobTitle": "Advocate", "url": SITE + "/"}, "inLanguage": "en-IN"}
    open(os.path.join(ROOT, "schemes", sl + ".html"), "w", encoding="utf-8").write(page(ttl + " | Advocate Augustin N Khristi", desc, url, inner, ld))
cats = []
for sl, ttl, it in spages:
    if it["cat"] not in cats: cats.append(it["cat"])
body = "".join("<h2>%s</h2><ul class=\"more\">%s</ul>" % (E(c_), "".join('<li><a href="%s.html">%s</a></li>' % (s2, E(t2)) for s2, t2, i2 in spages if i2["cat"] == c_)) for c_ in cats)
open(os.path.join(ROOT, "schemes", "index.html"), "w", encoding="utf-8").write(page(
    "Customs, trade, company and IP schemes explained | Advocate Augustin N Khristi",
    "Short explanations of customs and foreign trade schemes, free trade agreements, company law, intellectual property and labour laws, with benefits and legal basis.",
    SITE + "/schemes/", "%s<h1>Schemes and topics explained</h1>%s<p><a href=\"../guides/\">Practical guides</a> | <a href=\"../blog/\">All notes</a> | <a href=\"%s/\">Open the full website</a></p>%s" % (NOTE, body, SITE, footer())))
SURLS = [(SITE + "/schemes/", today)] + [("%s/schemes/%s.html" % (SITE, sl), today) for sl, t, i in spages]

# ---------- practical guides (plain-language how-to pages) ----------
import sys
sys.path.insert(0, os.path.join(ROOT, "tools"))
from guides_data import G
os.makedirs(os.path.join(ROOT, "guides"), exist_ok=True)
def sec(h, k, items):
    if k == "l": return "<h2>%s</h2><ul>%s</ul>" % (E(h), "".join('<li><a href="%s">%s</a></li>' % (E(u), E(t)) for t, u in items))
    if k == "p": return "<h2>%s</h2>%s" % (E(h), "".join("<p>%s</p>" % E(x) for x in items))
    tag = "ul" if k == "ul" else "ol"
    return "<h2>%s</h2><%s>%s</%s>" % (E(h), tag, "".join("<li>%s</li>" % E(x) for x in items), tag)
for sl, ttl, cat, intro, secs in G:
    url = "%s/guides/%s.html" % (SITE, sl)
    inner = "%s<p class=\"meta\">%s</p><h1>%s</h1><p>%s</p>%s<p><a href=\"./\">All guides</a> | <a href=\"../schemes/\">Schemes and topics</a> | <a href=\"../blog/\">All notes</a> | <a href=\"%s/\">Open the full website</a></p>%s" % (
        NOTE, E(cat), E(ttl), E(intro), "".join(sec(*x) for x in secs), SITE, footer())
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": ttl, "description": intro[:155], "datePublished": "2026-12-29", "dateModified": today,
          "mainEntityOfPage": url, "author": {"@type": "Person", "name": "Augustin N Khristi", "jobTitle": "Advocate", "url": SITE + "/"}, "inLanguage": "en-IN"}
    open(os.path.join(ROOT, "guides", sl + ".html"), "w", encoding="utf-8").write(page(ttl + " | Advocate Augustin N Khristi", intro[:155], url, inner, ld))
gcats = []
for g_ in G:
    if g_[2] not in gcats: gcats.append(g_[2])
gbody = "".join("<h2>%s</h2><ul class=\"more\">%s</ul>" % (E(c_), "".join('<li><a href="%s.html">%s</a></li>' % (g_[0], E(g_[1])) for g_ in G if g_[2] == c_)) for c_ in gcats)
open(os.path.join(ROOT, "guides", "index.html"), "w", encoding="utf-8").write(page(
    "Practical guides: company, trademark, labour and trade basics | Advocate Augustin N Khristi",
    "Plain-language how-to guides on company registration, trademarks, labour laws, import-export and common legal steps in India.",
    SITE + "/guides/", "%s<h1>Practical guides</h1>%s<p><a href=\"../schemes/\">Schemes and topics</a> | <a href=\"../blog/\">All notes</a> | <a href=\"%s/\">Open the full website</a></p>%s" % (NOTE, gbody, SITE, footer())))
SURLS += [(SITE + "/guides/", today)] + [("%s/guides/%s.html" % (SITE, g_[0]), today) for g_ in G]

urls = [(SITE + "/", today), (SITE + "/blog/", today)] + [("%s/blog/%s.html" % (SITE, p["id"]), p["date"]) for p in posts] + SURLS
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n' % "\n".join(
        "<url><loc>%s</loc><lastmod>%s</lastmod></url>" % (u, m) for u, m in urls))
print("built", len(posts), "posts for", today)
