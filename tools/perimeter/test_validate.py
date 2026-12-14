import tempfile
import unittest
from pathlib import Path
from validate import validate, PAGES, SECTION_NUMBERS

class ValidatorTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.source = '<nav><a href="index.html">HOME</a></nav><main id="main"></main><footer>Portfolio v1.0</footer>'
        for name in PAGES:
            cls = "id" if name == "index.html" else "eyebrow"
            labels = "".join(f'<div class="{cls}">{n} / Section</div>' for n in SECTION_NUMBERS[name])
            (self.root / name).write_text(self.source + labels, encoding="utf-8")
    def change(self, extra):
        path = self.root / "index.html"
        path.write_text(path.read_text(encoding="utf-8") + extra, encoding="utf-8")
    def test_valid(self):
        self.assertEqual(validate(self.root), [])
    def test_missing_page(self):
        (self.root / "about.html").unlink()
        self.assertTrue(any("missing primary" in e for e in validate(self.root)))
    def test_broken_link(self):
        self.change('<a href="missing.html">bad</a>')
        self.assertTrue(any("local reference" in e for e in validate(self.root)))
    def test_fragment(self):
        self.change('<a href="#missing">bad</a>')
        self.assertTrue(any("local fragment" in e for e in validate(self.root)))
    def test_inline_handler(self):
        self.change('<button onclick="test()">bad</button>')
        self.assertTrue(any("inline event" in e for e in validate(self.root)))
    def test_external_script(self):
        self.change('<script src="https://example.invalid/test.js"></script>')
        self.assertTrue(any("external script" in e for e in validate(self.root)))
    def test_insecure_reference(self):
        self.change('<a href="http://example.invalid">bad</a>')
        self.assertTrue(any("insecure reference" in e for e in validate(self.root)))
    def test_sensitive_filename(self):
        (self.root / ".env").write_text("synthetic", encoding="utf-8")
        self.assertTrue(any("sensitive filename" in e for e in validate(self.root)))
    def test_credential_pattern(self):
        (self.root / "sample.txt").write_text("ghp_" + "A" * 36, encoding="utf-8")
        self.assertTrue(any("credential pattern" in e for e in validate(self.root)))
    def test_version(self):
        (self.root / "about.html").write_text((self.root / "about.html").read_text(encoding="utf-8").replace("v1.0", "v2.0"), encoding="utf-8")
        self.assertTrue(any("inconsistent release" in e for e in validate(self.root)))
    def test_navigation(self):
        (self.root / "about.html").write_text((self.root / "about.html").read_text(encoding="utf-8").replace('href="index.html"', 'href="about.html"'), encoding="utf-8")
        self.assertTrue(any("inconsistent navigation" in e for e in validate(self.root)))

    def test_wrong_category_number(self):
        path = self.root / "research.html"
        path.write_text(path.read_text(encoding="utf-8").replace("02.1 /", "01.1 /"), encoding="utf-8")
        self.assertIn("research.html: inconsistent section numbering", validate(self.root))

    def test_missing_subsection_number(self):
        path = self.root / "about.html"
        path.write_text(path.read_text(encoding="utf-8").replace("06.2 /", "Unnumbered"), encoding="utf-8")
        self.assertIn("about.html: inconsistent section numbering", validate(self.root))

    def test_duplicate_directory_number(self):
        path = self.root / "index.html"
        path.write_text(path.read_text(encoding="utf-8").replace("04 /", "03 /"), encoding="utf-8")
        self.assertIn("index.html: inconsistent section numbering", validate(self.root))

    def test_unnumbered_labels_and_project_ids_allowed(self):
        self.change('<div class="eyebrow">Featured project</div><div class="id">SCR-SOC-001 / Simulation</div>')
        self.assertEqual(validate(self.root), [])

    def test_about_experience_numbering(self):
        self.assertEqual(SECTION_NUMBERS["about.html"], ("06.1", "06.2", "06.3", "06.4", "06.5"))
        path = self.root / "about.html"
        path.write_text(path.read_text(encoding="utf-8").replace("06.4 /", "06.3 /"), encoding="utf-8")
        self.assertIn("about.html: inconsistent section numbering", validate(self.root))

    def test_cybersecurity_training_numbering(self):
        self.assertEqual(SECTION_NUMBERS["cybersecurity.html"], ("01.1", "01.2", "01.3"))
        path = self.root / "cybersecurity.html"
        path.write_text(path.read_text(encoding="utf-8").replace("01.3 /", "01.2 /"), encoding="utf-8")
        self.assertIn("cybersecurity.html: inconsistent section numbering", validate(self.root))
