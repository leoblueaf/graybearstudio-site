"""Post 778 hub: an unlisted prototype of a veterans post web app (David, 14 Nov 2026), for his father's post in Trenton, IL.

Standalone page (no studio header or footer) at /demo/post778/. noindex, not in the sitemap, linked from nowhere,
sample data only. Source page: demo_post778.html. To take it down: set POST778_DEMO = False.
"""
POST778_DEMO = True
HERE = "demo/post778"
# Live members site (Firebase project post-778, created 29 Dec 2026). Temporary address until the post has its own domain.
POST778_LIVE = True
LIVE_HERE = "post778"


def build(page, write, href, accent_css, root):
    import os
    if POST778_LIVE:
        # The live site moved to https://alpost778.com (repo leoblueaf/alpost778-site) on 29 Dec 2026.
        # This old address now only forwards there.
        write(LIVE_HERE, """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<meta http-equiv="refresh" content="0; url=https://alpost778.com/"><link rel="canonical" href="https://alpost778.com/"><title>Stahl Post 778 has moved</title>
<script>location.replace("https://alpost778.com/" + location.hash);</script></head>
<body style="font-family:system-ui,sans-serif;padding:2rem"><p>Stahl Post 778 has moved to <a href="https://alpost778.com/">alpost778.com</a>.</p></body></html>""")
    if not POST778_DEMO:
        return
    with open(os.path.join(root, "demo_post778.html"), encoding="utf-8") as f:
        doc = f.read()
    assert 'name="robots" content="noindex' in doc
    write(HERE, doc)
