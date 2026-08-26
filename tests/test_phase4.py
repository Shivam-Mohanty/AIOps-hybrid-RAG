import pytest
from fastapi.testclient import TestClient

from main import app


@pytest.fixture(scope="module")
def client():
    """
    TestClient fixture executing FastAPI lifespan events (startup & shutdown).
    """
    with TestClient(app) as test_client:
        yield test_client


def test_health_check(client):
    """
    Test GET /health returns 200 OK and pipeline readiness status.
    """
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["pipeline_ready"] is True
    assert "version" in data


def test_query_identifier_heavy(client):
    """
    Test POST /api/v1/query with identifier-heavy query.
    Verifies query_type is IDENTIFIER_HEAVY, weights are 0.8 / 0.2, and latency_ms is tracked.
    """
    payload = {
        "query": "ERR_K8S_503 pod crashed in namespace default",
        "top_k_fusion": 10,
        "top_k_rerank": 3
    }
    response = client.post("/api/v1/query", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["query"] == payload["query"]
    assert data["routing"]["query_type"] == "IDENTIFIER_HEAVY"
    assert data["routing"]["w_lexical"] == 0.8
    assert data["routing"]["w_dense"] == 0.2
    assert "ERR_K8S_503" in data["routing"]["extracted_identifiers"]
    
    assert isinstance(data["latency_ms"], float)
    assert data["latency_ms"] >= 0.0
    
    assert len(data["reranked_chunks"]) <= 3
    assert len(data["reranked_chunks"]) > 0
    assert "diagnostic_output" in data
    assert "provider" in data


def test_query_conceptual(client):
    """
    Test POST /api/v1/query with conceptual query.
    Verifies query_type is CONCEPTUAL and weights are 0.2 / 0.8.
    """
    payload = {
        "query": "High memory usage and CPU throttling causing latency spikes",
        "top_k_fusion": 10,
        "top_k_rerank": 3
    }
    response = client.post("/api/v1/query", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["routing"]["query_type"] == "CONCEPTUAL"
    assert data["routing"]["w_lexical"] == 0.2
    assert data["routing"]["w_dense"] == 0.8
    assert isinstance(data["latency_ms"], float)
    assert len(data["reranked_chunks"]) > 0


def test_query_empty_validation_error(client):
    """
    Test POST /api/v1/query with an empty query triggers Pydantic min_length validation (422).
    """
    payload = {
        "query": "",
        "top_k_fusion": 10,
        "top_k_rerank": 3
    }
    response = client.post("/api/v1/query", json=payload)
    assert response.status_code == 422
