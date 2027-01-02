import re
import tempfile
import unittest
from pathlib import Path
from validate import validate, Page, PAGES, APPLICATIONS, REPORTS, SECTION_NUMBERS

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
        for route in APPLICATIONS[1:]:
            nested = self.root / route
            nested.parent.mkdir(parents=True)
            nested.write_text('<main id="main"></main><footer>Portfolio v1.0</footer>', encoding="utf-8")
        for route in REPORTS:
            nested = self.root / route
            nested.parent.mkdir(parents=True, exist_ok=True)
            nested.write_text('<main id="main"></main><footer>Portfolio v1.0</footer>', encoding="utf-8")
            nested.with_suffix(".md").write_text("# Synthetic report", encoding="utf-8")
        self.app = self.root / APPLICATIONS[0]
        self.app.parent.mkdir(parents=True)
        self.app.write_text('<nav><a href="../software.html">Back</a></nav><main id="main"><section id="simulator"></section></main><footer>Portfolio v1.0</footer>', encoding="utf-8")
    def change(self, extra):
        path = self.root / "index.html"
        path.write_text(path.read_text(encoding="utf-8") + extra, encoding="utf-8")
    def test_valid(self):
        self.assertEqual(validate(self.root), [])
    def test_missing_report(self):
        (self.root / REPORTS[0]).unlink()
        self.assertIn(f"missing report page: {REPORTS[0]}", validate(self.root))

    def test_missing_canonical_report(self):
        (self.root / REPORTS[0]).with_suffix(".md").unlink()
        self.assertIn(f"{REPORTS[0]}: missing canonical Markdown report", validate(self.root))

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
        path.write_text(path.read_text(encoding="utf-8").replace("07.2 /", "Unnumbered"), encoding="utf-8")
        self.assertIn("about.html: inconsistent section numbering", validate(self.root))

    def test_duplicate_directory_number(self):
        path = self.root / "index.html"
        path.write_text(path.read_text(encoding="utf-8").replace("04 /", "03 /"), encoding="utf-8")
        self.assertIn("index.html: inconsistent section numbering", validate(self.root))

    def test_unnumbered_labels_and_project_ids_allowed(self):
        self.change('<div class="eyebrow">Featured project</div><div class="id">SCR-SOC-001 / Simulation</div>')
        self.assertEqual(validate(self.root), [])

    def test_about_experience_numbering(self):
        self.assertEqual(SECTION_NUMBERS["about.html"], ("07.1", "07.2", "07.3", "07.4", "07.5"))
        path = self.root / "about.html"
        path.write_text(path.read_text(encoding="utf-8").replace("07.4 /", "07.3 /"), encoding="utf-8")
        self.assertIn("about.html: inconsistent section numbering", validate(self.root))

    def test_cybersecurity_training_numbering(self):
        self.assertEqual(SECTION_NUMBERS["cybersecurity.html"], ("01.1", "01.2", "01.3"))
        path = self.root / "cybersecurity.html"
        path.write_text(path.read_text(encoding="utf-8").replace("01.3 /", "01.2 /"), encoding="utf-8")
        self.assertIn("cybersecurity.html: inconsistent section numbering", validate(self.root))

    def test_application_directory_and_fragment(self):
        self.change('<a href="blackbox/#simulator">Launch</a>')
        self.assertEqual(validate(self.root), [])

    def test_missing_application(self):
        self.app.unlink()
        self.assertIn("missing application page: blackbox/index.html", validate(self.root))

    def test_nested_reference_relative_to_app(self):
        (self.root / "assets").mkdir()
        (self.root / "assets" / "app.js").write_text("// synthetic", encoding="utf-8")
        self.app.write_text(self.app.read_text(encoding="utf-8") + '<script src="../assets/app.js"></script><a href="/index.html#main">Home</a>', encoding="utf-8")
        self.assertEqual(validate(self.root), [])

    def test_missing_nested_asset(self):
        self.app.write_text(self.app.read_text(encoding="utf-8") + '<script src="assets/app.js"></script>', encoding="utf-8")
        self.assertIn("blackbox/index.html: missing or out-of-scope local reference", validate(self.root))

    def test_invalid_nested_fragment(self):
        self.change('<a href="blackbox/#missing">Launch</a>')
        self.assertIn("index.html: missing local fragment", validate(self.root))

    def test_nested_version_mismatch(self):
        self.app.write_text(self.app.read_text(encoding="utf-8").replace("v1.0", "v2.0"), encoding="utf-8")
        self.assertIn("inconsistent release versions", validate(self.root))

    def test_invalid_nested_script(self):
        self.app.write_text(self.app.read_text(encoding="utf-8") + '<script src="https://example.invalid/test.js"></script>', encoding="utf-8")
        self.assertIn("blackbox/index.html: external script", validate(self.root))

    def test_unregistered_public_page(self):
        (self.root / 'unregistered.html').write_text(self.source, encoding='utf-8')
        self.assertIn('unregistered.html: unregistered public page', validate(self.root))

    def test_directory_without_index(self):
        (self.root / "empty").mkdir()
        self.change('<a href="empty/">Missing entrypoint</a>')
        self.assertIn("index.html: missing or out-of-scope local reference", validate(self.root))


class BlackboxRouteIntegrationTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parents[2]
        self.software = Page((self.root / "software.html").read_text(encoding="utf-8"))
        self.workspace = Page((self.root / "blackbox" / "index.html").read_text(encoding="utf-8"))

    def test_existing_card_anchor_and_launch(self):
        self.assertIn("blackbox", self.software.ids)
        self.assertIn("blackbox/", self.software.links)

    def test_workspace_back_link_and_simulator_controls(self):
        self.assertIn("../software.html#blackbox", self.workspace.links)
        required = {"bb-map", "bb-region", "bb-R", "bb-W", "bb-X", "bb-apply",
                    "bb-stage", "bb-bytes", "bb-next", "bb-threshold",
                    "bb-denials", "bb-reset", "bb-status", "bb-events"}
        self.assertTrue(required.issubset(self.workspace.ids))
        self.assertFalse(required.intersection(self.software.ids))

    def test_simulator_assets_only_loaded_in_workspace(self):
        self.assertIn("../assets/blackbox-model.js?v=0.1.0", self.workspace.links)
        self.assertIn("../assets/blackbox-ui.js?v=0.1.0", self.workspace.links)
        self.assertFalse(any("assets/blackbox-" in link for link in self.software.links))


class BinaryExplorerRouteIntegrationTests(unittest.TestCase):
    def setUp(self):
        root = Path(__file__).resolve().parents[2]
        self.software = Page((root / "software.html").read_text(encoding="utf-8"))
        self.workspace = Page((root / "binary-explorer" / "index.html").read_text(encoding="utf-8"))

    def test_card_launch_and_back(self):
        self.assertIn("binary-explorer", self.software.ids)
        self.assertIn("binary-explorer/", self.software.links)
        self.assertIn("../software.html#binary-explorer", self.workspace.links)

    def test_workspace_assets_and_controls(self):
        self.assertIn("../assets/binary-explorer-model.js?v=0.1.0", self.workspace.links)
        self.assertIn("../assets/binary-explorer-ui.js?v=0.1.0", self.workspace.links)
        self.assertTrue({"be-sample", "be-hex", "be-status", "be-fields", "be-sections", "be-imports", "be-findings", "be-prev", "be-next"}.issubset(self.workspace.ids))
        self.assertFalse(any("assets/binary-explorer-" in link for link in self.software.links))


class LighthouseRouteIntegrationTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parents[2]
        self.home = Page((self.root / "index.html").read_text(encoding="utf-8"))
        self.lighthouse = Page((self.root / "intelligence.html").read_text(encoding="utf-8"))

    def test_primary_navigation_and_home_entry(self):
        self.assertIn("intelligence.html", PAGES)
        for name in PAGES:
            page = Page((self.root / name).read_text(encoding="utf-8"))
            expected = ["index.html", "cybersecurity.html", "research.html", "intelligence.html",
                        "software.html", "game-development.html", "creative.html", "about.html"]
            self.assertEqual(page.nav, ["index.html"] + expected * 2, name)
        self.assertGreaterEqual(self.home.links.count("intelligence.html"), 4)
        source = (self.root / "index.html").read_text(encoding="utf-8")
        self.assertLess(source.index("02 / Research"), source.index("03 / Intelligence"))
        self.assertLess(source.index("03 / Intelligence"), source.index("04 / Software"))
        self.assertLess(source.index(">Threat intelligence</div>"), source.index(">Latest laboratory</div>"))
        self.assertEqual(SECTION_NUMBERS["intelligence.html"], ("03.1", "03.2", "03.3", "03.4"))

    def test_labs_and_training_display_label(self):
        for name in PAGES:
            source = (self.root / name).read_text(encoding="utf-8")
            self.assertEqual(source.count(">LABS &amp; TRAINING</a>"), 2, name)
            self.assertNotIn(">CYBERSECURITY</a>", source, name)
        home = (self.root / "index.html").read_text(encoding="utf-8")
        self.assertIn("01 / Labs &amp; Training</div><h2>Labs &amp; Training</h2>", home)
        self.assertIn('href="cybersecurity.html">Explore labs &amp; training</a>', home)
        labs = (self.root / "cybersecurity.html").read_text(encoding="utf-8")
        self.assertIn("<title>Labs &amp; Training | Sims Cyber Range</title>", labs)
        self.assertIn(" / Labs &amp; Training</div><h1>Labs &amp; Training</h1>", labs)

    def test_archive_controls_and_scoped_script(self):
        self.assertTrue({"archive-list", "archive-search", "archive-category", "archive-empty",
                         "archive-controls", "archive-count", "briefings", "methodology"}.issubset(self.lighthouse.ids))
        self.assertIn("assets/lighthouse.js?v=1.1", self.lighthouse.links)
        self.assertNotIn("assets/lighthouse.js?v=1.1", self.home.links)


    def test_labs_featured_archive_and_training(self):
        source = (self.root / "cybersecurity.html").read_text(encoding="utf-8")
        labs = Page(source)
        self.assertTrue({"labs", "lab-archive", "training", "skills", "iot", "dfir",
                         "authentication", "malware", "integrity", "ransomware", "watchtower", "archive-list",
                         "archive-search", "archive-category", "archive-controls",
                         "archive-count"}.issubset(labs.ids))
        featured, rest = source.split('<section id="lab-archive">', 1)
        archive, training = rest.split('<section id="training">', 1)
        self.assertEqual(featured.count('class="panel lab"'), 3)
        self.assertEqual(archive.count('class="panel lab"'), 3)
        expected_featured = ("SCR-BBX-003", "SCR-MAL-001", "SCR-SEC-LAB-002")
        expected_archived = ("SCR-DFIR-001", "SCR-SEC-LAB-001", "SCR-SOC-001")
        for content, expected in ((featured, expected_featured), (archive, expected_archived)):
            indices = [content.index(">" + case + " /") for case in expected]
            self.assertEqual(indices, sorted(indices))
        for case in expected_featured + expected_archived:
            self.assertEqual(source.count(">" + case + " /"), 1)
            url = "https://github.com/Ricardo-Sims/sims-cyber-range/blob/main/lab-reports/" + case + "/README.md"
            self.assertEqual(labs.links.count(url), 1, case)
        self.assertIn('<strong>06</strong><span>Published laboratories</span>', (self.root / "index.html").read_text(encoding="utf-8"))
        self.assertIn("cybersecurity.html#watchtower", self.home.links)
        self.assertIn('class="grid lighthouse-archive research-archive"', archive)
        self.assertIn('data-archive-label="laboratories"', archive)
        self.assertIn("assets/lighthouse.js?v=1.1", labs.links)
        self.assertIn('href="#lab-archive">Browse laboratories</a>', featured)
        self.assertNotIn('data-filter=', source)
        self.assertIn('href="research.html#iot"', training)
        self.assertNotIn("<li>SOC investigation</li>", training)
        self.assertNotIn(">Featured investigation</div>", (self.root / "index.html").read_text(encoding="utf-8"))
        self.assertEqual(SECTION_NUMBERS["cybersecurity.html"], ("01.1", "01.2", "01.3"))

    def test_primary_pages_use_footer_release_metadata(self):
        for name in PAGES:
            with self.subTest(page=name):
                source = (self.root / name).read_text(encoding="utf-8")
                main, footer = source.split("<footer>", 1)
                self.assertNotIn("Portfolio release ·", main)
                self.assertRegex(footer, r"Portfolio v\d+\.\d+ · Released ")

    def test_about_journey_cards_are_consistent(self):
        source = (self.root / "about.html").read_text(encoding="utf-8")
        journey = source.split('<section id="journey">', 1)[1].split("</section>", 1)[0]
        self.assertEqual(journey.count('<article class="panel">'), 3)
        self.assertNotIn("<a ", journey)
        self.assertIn('href="game-development.html"', source)
        self.assertIn('id="professional-experience"', source)

    def test_shared_technical_layout(self):
        layouts = (
            ("cybersecurity.html", "labs", "lab-archive", "training"),
            ("research.html", "featured-investigations", "research-archive", "research-scope"),
            ("intelligence.html", "featured-briefings", "briefings", "coverage"),
        )
        for name, highlights, archive, supplement in layouts:
            with self.subTest(page=name):
                source = (self.root / name).read_text(encoding="utf-8")
                main = source.split("<main ", 1)[1].split("</main>", 1)[0]
                self.assertIn("technical-page", main.split(">", 1)[0])
                hero, content = main.split('<section id="' + highlights + '">', 1)
                self.assertNotIn("Portfolio release", hero)
                self.assertNotIn('class="eyebrow"', hero)
                self.assertNotIn("research-stats", hero)
                self.assertIn('class="technical-actions"', hero)
                self.assertEqual(hero.count('class="btn"'), 1)
                self.assertEqual(hero.count('class="btn alt"'), 1)
                self.assertIn('class="btn" href="#' + archive + '"', hero)
                featured, rest = content.split('<section id="' + archive + '">', 1)
                older, bottom = rest.split('<section id="' + supplement + '">', 1)
                self.assertIn('class="grid research-grid"', featured)
                self.assertEqual(featured.count("<article "), 3)
                self.assertIn('class="grid lighthouse-archive research-archive"', older)
                self.assertIn('placeholder="Title, case ID, date or keyword"', older)
                self.assertEqual(main.count('id="archive-list"'), 1)
                self.assertNotIn('id="archive-list"', bottom)
                if name == "research.html":
                    self.assertIn("research-stats", bottom)
                    self.assertEqual(SECTION_NUMBERS[name], ("02.1", "02.2", "02.3"))

    def test_lighthouse_featured_and_older_briefings(self):
        source = (self.root / "intelligence.html").read_text(encoding="utf-8")
        featured, later = source.split('<section id="briefings">', 1)
        archive, _ = later.split('<section id="coverage">', 1)
        for part, expected in ((featured, ["20270102", "20270101", "20261231"]),
                               (archive, ["20261230", "20261229", "20261228", "20261227", "20261226", "20261225", "20261224", "20261223"])):
            self.assertEqual(re.findall(r'id="SCR-LH-(\d{8})"', part), expected)
            for date in expected:
                self.assertEqual(source.count(f'id="SCR-LH-{date}"'), 1)
                self.assertEqual(source.count(f'href="intelligence/briefings/SCR-LH-{date}.html"'), 1)
        self.assertIn('data-archive-label="briefings"', archive)

    def test_research_featured_and_archive(self):
        source = (self.root / "research.html").read_text(encoding="utf-8")
        research = Page(source)
        self.assertTrue({"featured-investigations", "research-archive", "archive-list",
                         "archive-search", "archive-category", "archive-controls", "archive-count",
                         "glasshouse", "blackbox-telemetry", "perimeter", "firewall", "iot"}.issubset(research.ids))
        featured, archive = source.split('<section id="research-archive">', 1)
        self.assertEqual(featured.count('<article class="panel"'), 3)
        self.assertEqual(archive.count('<article class="panel" data-category='), 4)
        self.assertEqual(archive.count('data-category="iot"'), 3)
        self.assertEqual(archive.count('data-category="firewall"'), 1)
        self.assertIn('class="grid lighthouse-archive research-archive"', archive)
        self.assertIn('<a class="btn" href="#research-archive">Browse investigations</a>', featured)
        for card in archive.split('<article class="panel" data-category=')[1:]:
            contents = card.split('</article>', 1)[0]
            self.assertTrue(contents.rstrip().endswith('</a>'))
            self.assertLess(contents.index('class="project-date"'), contents.index('<h3>'))
            self.assertLess(contents.index('class="tags"'), contents.index('class="report"'))
        self.assertIn('data-archive-label="investigations"', archive)
        self.assertIn("assets/lighthouse.js?v=1.1", research.links)
        for case in ("SCR-WEB-001", "SCR-SOC-002", "SCR-IOT-001", "SCR-IOT-002", "SCR-IOT-003", "SCR-WIN-001"):
            self.assertIn("https://github.com/Ricardo-Sims/sims-cyber-range/blob/main/lab-reports/" + case + "/README.md", research.links)
        self.assertIn("research/reports/SCR-RES-20261226-001.html", research.links)


class LighthouseBriefingIntegrationTests(unittest.TestCase):
    def test_report_route_and_canonical_artifact(self):
        root = Path(__file__).resolve().parents[2]
        archive = Page((root / "intelligence.html").read_text(encoding="utf-8"))
        for route in REPORTS:
            detail = Page((root / route).read_text(encoding="utf-8"))
            if route.startswith("research/"):
                research = Page((root / "research.html").read_text(encoding="utf-8"))
                self.assertIn(route, research.links)
                self.assertIn("../../research.html#glasshouse", detail.links)
                self.assertIn("glasshouse", research.ids)
            else:
                self.assertIn(route, archive.links)
                self.assertIn("../../intelligence.html#briefings", detail.links)
            self.assertTrue((root / route).with_suffix(".md").is_file())
            self.assertIn("main", detail.ids)

    def test_inaugural_archive_card_is_disclosed(self):
        root = Path(__file__).resolve().parents[2]
        source = (root / "intelligence.html").read_text(encoding="utf-8")
        self.assertIn('id="archive-empty" hidden', source)
        self.assertIn('data-category="daily" id="SCR-LH-20261223"', source)
        self.assertIn('Read briefing', source)
