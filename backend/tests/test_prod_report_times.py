import json
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import MagicMock, patch
from backend.rundeck_prod_compat_evaluation import calendar_custom_bounds, monthly_host_preview
from backend.rundeck_prod_monthly_storage import monthly_storage_evidence
from backend.rundeck_token_lifecycle import token_lifecycle

class TimedReports(unittest.TestCase):
    def test_exact_window(self):
        now=datetime(2026,12,16,tzinfo=timezone.utc)
        a,b,c=calendar_custom_bounds("2026-12-07","2026-12-13",now,start_time="00:00",end_time="23:59")
        self.assertEqual(a.isoformat(),"2026-12-06T17:00:00+00:00")
        self.assertEqual(b.isoformat(),"2026-12-13T16:59:00+00:00")
        self.assertEqual(a-c,b-a)
        for end in [None,"09:00","24:00","11:00"]:
            with self.assertRaises(ValueError):
                calendar_custom_bounds("2026-12-16","2026-12-16",now,start_time="09:00",end_time=end)

    def test_scope(self):
        args=dict(month="2025-01",start_date="2025-01-31",end_date="2025-02-01",start_time="00:00",end_time="00:00")
        conn=MagicMock()
        conn.execute.return_value.mappings.return_value.all.return_value=[]
        storage=monthly_storage_evidence(conn=conn,mapping={},**args)
        window=conn.execute.call_args.args[1]
        self.assertEqual((window["end"]-window["start"]).total_seconds(),86400)
        prefix="backend.rundeck_prod_compat_evaluation."
        with patch(prefix+"get_engine"), patch(prefix+"_collection_quality"), patch(prefix+"_calendar_month_collection_anchor"), patch(prefix+"monthly_pressure_observations") as pressure:
            hosts=monthly_host_preview(**args)
            self.assertEqual(pressure.call_args.args[1:3], (window["start"],window["end"]))
        for data in (storage,hosts):
            self.assertEqual(data["period"],"custom")
            for key,value in args.items():
                self.assertEqual(data[key],value)

    def test_metadata(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            (root/"credential-lifecycle.json").write_text(json.dumps({"reader":{"token":"never-return","expires_at":"2026-12-16T12:00:00+07:00"}}))
            result=token_lifecycle(root,datetime(2026,12,16,4,tzinfo=timezone.utc))
            self.assertEqual(result["items"][0]["seconds_remaining"],3600)
            self.assertNotIn("never-return",json.dumps(result))
