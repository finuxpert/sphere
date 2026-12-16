import ast
import runpy
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

merge = runpy.run_path("ops/rundeck/stage-report-module.py")["merge"]


class ReportStaging(unittest.TestCase):
    def test_local_storage_variant(self):
        target = Path("backend/rundeck_prod_monthly_storage.py")
        source = target.read_text()
        old = source.replace(", start_time: str | None = None, end_time: str | None = None", "")
        old = old.replace(", start_time=start_time, end_time=end_time", "")
        old = "\n".join(line for line in old.splitlines() if not any(k in line for k in
                        ("start_time", "end_time", "Custom times require dates"))) + "\n"
        with TemporaryDirectory() as tmp:
            base = Path(tmp) / "base.py"
            base.write_text(old)
            live = Path(tmp) / target.name
            for variant in (old, old.replace("def monthly_storage_evidence", "# local patch\ndef monthly_storage_evidence"),
                            old.replace("mapping: dict", "mapping: dict | None").replace("mapped_count = 0","local_flag = True; mapped_count = 0")):
                live.write_text(variant)
                data = merge(live, base, target)
                compile(data, "stage", "exec")
                self.assertEqual(live.read_text(), variant)
                if "local_flag" in variant:
                    self.assertIn(b"local_flag",data)
                self.assertIn("start_time=start_time", ast.unparse(ast.parse(data)))
                self.assertIn("end_time=end_time", ast.unparse(ast.parse(data)))
            live.write_text(old.replace("def monthly_storage_evidence", "def renamed"))
            with self.assertRaises((ValueError, KeyError)):
                merge(live, base, target)
