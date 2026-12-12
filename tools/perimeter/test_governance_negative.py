"""Temporary negative-path fixture. Never merge into main."""
import unittest

class GovernanceNegativeTest(unittest.TestCase):
    def test_intentional_failure(self):
        self.fail("SCR-WEB-GOV-001: intentional harmless negative-path assertion")
