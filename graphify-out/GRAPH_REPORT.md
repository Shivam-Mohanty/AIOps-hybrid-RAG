# Graph Report - AIOps-adaptive-RAG  (2026-08-24)

## Corpus Check
- 17 files · ~4,180 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 115 nodes · 207 edges · 15 communities (8 shown, 7 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f448e69d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4. Phase-by-Phase Execution Roadmap
- test_phase3.py
- AIOpsRAGPipeline
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- LogIngestor
- ._min_max_scale
- LexicalRetriever
- .build_index
- rules/graphify.md
- workflows/graphify.md
- temp_env
- CrossEncoderReranker
- DiagnosticGenerator
- temp_env

## God Nodes (most connected - your core abstractions)
1. `HybridRetriever` - 17 edges
2. `LexicalRetriever` - 15 edges
3. `AIOpsRAGPipeline` - 15 edges
4. `DenseRetriever` - 14 edges
5. `DiagnosticGenerator` - 14 edges
6. `LogIngestor` - 14 edges
7. `AdaptiveQueryRouter` - 14 edges
8. `AdaptiveFusionEngine` - 11 edges
9. `CrossEncoderReranker` - 11 edges
10. `test_adaptive_fusion()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `test_adaptive_fusion()` --calls--> `AdaptiveFusionEngine`  [EXTRACTED]
  tests/test_phase3.py → src/fusion.py
- `test_generator()` --calls--> `DiagnosticGenerator`  [EXTRACTED]
  tests/test_phase3.py → src/generator.py
- `test_log_ingestor()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase2.py → src/ingest.py
- `test_retrieval()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase2.py → src/ingest.py
- `test_adaptive_fusion()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase3.py → src/ingest.py

## Import Cycles
- None detected.

## Communities (15 total, 7 thin omitted)

### Community 0 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

### Community 1 - "test_phase3.py"
Cohesion: 0.33
Nodes (4): DenseRetriever, HybridRetriever, test_retrieval(), test_adaptive_fusion()

### Community 2 - "AIOpsRAGPipeline"
Cohesion: 0.12
Nodes (15): AdaptiveFusionEngine, Any, Executes adaptive search. Returns: Dict with query metadata, routing…, Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust…, AIOpsRAGPipeline, Any, End-to-End Adaptive Hybrid RAG Pipeline for AIOps Log Diagnosis. Pipeline…, Factory method to instantiate and index the full pipeline with default… (+7 more)

### Community 3 - "🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps"
Cohesion: 0.29
Nodes (6): 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps, 🚀 Installation & Setup, ✨ Key Features, 📖 Overview, 🧠 System Architecture, 🛠️ Tech Stack

### Community 4 - "LogIngestor"
Cohesion: 0.33
Nodes (4): LogIngestor, Any, test_log_ingestor(), test_generator()

### Community 12 - "CrossEncoderReranker"
Cohesion: 0.22
Nodes (6): CrossEncoder, CrossEncoderReranker, Any, Reranks a list of candidate chunks. Args: query: The user query string.…, Reranks initial fused candidate log chunks using a Cross-Encoder model., test_reranker()

### Community 13 - "DiagnosticGenerator"
Cohesion: 0.39
Nodes (3): DiagnosticGenerator, Any, Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:…

## Knowledge Gaps
- **22 isolated node(s):** `graphify`, `Workflow: graphify`, `Problem Statement`, `Proposed Solution`, `Dual Deliverables` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DiagnosticGenerator` connect `DiagnosticGenerator` to `test_phase3.py`, `AIOpsRAGPipeline`, `LogIngestor`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Why does `AIOpsRAGPipeline` connect `AIOpsRAGPipeline` to `test_phase3.py`, `LogIngestor`, `LexicalRetriever`, `CrossEncoderReranker`, `DiagnosticGenerator`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Why does `CrossEncoderReranker` connect `CrossEncoderReranker` to `test_phase3.py`, `AIOpsRAGPipeline`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `HybridRetriever` (e.g. with `AdaptiveFusionEngine` and `DenseRetriever`) actually correct?**
  _`HybridRetriever` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `LexicalRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`LexicalRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 9 inferred relationships involving `AIOpsRAGPipeline` (e.g. with `DenseRetriever` and `AdaptiveFusionEngine`) actually correct?**
  _`AIOpsRAGPipeline` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `DenseRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`DenseRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._