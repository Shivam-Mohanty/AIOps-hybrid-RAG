# Graph Report - AIOps-adaptive-RAG  (2026-08-30)

## Corpus Check
- 32 files · ~57,452 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 218 nodes · 352 edges · 23 communities (14 shown, 9 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4a9f3fab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4. Phase-by-Phase Execution Roadmap
- pipeline.py
- .classify
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- Architectural Refactoring Plan: Resolving Circular Dependencies
- Test Suite Stabilization Plan
- conftest.py
- temp_env
- rules/graphify.md
- workflows/graphify.md
- temp_env
- DiagnosticGenerator
- main.py
- .run
- min_max_scale
- test_phase4.py
- AIOpsRAGPipeline
- .rerank
- AGENTS.md
- .agents/rules/ponytail.md
- 4. Phase-by-Phase Execution Roadmap

## God Nodes (most connected - your core abstractions)
1. `AIOpsRAGPipeline` - 29 edges
2. `HybridRetriever` - 15 edges
3. `LexicalRetriever` - 15 edges
4. `DenseRetriever` - 14 edges
5. `DiagnosticGenerator` - 14 edges
6. `LogIngestor` - 14 edges
7. `AdaptiveQueryRouter` - 13 edges
8. `AIOpsBenchmarker` - 11 edges
9. `CrossEncoderReranker` - 11 edges
10. `AdaptiveFusionEngine` - 9 edges

## Surprising Connections (you probably didn't know these)
- `lifespan()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `process_query()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `reingest_logs()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `client()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  tests/test_phase4.py → src/pipeline.py
- `load_inmemory_pipeline()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  app.py → src/pipeline.py

## Import Cycles
- None detected.

## Communities (23 total, 9 thin omitted)

### Community 0 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

### Community 1 - "pipeline.py"
Cohesion: 0.10
Nodes (20): CrossEncoder, DenseRetriever, Any, HybridRetriever, LogIngestor, Any, LexicalRetriever, Any (+12 more)

### Community 3 - "🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps"
Cohesion: 0.29
Nodes (6): Adaptive Query-Type Routing in Hybrid RAG for AIOps, Installation & Setup, Key Features, Overview, System Architecture, Tech Stack

### Community 4 - "Architectural Refactoring Plan: Resolving Circular Dependencies"
Cohesion: 0.25
Nodes (7): Architectural Refactoring Plan: Resolving Circular Dependencies, Objective, Step 1: Clean the Presentation-to-Core Boundary, Step 2: Clean Level 1 Retrievers (Leaf Nodes), Step 3: Resolve the Fusion / Hybrid Retriever Entanglement, Step 4: Clean the Router, Step 5: Verification

### Community 5 - "Test Suite Stabilization Plan"
Cohesion: 0.29
Nodes (6): Objective, Step 1: Pytest Path Configuration, Step 2: Deterministic Environment Variables, Step 3: LLM Mocking Integration, Step 4: Verification, Test Suite Stabilization Plan

### Community 6 - "conftest.py"
Cohesion: 0.67
Nodes (3): mock_env_vars(), fixture, temp_env()

### Community 13 - "DiagnosticGenerator"
Cohesion: 0.39
Nodes (3): DiagnosticGenerator, Any, Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:…

### Community 15 - "main.py"
Cohesion: 0.18
Nodes (18): BaseModel, FastAPI, get, ChunkInfo, health_check(), HealthResponse, IngestResponse, lifespan() (+10 more)

### Community 30 - "min_max_scale"
Cohesion: 0.40
Nodes (3): ndarray, min_max_scale(), Any

### Community 44 - "test_phase4.py"
Cohesion: 0.17
Nodes (12): patch, client(), fixture, TestClient fixture executing FastAPI lifespan events (startup & shutdown)., Test GET /health returns 200 OK and pipeline readiness status., Test POST /api/v1/query with identifier-heavy query. Verifies query_type is…, Test POST /api/v1/query with conceptual query. Verifies query_type is…, Test POST /api/v1/query with an empty query triggers Pydantic min_length… (+4 more)

### Community 101 - "AIOpsRAGPipeline"
Cohesion: 0.11
Nodes (21): load_inmemory_pipeline(), Cached loader for in-memory pipeline instance. Uses @st.cache_resource to…, AIOpsBenchmarker, calculate_mrr_at_3(), calculate_precision_at_1(), main(), Any, Computes Precision@1 metric. Returns 1.0 if top reranked chunk ID is in… (+13 more)

### Community 113 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

## Knowledge Gaps
- **50 isolated node(s):** `graphify`, `Ponytail, lazy senior dev mode`, `Workflow: graphify`, `Ponytail, lazy senior dev mode`, `Problem Statement` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AIOpsRAGPipeline` connect `AIOpsRAGPipeline` to `pipeline.py`, `test_phase4.py`, `DiagnosticGenerator`, `main.py`, `.run`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Why does `DiagnosticGenerator` connect `DiagnosticGenerator` to `pipeline.py`, `AIOpsRAGPipeline`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `AIOpsRAGPipeline` (e.g. with `load_inmemory_pipeline()` and `AIOpsBenchmarker`) actually correct?**
  _`AIOpsRAGPipeline` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `HybridRetriever` (e.g. with `DenseRetriever` and `LexicalRetriever`) actually correct?**
  _`HybridRetriever` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `LexicalRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`LexicalRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `DenseRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`DenseRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `graphify`, `Ponytail, lazy senior dev mode`, `Workflow: graphify` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._