"""Run after node tools/build-pages.mjs with Python Playwright and Chromium installed.
Serve the checkout in memory. Skip heavy media and third-party services.
"""
import re
import shutil
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "http://portfolio.test"


def serve(route):
    url = urlsplit(route.request.url)
    if url.netloc != "portfolio.test" or route.request.resource_type in ("image", "media", "font"):
        return route.abort()
    path = (ROOT / unquote(url.path).lstrip("/")).resolve()
    if path.is_dir():
        path /= "index.html"
    if path.is_relative_to(ROOT) and path.is_file():
        return route.fulfill(path=path)
    route.abort()


def check(browser, width, language):
    page = browser.new_page(viewport={"width": width, "height": 850}, reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.add_init_script(f"if (window === window.top && location.origin === '{ORIGIN}') localStorage.setItem('lang', '{language}')")
    page.route("**/*", serve)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def load(path):
        page.goto(ORIGIN + path, wait_until="domcontentloaded")
        assert page.locator("html").get_attribute("lang").startswith(language)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), path
        assert page.evaluate("""() => {
            const arrows = [...document.querySelectorAll('.arrow-up-right path')];
            return arrows.length > 1 && arrows.every(a => a.getAttribute('d') === arrows[0].getAttribute('d'));
        }"""), path
        assert not errors, (path, errors)

    def activate(selector):
        page.locator(selector).first.evaluate("el => el.click()")

    paths = re.findall(r"work(/p/[^<]+)", (ROOT / "sitemap.xml").read_text())
    assert paths
    cases = 0
    for path in paths:
        load(path)
        page.locator(".case-title, .cb-brand").first.wait_for()
        for item in page.locator(".sub[data-slug]").all():
            slug = item.get_attribute("data-slug")
            item.locator(".sub-open").evaluate("el => el.click()")
            assert page.url.endswith("#" + slug)
            assert item.locator(".sub-body").is_visible()
            page.go_back()
            assert not item.locator(".sub-body").is_visible()
            cases += 1

    load("/p/logofolio/")
    assert page.locator(".identity-links a").count() == 3
    activate(".identity-links a")
    assert page.url.endswith("/p/globo/#globoplay")
    assert page.locator(".sub.open").is_visible()
    load("/p/globo/#rebranding")
    page.locator(".sub.open").wait_for()
    activate('.c-tr a[href="#work"]')
    activate('#index a[href="/p/seja-anti/"]')
    page.locator(".case-title").wait_for()
    load("/p/globo/#%ZZ")
    page.locator(".case-title").wait_for()
    load("/")
    activate(".explore")
    assert page.url.endswith("#selected")
    assert page.locator("#picks a").count() == 3
    for link in page.locator("#picks a").all():
        url = link.get_attribute("href")
        link.evaluate("el => el.click()")
        assert page.url.endswith(url)
        assert page.locator("#case > .project-footer a[href^='mailto:']").is_visible()
        page.go_back()
        assert page.url.endswith("#selected")
    for button in page.locator("#work-filters button").all():
        button.evaluate("el => el.click()")
        count = int(button.locator("sup").inner_text())
        assert count == page.locator("#index li:not([hidden])").count()
        assert count == page.locator("#grid .card:not([hidden])").count()
    activate('#work-filters [data-filter="branding"]')
    assert page.locator('#index a[href="/p/ramon-vasconcelos/"]').is_visible()
    activate('#work-filters [data-filter="film"]')
    assert page.locator('#index a[href="/p/fio/"]').is_visible()
    page.locator("#work").evaluate("el => el.scrollIntoView()")
    activate("#view-grid")
    page.locator('#grid a[href="/p/fio/"]').wait_for()
    page.wait_for_function("!document.body.classList.contains('cap-on')")
    assert page.locator("#grid .card:visible").count() == page.locator("#grid .card:not([hidden])").count()
    assert not errors, errors
    print(f"PASS {width}px {language} — {len(paths)} projects, {cases} cases, history, filters and grid")
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        check(browser, 390, "pt")
        check(browser, 1440, "en")
        browser.close()
