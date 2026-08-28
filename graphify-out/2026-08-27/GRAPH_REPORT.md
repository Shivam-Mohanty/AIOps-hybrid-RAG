# Graph Report - AIOps-adaptive-RAG  (2026-08-25)

## Corpus Check
- 21 files · ~6,021 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 156 nodes · 264 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `50e1adc0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4. Phase-by-Phase Execution Roadmap
- test_phase3.py
- AIOpsRAGPipeline
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- Architectural Refactoring Plan: Resolving Circular Dependencies
- min_max_scale
- .build_index
- .build_index
- rules/graphify.md
- workflows/graphify.md
- CrossEncoderReranker
- DiagnosticGenerator
- temp_env
- main.py
- test_phase4.py
- AdaptiveQueryRouter

## God Nodes (most connected - your core abstractions)
1. `AIOpsRAGPipeline` - 20 edges
2. `HybridRetriever` - 15 edges
3. `LexicalRetriever` - 15 edges
4. `DenseRetriever` - 14 edges
5. `DiagnosticGenerator` - 14 edges
6. `LogIngestor` - 14 edges
7. `AdaptiveQueryRouter` - 13 edges
8. `CrossEncoderReranker` - 11 edges
9. `AdaptiveFusionEngine` - 9 edges
10. `process_query()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `process_query()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `reingest_logs()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `load_inmemory_pipeline()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  app.py → src/pipeline.py
- `lifespan()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `test_generator()` --calls--> `DiagnosticGenerator`  [EXTRACTED]
  tests/test_phase3.py → src/generator.py

## Import Cycles
- None detected.

## Communities (17 total, 5 thin omitted)

### Community 0 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

### Community 1 - "test_phase3.py"
Cohesion: 0.19
Nodes (11): DenseRetriever, HybridRetriever, LogIngestor, Any, LexicalRetriever, fixture, temp_env(), test_log_ingestor() (+3 more)

### Community 2 - "AIOpsRAGPipeline"
Cohesion: 0.23
Nodes (10): load_inmemory_pipeline(), Cached loader for in-memory pipeline instance. Uses @st.cache_resource to…, cache_resource, FastAPI, lifespan(), Application lifespan manager. Builds and initializes the AIOps Adaptive RAG…, AIOpsRAGPipeline, End-to-End Adaptive Hybrid RAG Pipeline for AIOps Log Diagnosis. Pipeline… (+2 more)

### Community 3 - "🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps"
Cohesion: 0.29
Nodes (6): Adaptive Query-Type Routing in Hybrid RAG for AIOps, Installation & Setup, Key Features, Overview, System Architecture, Tech Stack

### Community 4 - "Architectural Refactoring Plan: Resolving Circular Dependencies"
Cohesion: 0.25
Nodes (7): Architectural Refactoring Plan: Resolving Circular Dependencies, Objective, Step 1: Clean the Presentation-to-Core Boundary, Step 2: Clean Level 1 Retrievers (Leaf Nodes), Step 3: Resolve the Fusion / Hybrid Retriever Entanglement, Step 4: Clean the Router, Step 5: Verification

### Community 5 - "min_max_scale"
Cohesion: 0.40
Nodes (3): ndarray, min_max_scale(), Any

### Community 12 - "CrossEncoderReranker"
Cohesion: 0.22
Nodes (6): CrossEncoder, CrossEncoderReranker, Any, Reranks a list of candidate chunks. Args: query: The user query string.…, Reranks initial fused candidate log chunks using a Cross-Encoder model., test_reranker()

### Community 13 - "DiagnosticGenerator"
Cohesion: 0.39
Nodes (3): DiagnosticGenerator, Any, Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:…

### Community 15 - "main.py"
Cohesion: 0.23
Nodes (15): BaseModel, get, ChunkInfo, health_check(), HealthResponse, IngestResponse, process_query(), QueryRequest (+7 more)

### Community 16 - "test_phase4.py"
Cohesion: 0.17
Nodes (11): client(), fixture, Test GET /health returns 200 OK and pipeline readiness status., Test POST /api/v1/query with identifier-heavy query. Verifies query_type is…, Test POST /api/v1/query with conceptual query. Verifies query_type is…, Test POST /api/v1/query with an empty query triggers Pydantic min_length…, TestClient fixture executing FastAPI lifespan events (startup & shutdown)., test_health_check() (+3 more)

### Community 18 - "AdaptiveQueryRouter"
Cohesion: 0.15
Nodes (9): AdaptiveFusionEngine, Any, Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust…, Executes the full pipeline for a given user query., AdaptiveQueryRouter, Any, Classifies query into IDENTIFIER_HEAVY or CONCEPTUAL. Returns: Dict containing…, Adaptive Query Router for AIOps Log Diagnosis. Inspects queries for exact… (+1 more)

## Knowledge Gaps
- **28 isolated node(s):** `graphify`, `Workflow: graphify`, `Problem Statement`, `Proposed Solution`, `Dual Deliverables` (+23 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AIOpsRAGPipeline` connect `AIOpsRAGPipeline` to `test_phase3.py`, `CrossEncoderReranker`, `DiagnosticGenerator`, `main.py`, `AdaptiveQueryRouter`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Why does `DiagnosticGenerator` connect `DiagnosticGenerator` to `test_phase3.py`, `AIOpsRAGPipeline`, `AdaptiveQueryRouter`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Why does `CrossEncoderReranker` connect `CrossEncoderReranker` to `test_phase3.py`, `AIOpsRAGPipeline`, `AdaptiveQueryRouter`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `AIOpsRAGPipeline` (e.g. with `load_inmemory_pipeline()` and `lifespan()`) actually correct?**
  _`AIOpsRAGPipeline` has 12 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `HybridRetriever` (e.g. with `DenseRetriever` and `LexicalRetriever`) actually correct?**
  _`HybridRetriever` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `LexicalRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`LexicalRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `DenseRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`DenseRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._