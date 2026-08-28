import os
import json
import pytest
from benchmark import calculate_precision_at_1, calculate_mrr_at_3, AIOpsBenchmarker
from src.pipeline import AIOpsRAGPipeline


def test_benchmark_dataset_schema():
    dataset_path = "data/benchmark_dataset.json"
    assert os.path.exists(dataset_path), f"Dataset missing at {dataset_path}"

    with open(dataset_path, "r", encoding="utf-8") as f:
        dataset = json.load(f)

    assert len(dataset) == 100, f"Expected 100 benchmark queries, found {len(dataset)}"
    
    id_heavy = [q for q in dataset if q.get("query_type") == "IDENTIFIER_HEAVY"]
    conceptual = [q for q in dataset if q.get("query_type") == "CONCEPTUAL"]

    assert len(id_heavy) == 50, f"Expected 50 IDENTIFIER_HEAVY queries, found {len(id_heavy)}"
    assert len(conceptual) == 50, f"Expected 50 CONCEPTUAL queries, found {len(conceptual)}"

    for item in dataset:
        assert "id" in item
        assert "query" in item
        assert "query_type" in item
        assert "expected_chunk_ids" in item
        assert isinstance(item["expected_chunk_ids"], list)
        assert len(item["expected_chunk_ids"]) > 0, f"Item {item['id']} has no expected chunk IDs"


def test_precision_and_mrr_metrics():
    expected = ["chunk_a", "chunk_b"]

    # Rank 1 Match -> P@1 = 1.0, MRR@3 = 1.0
    res_rank1 = [{"chunk_id": "chunk_a"}, {"chunk_id": "chunk_x"}, {"chunk_id": "chunk_y"}]
    assert calculate_precision_at_1(res_rank1, expected) == 1.0
    assert calculate_mrr_at_3(res_rank1, expected) == 1.0

    # Rank 2 Match -> P@1 = 0.0, MRR@3 = 0.5
    res_rank2 = [{"chunk_id": "chunk_x"}, {"chunk_id": "chunk_b"}, {"chunk_id": "chunk_y"}]
    assert calculate_precision_at_1(res_rank2, expected) == 0.0
    assert calculate_mrr_at_3(res_rank2, expected) == 0.5

    # Rank 3 Match -> P@1 = 0.0, MRR@3 = 1/3
    res_rank3 = [{"chunk_id": "chunk_x"}, {"chunk_id": "chunk_y"}, {"chunk_id": "chunk_a"}]
    assert calculate_precision_at_1(res_rank3, expected) == 0.0
    assert pytest.approx(calculate_mrr_at_3(res_rank3, expected), 0.001) == 0.3333

    # Rank 4 Match (Outside top 3) -> P@1 = 0.0, MRR@3 = 0.0
    res_rank4 = [{"chunk_id": "chunk_x"}, {"chunk_id": "chunk_y"}, {"chunk_id": "chunk_z"}, {"chunk_id": "chunk_a"}]
    assert calculate_precision_at_1(res_rank4, expected) == 0.0
    assert calculate_mrr_at_3(res_rank4, expected) == 0.0


def test_benchmarker_warmup_and_quick_run(temp_env):
    raw_path, processed_path = temp_env
    pipeline = AIOpsRAGPipeline.build_default(raw_path=raw_path, processed_path=processed_path)
    benchmarker = AIOpsBenchmarker(pipeline)

    # Test warmup method execution without error
    benchmarker.warmup()

    dummy_dataset = [
        {
            "id": "Q001",
            "query": "ERROR 2026-08-12 10:01:00 ERR_K8S_503 Timeout connecting to db",
            "query_type": "IDENTIFIER_HEAVY",
            "expected_chunk_ids": [pipeline.fusion_engine.hybrid.dense.chunks[0]["chunk_id"]]
        },
        {
            "id": "Q002",
            "query": "Memory check normal and OOMKilled out of memory killed status",
            "query_type": "CONCEPTUAL",
            "expected_chunk_ids": [pipeline.fusion_engine.hybrid.dense.chunks[0]["chunk_id"]]
        }
    ]

    summary = benchmarker.run_benchmark(dummy_dataset, quick_mode=True)

    assert "metrics" in summary
    assert "baseline" in summary["metrics"]
    assert "adaptive" in summary["metrics"]
    assert "improvements" in summary["metrics"]
    assert summary["total_queries_evaluated"] == 2
