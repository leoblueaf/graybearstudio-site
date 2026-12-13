"""Beyond Sense prototype rooms: D, the butterfly effect (/) and B, the quantum room (/quantum/) (unlisted, noindex, out of the sitemap).

Prototype for the AWS Amplify Your Ideas entry (13 Dec 2026). Published at
/demo/beyond-sense/ so David can try it on his phone. Pure client-side: no data
is collected or sent. The competition version will be deployed on AWS Amplify.
To take it down: set BEYOND_SENSE_DEMO = False.
"""
import os
import shutil

BEYOND_SENSE_DEMO = True


def build(page, write, href, accent_css, root):
    if not BEYOND_SENSE_DEMO:
        return
    out = os.path.join(root, "dist", "demo", "beyond-sense")
    shutil.copytree(os.path.join(root, "demo_beyondsense"), out, dirs_exist_ok=True)
