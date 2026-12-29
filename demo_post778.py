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
        with open(os.path.join(root, "post778_live.html"), encoding="utf-8") as f:
            live = f.read()
        assert 'name="robots" content="noindex' in live
        write(LIVE_HERE, live)
    if not POST778_DEMO:
        return
    with open(os.path.join(root, "demo_post778.html"), encoding="utf-8") as f:
        doc = f.read()
    assert 'name="robots" content="noindex' in doc
    write(HERE, doc)
