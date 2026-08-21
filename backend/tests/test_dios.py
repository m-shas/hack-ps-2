import unittest
from fastapi.testclient import TestClient
from main import app
from app.core.deps import get_db_session
from unittest.mock import MagicMock, AsyncMock

# Define a mock db session generator
async def override_get_db_session():
    mock_session = AsyncMock()
    # Mock execute results
    mock_execute_result = MagicMock()
    mock_execute_result.scalars.return_value.all.return_value = []
    mock_execute_result.scalars.return_value.first.return_value = None
    mock_session.execute.return_value = mock_execute_result
    
    yield mock_session

# Apply override
app.dependency_overrides[get_db_session] = override_get_db_session

class TestDiosEndpoints(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def tearDown(self):
        pass

    def test_get_customers(self):
        res = self.client.get("/api/v1/customers")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(len(data), 3) # Returns fallback seeds since DB returned empty
        self.assertEqual(data[0]["id"], "cust-acme-corp")

    def test_run_decision(self):
        payload = {
            "customer_id": "cust-acme-corp",
            "trigger_event": "Test Event",
            "domain": "Test Domain"
        }
        res = self.client.post("/api/v1/decisions/run", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["customer_id"], "cust-acme-corp")
        self.assertEqual(data["status"], "PENDING_GOVERNANCE")
        self.assertGreater(len(data["agent_logs"]), 0)

    def test_act_on_governance(self):
        payload = {
            "recommendation_id": "rec-101-12345",
            "action": "APPROVE",
            "actor_id": "test-actor"
        }
        res = self.client.post("/api/v1/governance/act", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["status"], "SUCCESS")
        self.assertEqual(data["new_status"], "APPROVED")

if __name__ == "__main__":
    unittest.main()
