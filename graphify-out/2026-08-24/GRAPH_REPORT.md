# Graph Report - AIOps-adaptive-RAG  (2026-08-24)

## Corpus Check
- 11 files · ~2,728 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 65 nodes · 82 edges · 12 communities (6 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f448e69d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis
- test_phase2.py
- 4. Phase-by-Phase Execution Roadmap
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- LogIngestor
- ._min_max_scale
- .build_index
- .build_index
- rules/graphify.md
- workflows/graphify.md
- temp_env

## God Nodes (most connected - your core abstractions)
1. `LexicalRetriever` - 10 edges
2. `DenseRetriever` - 9 edges
3. `HybridRetriever` - 8 edges
4. `LogIngestor` - 7 edges
5. `Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis` - 7 edges
6. `4. Phase-by-Phase Execution Roadmap` - 7 edges
7. `🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps` - 6 edges
8. `test_retrieval()` - 5 edges
9. `1. Executive Summary` - 4 edges
10. `2. Technical Stack & AI Tooling` - 3 edges

## Surprising Connections (you probably didn't know these)
- `test_log_ingestor()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase2.py → src/ingest.py
- `test_retrieval()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase2.py → src/ingest.py
- `test_retrieval()` --calls--> `DenseRetriever`  [EXTRACTED]
  tests/test_phase2.py → src/dense_retriever.py
- `test_retrieval()` --calls--> `HybridRetriever`  [EXTRACTED]
  tests/test_phase2.py → src/hybrid_retriever.py
- `test_retrieval()` --calls--> `LexicalRetriever`  [EXTRACTED]
  tests/test_phase2.py → src/lexical_retriever.py

## Import Cycles
- None detected.

## Communities (12 total, 6 thin omitted)

### Community 0 - "Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis"
Cohesion: 0.14
Nodes (13): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown, Baseline vs. Proposed Model (+5 more)

### Community 1 - "test_phase2.py"
Cohesion: 0.44
Nodes (4): DenseRetriever, HybridRetriever, LexicalRetriever, test_retrieval()

### Community 2 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.29
Nodes (7): 4. Phase-by-Phase Execution Roadmap, Phase 1: Workspace & Tooling Setup (Days 1–2), Phase 2: Data Ingestion & Base Hybrid Engine (Days 3–6), Phase 3: Adaptive Query Router & Pipeline Integration (Days 7–10), Phase 4: Web Interface & Dashboard (Days 11–13), Phase 5: Experiments & Benchmarking (Days 14–17), Phase 6: Paper Writing & Publication (Days 18–21)

### Community 3 - "🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps"
Cohesion: 0.29
Nodes (6): 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps, 🚀 Installation & Setup, ✨ Key Features, 📖 Overview, 🧠 System Architecture, 🛠️ Tech Stack

### Community 4 - "LogIngestor"
Cohesion: 0.33
Nodes (3): LogIngestor, Any, test_log_ingestor()

## Knowledge Gaps
- **22 isolated node(s):** `graphify`, `Workflow: graphify`, `Problem Statement`, `Proposed Solution`, `Dual Deliverables` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis` connect `Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis` to `4. Phase-by-Phase Execution Roadmap`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Why does `LexicalRetriever` connect `test_phase2.py` to `.build_index`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `DenseRetriever` connect `test_phase2.py` to `.build_index`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `HybridRetriever` (e.g. with `DenseRetriever` and `LexicalRetriever`) actually correct?**
  _`HybridRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `graphify`, `Workflow: graphify`, `Problem Statement` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._