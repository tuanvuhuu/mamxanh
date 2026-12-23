"""Local static server with Vercel-style clean URLs for the cloned RMON OS site."""
import http.server
import mimetypes
import os
import socketserver
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent / "public"
PORT = int(os.environ.get("PORT", "8080"))

mimetypes.add_type("application/manifest+json", ".webmanifest")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff", ".woff")
mimetypes.add_type("font/woff2", ".woff2")


class CleanUrlHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path: str) -> str:
        clean_path = unquote(path.split("?", 1)[0].split("#", 1)[0])
        rel = clean_path.lstrip("/")
        if not rel:
            return str(ROOT / "index.html")
        target = ROOT / rel
        if target.exists():
            return str(target)
        html_target = ROOT / f"{rel}.html"
        if html_target.exists():
            return str(html_target)
        return str(target)


if __name__ == "__main__":
    with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), CleanUrlHandler) as httpd:
        print(f"Serving RMON OS clone at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
