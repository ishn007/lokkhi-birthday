"""Quick check of the whole site. Run from the project folder: python3 tests/smoke.py
Needs once: pip3 install playwright && python3 -m playwright install chromium"""
import functools
import http.server
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PHONE = dict(viewport={"width": 393, "height": 852}, is_mobile=True, has_touch=True)
DESKTOP = dict(viewport={"width": 1280, "height": 720})
problems = []


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(name, ok, detail=""):
    print(("ok    " if ok else "WRONG ") + name + ("" if ok else f"  {detail}"))
    if not ok:
        problems.append(name)


def pass_welcome(page, label):
    """Tap the welcome screen, if there is one, and wait until it has gone."""
    if page.locator("#welcome").count():
        page.click("#welcome")
        page.wait_for_timeout(1000)
        check(f"{label}: welcome screen opens the intro", page.locator("#welcome").count() == 0)


def visit(browser, size, label, url):
    page = browser.new_context(**size).new_page()
    errors, missing = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: missing.append(r.url) if r.url.startswith(url) and r.status >= 400 else None)

    page.goto(url, wait_until="domcontentloaded")
    page.wait_for_timeout(500)
    if not errors:
        pass_welcome(page, label)
    if not errors and page.evaluate("U.locked()"):
        page.click("#openGift")
        page.evaluate("App.go(3)")
        check(f"{label}: gift stays locked before the date", page.evaluate("App.index") == -1)

    page.goto("about:blank")
    page.goto(url + "#preview", wait_until="domcontentloaded")
    page.wait_for_timeout(500)
    if errors:
        check(f"{label}: no script errors", False, errors)
        return
    pass_welcome(page, f"{label} preview")
    page.click("#openGift")
    for i in range(page.evaluate("SCENES.length - 1")):
        page.evaluate(f"App.go({i})")
        page.wait_for_timeout(700)
        name = page.evaluate("document.querySelector('.scene.active').dataset.id")
        sideways = page.evaluate("document.querySelector('.scene.active .sc-in').scrollWidth > innerWidth")
        strange = page.evaluate("/undefined|NaN|Invalid Date/.test(document.querySelector('.scene.active').innerText)")
        check(f"{label}: {name}", page.evaluate("App.index") == i and not sideways and not strange)
    boxes = page.evaluate("[...document.querySelectorAll('img.is-ph')].length")
    check(f"{label}: every photo found", boxes == 0, f"{boxes} placeholder(s)")
    check(f"{label}: no missing files", not missing, missing)
    check(f"{label}: no script errors", not errors, errors)


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch()
    for size, label in ((PHONE, "phone"), (DESKTOP, "desktop")):
        visit(browser, size, label, f"http://127.0.0.1:{server.server_port}/")
    browser.close()

print("\nALL OK" if not problems else f"\n{len(problems)} PROBLEM(S): " + ", ".join(problems))
sys.exit(1 if problems else 0)
