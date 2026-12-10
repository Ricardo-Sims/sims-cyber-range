import unittest
import tempfile
from pathlib import Path
from integrity import calculate_sha256, verify_integrity


class TestIntegrity(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.baseline = Path(self.directory.name) / "baseline.txt"
        self.target = Path(self.directory.name) / "target.txt"
        self.baseline.write_text("Original data")
        self.target.write_text("Original data")

    def test_identical_files(self):
        self.assertTrue(verify_integrity(self.baseline, self.target))

    def test_modified_file(self):
        self.target.write_text("Modified data")
        self.assertFalse(verify_integrity(self.baseline, self.target))

    def test_missing_target(self):
        with self.assertRaises(FileNotFoundError):
            verify_integrity(self.baseline, Path(self.directory.name) / "missing.txt")

    def test_missing_baseline(self):
        with self.assertRaises(FileNotFoundError):
            verify_integrity(Path(self.directory.name) / "missing.txt", self.target)

    def test_hash_length(self):
        self.assertEqual(len(calculate_sha256(self.baseline)), 64)


if __name__ == "__main__":
    unittest.main(verbosity=2)
