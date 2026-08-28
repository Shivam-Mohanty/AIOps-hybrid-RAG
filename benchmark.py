import argparse
import datetime
import json
import os
import time
from typing import Dict, Any, List, Tuple
import numpy as np

from src.pipeline import AIOpsRAGPipeline


def calculate_precision_at_1(reranked_chunks: List[Dict[str, Any]], expected_chunk_ids: List[str]) -> float:
    """
    Computes Precision@1 metric.
    Returns 1.0 if top reranked chunk ID is in expected_chunk_ids, else 0.0.
    """
    if not reranked_chunks or not expected_chunk_ids:
        return 0.0
    top_chunk_id = reranked_chunks[0].get("chunk_id")
    return 1.0 if top_chunk_id in expected_chunk_ids else 0.0


def calculate_mrr_at_3(reranked_chunks: List[Dict[str, Any]], expected_chunk_ids: List[str]) -> float:
    """
    Computes Mean Reciprocal Rank at Top-3 (MRR@3).
    Returns 1/rank for the first matching chunk in top 3, or 0.0 if not found in top 3.
    """
    if not reranked_chunks or not expected_chunk_ids:
        return 0.0
    for rank, chunk in enumerate(reranked_chunks[:3], start=1):
        c_id = chunk.get("chunk_id")
        if c_id in expected_chunk_ids:
            return 1.0 / rank
    return 0.0


