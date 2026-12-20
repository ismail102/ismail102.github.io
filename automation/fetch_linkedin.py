"""
fetch_linkedin.py  [DEPRECATED]
---------------------------------
This script required a LinkedIn email + password, which is not available
when logging in via Google OAuth.

Use automation/add_post.py instead — no authentication required.
"""

import sys

print(
    "ERROR: fetch_linkedin.py is deprecated.\n"
    "       Run  automation/add_post.py  to add posts manually.",
    file=sys.stderr,
)
sys.exit(1)
