# Graph Report - AIOps-adaptive-RAG  (2026-08-27)

## Corpus Check
- 24 files · ~6,457 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 169 nodes · 282 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b71a1051`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4. Phase-by-Phase Execution Roadmap
- LexicalRetriever
- AIOpsRAGPipeline
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- Architectural Refactoring Plan: Resolving Circular Dependencies
- Test Suite Stabilization Plan
- conftest.py
- rules/graphify.md
- workflows/graphify.md
- test_phase3.py
- DiagnosticGenerator
- main.py
- HybridRetriever

## God Nodes (most connected - your core abstractions)
1. `AIOpsRAGPipeline` - 23 edges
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
- `lifespan()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `process_query()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `reingest_logs()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `load_inmemory_pipeline()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  app.py → src/pipeline.py
- `test_adaptive_fusion()` --calls--> `DenseRetriever`  [EXTRACTED]
  tests/test_phase3.py → src/dense_retriever.py

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

### Community 1 - "LexicalRetriever"
Cohesion: 0.13
Nodes (10): ndarray, DenseRetriever, Any, min_max_scale(), Any, LexicalRetriever, Any, fixture (+2 more)

### Community 2 - "AIOpsRAGPipeline"
Cohesion: 0.12
Nodes (19): load_inmemory_pipeline(), Cached loader for in-memory pipeline instance. Uses @st.cache_resource to…, cache_resource, patch, AIOpsRAGPipeline, End-to-End Adaptive Hybrid RAG Pipeline for AIOps Log Diagnosis. Pipeline…, Factory method to instantiate and index the full pipeline with default…, test_full_pipeline() (+11 more)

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

### Community 12 - "test_phase3.py"
Cohesion: 0.12
Nodes (12): CrossEncoder, LogIngestor, Any, CrossEncoderReranker, Any, Reranks a list of candidate chunks. Args: query: The user query string.…, Reranks initial fused candidate log chunks using a Cross-Encoder model., test_log_ingestor() (+4 more)

### Community 13 - "DiagnosticGenerator"
Cohesion: 0.33
Nodes (3): DiagnosticGenerator, Any, Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:…

### Community 15 - "main.py"
Cohesion: 0.18
Nodes (18): BaseModel, FastAPI, get, ChunkInfo, health_check(), HealthResponse, IngestResponse, lifespan() (+10 more)

### Community 18 - "HybridRetriever"
Cohesion: 0.15
Nodes (11): HybridRetriever, AdaptiveFusionEngine, Any, Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust…, Executes the full pipeline for a given user query., AdaptiveQueryRouter, Any, Classifies query into IDENTIFIER_HEAVY or CONCEPTUAL. Returns: Dict containing… (+3 more)

## Knowledge Gaps
- **33 isolated node(s):** `graphify`, `Workflow: graphify`, `Problem Statement`, `Proposed Solution`, `Dual Deliverables` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AIOpsRAGPipeline` connect `AIOpsRAGPipeline` to `LexicalRetriever`, `test_phase3.py`, `DiagnosticGenerator`, `main.py`, `HybridRetriever`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Why does `DiagnosticGenerator` connect `DiagnosticGenerator` to `AIOpsRAGPipeline`, `HybridRetriever`, `test_phase3.py`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Why does `CrossEncoderReranker` connect `test_phase3.py` to `AIOpsRAGPipeline`, `HybridRetriever`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `AIOpsRAGPipeline` (e.g. with `load_inmemory_pipeline()` and `lifespan()`) actually correct?**
  _`AIOpsRAGPipeline` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `HybridRetriever` (e.g. with `DenseRetriever` and `LexicalRetriever`) actually correct?**
  _`HybridRetriever` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `LexicalRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`LexicalRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `DenseRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`DenseRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._