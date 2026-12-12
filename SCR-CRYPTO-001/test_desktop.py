import tempfile
import unittest
from pathlib import Path
from desktop import analyze

class TestDesktop(unittest.TestCase):
    def test_analysis(self):
        with tempfile.TemporaryDirectory() as directory:
            a, b = Path(directory)/"a.txt", Path(directory)/"b.txt"
            a.write_bytes(b"abc")
            b.write_bytes(b"abc")
            digest = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
            self.assertEqual(analyze(a), (digest, None, "HASH ONLY"))
            self.assertEqual(analyze(a,b), (digest,digest,"MATCH"))
            b.write_bytes(b"changed")
            self.assertEqual(analyze(a,b)[2], "MISMATCH")
            self.assertEqual(a.read_bytes(), b"abc")
            self.assertEqual(b.read_bytes(), b"changed")
            with self.assertRaises(FileNotFoundError):
                analyze(a, Path(directory)/"missing")
