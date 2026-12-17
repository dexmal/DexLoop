#!/usr/bin/env python3
"""Serve only site/; optionally emulate a GitHub Pages project subpath."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit


class SiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, base_path="/", **kwargs):
        self.base_path = base_path
        super().__init__(*args, **kwargs)

    def rewrite_path(self):
        parsed = urlsplit(self.path)
        if self.base_path != "/" and parsed.path == self.base_path.rstrip("/"):
            self.send_response(308)
            self.send_header(
                "Location",
                urlunsplit(("", "", self.base_path, parsed.query, "")),
            )
            self.end_headers()
            return False
        if not parsed.path.startswith(self.base_path):
            self.send_error(404)
            return False
        self.path = urlunsplit(
            ("", "", "/" + parsed.path[len(self.base_path):], parsed.query, "")
        )
        return True

    def do_GET(self):
        if self.rewrite_path():
            super().do_GET()

    def do_HEAD(self):
        if self.rewrite_path():
            super().do_HEAD()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8793)
    parser.add_argument("--base", default="/")
    args = parser.parse_args()
    base = "/" + args.base.strip("/") + "/" if args.base.strip("/") else "/"
    site = Path(__file__).resolve().parents[1] / "site"
    handler = partial(SiteHandler, directory=str(site), base_path=base)
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Ark project preview: http://{args.host}:{server.server_port}{base}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
