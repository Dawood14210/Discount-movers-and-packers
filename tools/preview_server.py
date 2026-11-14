#!/usr/bin/env python3
"""Local preview server.

Same as `python3 -m http.server` but sends `Cache-Control: no-store` on every
response, so the browser never serves a stale stylesheet/HTML while you are
editing. (The plain http.server relies on heuristic caching and will happily
show hours-old CSS after a change.)

Usage:  python3 tools/preview_server.py [port]   (default 8080)
"""
import http.server
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT = os.path.join(os.path.dirname(__file__), "..")


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, *args):
        pass  # keep the preview quiet


os.chdir(ROOT)
with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), NoCacheHandler) as httpd:
    print(f"previewing {os.path.abspath(ROOT)} on http://localhost:{PORT} (no caching)")
    httpd.serve_forever()