class AIOpsBenchmarker:
    """
    Evaluates and benchmarks the AIOps Adaptive Hybrid RAG Pipeline against a
    Fixed Hybrid RAG Baseline (w_dense=0.7, w_lexical=0.3).
    """

    def __init__(self, pipeline: AIOpsRAGPipeline):
        self.pipeline = pipeline

    def warmup(self) -> None:
        """
        Runs dummy queries through the pipeline to pre-load neural models into memory
        and prevent cold-start latency skew in p95 timing calculations.
        """
        dummy_queries = [
            "ERR_K8S_503 timeout connecting to cluster service",
            "High CPU utilization and thread pool exhaustion latency spike"
        ]
        for q in dummy_queries:
            self.pipeline.run(q, top_k_fusion=5, top_k_rerank=3)

    def evaluate_query_baseline(self, query: str, top_k_fusion: int = 15, top_k_rerank: int = 5) -> Tuple[List[Dict[str, Any]], float]:
        """
        Executes query under Fixed Hybrid Baseline (w_dense=0.7, w_lexical=0.3).
        """
        start_t = time.perf_counter()
        fused = self.pipeline.fusion_engine.hybrid.search(
            query=query,
            w_dense=0.7,
            w_lexical=0.3,
            top_k=top_k_fusion
        )
        reranked = self.pipeline.reranker.rerank(query, fused, top_k=top_k_rerank)
        elapsed_ms = (time.perf_counter() - start_t) * 1000.0
        chunks = [item[0] for item in reranked]
        return chunks, elapsed_ms

    def evaluate_query_adaptive(self, query: str, top_k_fusion: int = 15, top_k_rerank: int = 5) -> Tuple[List[Dict[str, Any]], float]:
        """
        Executes query under Adaptive Router RAG Pipeline.
        """
        start_t = time.perf_counter()
        raw_out = self.pipeline.run(query, top_k_fusion=top_k_fusion, top_k_rerank=top_k_rerank)
        elapsed_ms = (time.perf_counter() - start_t) * 1000.0
        chunks = raw_out.get("reranked_chunks", [])
        return chunks, elapsed_ms

    def run_benchmark(self, dataset: List[Dict[str, Any]], quick_mode: bool = False) -> Dict[str, Any]:
        """
        Runs benchmark across all queries in dataset for both Baseline and Adaptive pipelines.
        """
        if quick_mode:
            id_heavy = [q for q in dataset if q.get("query_type") == "IDENTIFIER_HEAVY"][:3]
            conceptual = [q for q in dataset if q.get("query_type") == "CONCEPTUAL"][:3]
            eval_dataset = id_heavy + conceptual
        else:
            eval_dataset = dataset

        # Warmup to eliminate initial cold-start latency
        self.warmup()

        baseline_results = []
        adaptive_results = []

        for item in eval_dataset:
            query = item["query"]
            q_type = item["query_type"]
            expected_ids = item["expected_chunk_ids"]

            # 1. Baseline Run
            b_chunks, b_lat = self.evaluate_query_baseline(query)
            b_p1 = calculate_precision_at_1(b_chunks, expected_ids)
            b_mrr = calculate_mrr_at_3(b_chunks, expected_ids)

            baseline_results.append({
                "id": item["id"],
                "query_type": q_type,
                "precision_at_1": b_p1,
                "mrr_at_3": b_mrr,
                "latency_ms": b_lat
            })

            # 2. Adaptive Run
            a_chunks, a_lat = self.evaluate_query_adaptive(query)
            a_p1 = calculate_precision_at_1(a_chunks, expected_ids)
            a_mrr = calculate_mrr_at_3(a_chunks, expected_ids)

            adaptive_results.append({
                "id": item["id"],
                "query_type": q_type,
                "precision_at_1": a_p1,
                "mrr_at_3": a_mrr,
                "latency_ms": a_lat
            })

        # Aggregation helper
        def aggregate_metrics(res_list: List[Dict[str, Any]]) -> Dict[str, Any]:
            def calc_subset(subset):
                if not subset:
                    return {"precision_at_1": 0.0, "mrr_at_3": 0.0, "p95_latency_ms": 0.0}
                p1s = [r["precision_at_1"] for r in subset]
                mrrs = [r["mrr_at_3"] for r in subset]
                lats = [r["latency_ms"] for r in subset]
                return {
                    "precision_at_1": round(float(np.mean(p1s)), 4),
                    "mrr_at_3": round(float(np.mean(mrrs)), 4),
                    "p95_latency_ms": round(float(np.percentile(lats, 95)), 2)
                }

            overall = calc_subset(res_list)
            id_heavy = calc_subset([r for r in res_list if r["query_type"] == "IDENTIFIER_HEAVY"])
            conceptual = calc_subset([r for r in res_list if r["query_type"] == "CONCEPTUAL"])

            return {
                "overall": overall,
                "identifier_heavy": id_heavy,
                "conceptual": conceptual
            }

        base_summary = aggregate_metrics(baseline_results)
        adap_summary = aggregate_metrics(adaptive_results)

        # Gain metrics
        b_p1_ov = base_summary["overall"]["precision_at_1"]
        a_p1_ov = adap_summary["overall"]["precision_at_1"]
        p1_gain = round(((a_p1_ov - b_p1_ov) / (b_p1_ov if b_p1_ov > 0 else 1.0)) * 100, 2)

        b_p1_id = base_summary["identifier_heavy"]["precision_at_1"]
        a_p1_id = adap_summary["identifier_heavy"]["precision_at_1"]
        id_p1_gain = round(((a_p1_id - b_p1_id) / (b_p1_id if b_p1_id > 0 else 1.0)) * 100, 2)

        summary_output = {
            "timestamp": datetime.datetime.now().isoformat(),
            "total_queries_evaluated": len(eval_dataset),
            "quick_mode": quick_mode,
            "metrics": {
                "baseline": base_summary,
                "adaptive": adap_summary,
                "improvements": {
                    "overall_precision_at_1_gain_pct": p1_gain,
                    "identifier_heavy_precision_at_1_gain_pct": id_p1_gain
                }
            }
        }

        return summary_output


def main():
    parser = argparse.ArgumentParser(description="AIOps Adaptive Hybrid RAG Benchmark Evaluator")
    parser.add_argument("--dataset", type=str, default="data/benchmark_dataset.json", help="Path to benchmark dataset")
    parser.add_argument("--output", type=str, default="results/benchmark_summary.json", help="Path to save summary JSON")
    parser.add_argument("--quick", action="store_true", help="Run benchmark in quick mode with query subset")
    args = parser.parse_args()

    if not os.path.exists(args.dataset):
        raise FileNotFoundError(f"Benchmark dataset not found at {args.dataset}")

    with open(args.dataset, "r", encoding="utf-8") as f:
        dataset = json.load(f)

    print(f"Loaded {len(dataset)} queries from {args.dataset}")
    print("Initializing AIOps RAG Pipeline...")
    pipeline = AIOpsRAGPipeline.build_default()
    benchmarker = AIOpsBenchmarker(pipeline)

    print("Running benchmark evaluation...")
    summary = benchmarker.run_benchmark(dataset, quick_mode=args.quick)

    os.makedirs(os.path.dirname(args.output), exist_ok=True)
    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print(f"Benchmark completed successfully! Saved summary to {args.output}")
    print(json.dumps(summary["metrics"], indent=2))


if __name__ == "__main__":
    main()
