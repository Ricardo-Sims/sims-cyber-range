"""Operation Perimeter CI 1.0.0: read-only static portfolio checks."""
import re
import sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

PAGES = ("index.html", "research.html", "software.html", "about.html",
         "creative.html", "cybersecurity.html", "game-development.html", "intelligence.html")
APPLICATIONS = ("blackbox/index.html", "binary-explorer/index.html")
REPORTS = ("intelligence/briefings/SCR-LH-20261223.html",
           "intelligence/briefings/SCR-LH-20261224.html",
           "intelligence/briefings/SCR-LH-20261225.html",
           "intelligence/briefings/SCR-LH-20261226.html",
           "intelligence/briefings/SCR-LH-20261227.html",
           "intelligence/briefings/SCR-LH-20261228.html",
           "intelligence/briefings/SCR-LH-20261229.html",
           "intelligence/briefings/SCR-LH-20261230.html",
           "intelligence/briefings/SCR-LH-20261231.html",
           "intelligence/briefings/SCR-LH-20270101.html",
           "intelligence/briefings/SCR-LH-20270102.html",
           "research/reports/SCR-RES-20261226-001.html")
EXCLUDED_DIRS = {".git", "__pycache__", ".venv", "venv"}
SECRET = re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[A-Z0-9]{16})")
VERSION = re.compile(r"Portfolio v(\d+\.\d+)")

# Ordered category and subsection prefixes for visible section labels.
SECTION_NUMBERS = {
    "index.html": ("01", "02", "03", "04", "05", "06", "07"),
    "cybersecurity.html": ("01.1", "01.2", "01.3"),
    "research.html": ("02.1", "02.2", "02.3"),
    "software.html": ("04",),
    "game-development.html": ("05",),
    "creative.html": ("06",),
    "about.html": ("07.1", "07.2", "07.3", "07.4", "07.5"),
    "intelligence.html": ("03.1", "03.2", "03.3", "03.4"),
}
NUMBERED_LABEL = re.compile(r'<div class="(?:eyebrow|id)">\s*(\d+(?:\.\d+)?)\s*/')

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.links, self.nav, self.ids, self.errors = [], [], set(), []
        self.in_nav = False
        self.feed(source)
        self.close()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "nav":
            self.in_nav = True
        if a.get("id"):
            if a["id"] in self.ids:
                self.errors.append("duplicate ID")
            self.ids.add(a["id"])
        if any(k.startswith("on") for k in a):
            self.errors.append("inline event handler")
        for key in ("href", "src"):
            if key not in a or a[key] is None:
                continue
            value = a[key].strip()
            self.links.append(value)
            if re.match(r"(?i)^(javascript|http):", value):
                self.errors.append("unsafe or insecure reference")
            if self.in_nav and tag == "a" and key == "href":
                self.nav.append(value)
            if tag == "script" and key == "src" and (urlsplit(value).netloc or urlsplit(value).scheme):
                self.errors.append("external script")
    def handle_endtag(self, tag):
        if tag == "nav":
            self.in_nav = False

def validate(root):
    root = Path(root).resolve()
    issues, parsed, versions = [], {}, set()
    for path in sorted(root.rglob("*.html")):
        name = path.relative_to(root).as_posix()
        if any(part in EXCLUDED_DIRS for part in path.relative_to(root).parts):
            continue
        src = path.read_text(encoding="utf-8")
        page = parsed[name] = Page(src)
        if name not in PAGES and name not in APPLICATIONS and name not in REPORTS:
            issues.append(f"{name}: unregistered public page")
        expected = SECTION_NUMBERS.get(name)
        if expected is not None and tuple(NUMBERED_LABEL.findall(src)) != expected:
            issues.append(f"{name}: inconsistent section numbering")
        versions.update(VERSION.findall(src))
        if len(VERSION.findall(src)) != 1:
            issues.append(f"{name}: expected one release version")
        if "main" not in page.ids:
            issues.append(f"{name}: missing main landmark ID")
        issues.extend(f"{name}: {e}" for e in page.errors)
    for name in PAGES:
        if name not in parsed:
            issues.append(f"missing primary page: {name}")
    for name in APPLICATIONS:
        if name not in parsed:
            issues.append(f"missing application page: {name}")
    for name in REPORTS:
        if name not in parsed:
            issues.append(f"missing report page: {name}")
        if not (root / name).with_suffix(".md").is_file():
            issues.append(f"{name}: missing canonical Markdown report")
    if len(versions) != 1:
        issues.append("inconsistent release versions")
    if len({tuple(parsed[name].nav) for name in PAGES if name in parsed}) != 1:
        issues.append("inconsistent navigation")
    for name, page in parsed.items():
        for value in page.links:
            u = urlsplit(value)
            if u.scheme or u.netloc:
                continue
            relative = unquote(u.path)
            source = root / name
            if not relative:
                target = source
            elif relative.startswith("/"):
                target = (root / relative.lstrip("/")).resolve()
            else:
                target = (source.parent / relative).resolve()
            if target.is_dir() and target.is_relative_to(root):
                target = (target / "index.html").resolve()
            if not target.is_relative_to(root) or not target.is_file():
                issues.append(f"{name}: missing or out-of-scope local reference")
                continue
            target_name = target.relative_to(root).as_posix()
            if u.fragment and target_name in parsed and unquote(u.fragment) not in parsed[target_name].ids:
                issues.append(f"{name}: missing local fragment")
    for path in root.rglob("*"):
        if any(p in EXCLUDED_DIRS for p in path.relative_to(root).parts):
            continue
        if not path.is_file() or path.is_symlink():
            continue
        if path.name == ".env" or path.name.startswith(".env.") or path.suffix.lower() in {".pem", ".key", ".p12", ".pfx"}:
            issues.append(f"{path.relative_to(root)}: sensitive filename")
        if path.suffix.lower() in {".html", ".js", ".css", ".md", ".txt", ".yml", ".yaml"}:
            try:
                if SECRET.search(path.read_text(encoding="utf-8")):
                    issues.append(f"{path.relative_to(root)}: credential pattern")
            except UnicodeError:
                issues.append(f"{path.relative_to(root)}: unreadable text")
    return sorted(set(issues))

if __name__ == "__main__":
    failures = validate(Path(__file__).resolve().parents[2])
    for issue in failures:
        print("[FAIL]", issue)
    print(f"{len(failures)} issue(s)")
    sys.exit(bool(failures))
