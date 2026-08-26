import pytest
import os
import tempfile

@pytest.fixture(autouse=True)
def mock_env_vars(monkeypatch):
    monkeypatch.setenv("GEMINI_API_KEY", "dummy_test_key_123")

@pytest.fixture(scope="session")
def temp_env():
    with tempfile.TemporaryDirectory() as temp_dir:
        raw_path = os.path.join(temp_dir, "raw", "sample_logs.log")
        processed_path = os.path.join(temp_dir, "processed", "chunks.json")
        
        os.makedirs(os.path.dirname(raw_path), exist_ok=True)
        with open(raw_path, 'w', encoding='utf-8') as f:
            f.write("INFO 2026-08-12 10:00:00 Starting server\n")
            f.write("ERROR 2026-08-12 10:01:00 ERR_K8S_503 Timeout connecting to db\n")
            f.write("DEBUG 2026-08-12 10:02:00 Memory check normal\n")
            f.write("FATAL 2026-08-12 10:03:00 OOMKilled out of memory killed 0x80004005\n")
            f.write("INFO 2026-08-12 10:04:00 Restarting pod\n")
            f.write("ERROR 2026-08-12 10:05:00 POD_TIMEOUT during termination\n")
            
        yield raw_path, processed_path
