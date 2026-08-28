
# Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis
> **Project & Research Plan**
> *A Dual-Purpose Portfolio Project & IEEE-Style Systems Research Paper*

---

## 1. Executive Summary

### Problem Statement
Standard Retrieval-Augmented Generation (RAG) systems relying exclusively on vector/dense embeddings (e.g., FAISS) systematically fail on exact-match queries such as error codes (`ERR_K8S_503`), hex values (`0x80004005`), UUIDs, and variable names. Conversely, lexical search engines (BM25) excel at exact keyword matching but lack semantic understanding. Fixed hybrid fusion strategies (e.g., 70% dense / 30% lexical) treat all queries identically, leading to suboptimal retrieval precision and higher hallucination rates during AIOps incident investigation.

### Proposed Solution
An **AIOps Adaptive Hybrid RAG Pipeline** equipped with a lightweight **Adaptive Query Router**. The router dynamically classifies incoming queries into **Identifier-Heavy** or **Conceptual** categories and adjusts the retrieval fusion weights ($w_{\text{lexical}}$ vs. $w_{\text{semantic}}$) on the fly. Candidates are subsequently re-ranked using a Cross-Encoder before being synthesized into an actionable diagnostic response by a local Large Language Model (LLM).

### Dual Deliverables
1. **Engineering Portfolio Project:** An open-source, production-ready AIOps Diagnostic Assistant featuring a "Glass Box" Streamlit UI that visualizes internal routing decisions, a FastAPI backend, local Ollama/Gemini integration, and automated log processing.
2. **Academic Research Paper:** A benchmark study comparing fixed-weight hybrid RAG (Dalali et al., IEEE GAST 2026) against our dynamic adaptive router across Precision@1, MRR@3, and p95 latency.

---

## 2. Technical Stack & AI Tooling

### AI Tooling Breakdown
* **Me (Gemini):** High-level architecture, paper drafting, research methodology, and troubleshooting.
* **Google Antigravity:** Agentic IDE workspace for code generation, terminal execution, file scaffold creation, and automated test execution.
* **Google AI Studio:** Prompt engineering, JSON schema validation, and free Gemini API access.

### System Architecture Stack
* **Language & Runtime:** Python 3.11+
* **Vector Database:** FAISS (`faiss-cpu`) with `sentence-transformers/all-MiniLM-L6-v2`
* **Lexical Search:** `rank-bm25` (BM25Okapi) with custom regex tokenization
* **Reranker:** `cross-encoder/ms-marco-MiniLM-L-6-v2`
* **Local LLM Engine:** Ollama (`qwen2.5:3b` / `llama3.2:3b`)
* **Cloud LLM Backup:** Google Gemini API (via Google AI Studio)
* **Frontend / Backend:** Streamlit, FastAPI, Uvicorn
* **Orchestration:** LangGraph / Custom Python State Machine

---

## 3. High-Level System Architecture Flow

[ User Query / SRE Input ]
│
▼
┌───────────────────────────────────────┐
│   Stage 1: Adaptive Query Router      │
│  (Regex / Pattern Pattern Matching)   │
└──────────────────┬────────────────────┘
│
┌─────────┴─────────┐
▼                   ▼
[ IDENTIFIER_HEAVY ]   [ CONCEPTUAL ]
w_lexical = 0.8        w_lexical = 0.2
w_dense   = 0.2        w_dense   = 0.8
│                   │
└─────────┬─────────┘
│
▼
┌───────────────────────────────────────┐
│     Stage 2: Parallel Retrieval       │
│   FAISS (Dense)  ||  BM25 (Lexical)   │
└──────────────────┬────────────────────┘
│
▼
┌───────────────────────────────────────┐
│    Stage 3: Min-Max Score Fusion      │
│  s = (w_dense * s_d) + (w_lex * s_l)  │
└──────────────────┬────────────────────┘
│
▼
┌───────────────────────────────────────┐
│   Stage 4: Cross-Encoder Reranking    │
│   (ms-marco-MiniLM-L-6-v2 Top-15)     │
└──────────────────┬────────────────────┘
│
▼
┌───────────────────────────────────────┐
│    Stage 5: Grounded LLM Generation   │
│       (Ollama qwen2.5:3b / Gemini)    │
└───────────────────────────────────────┘

---

## 4. Phase-by-Phase Execution Roadmap

### Phase 1: Workspace & Tooling Setup (Days 1–2)
* [x] Initialize project repository: `aiops-adaptive-rag`
* [x] Configure virtual environment (`venv`) and install dependencies via `requirements.txt`
* [x] Install and verify local **Ollama** setup with `qwen2.5:3b`
* [x] Obtain and test free API Key from **Google AI Studio**
* [x] Create initial directory structure (`src/`, `data/`, `tests/`, `cache/`)

### Phase 2: Data Ingestion & Base Hybrid Engine (Days 3–6)
* [x] **Day 3 (Data Ingestion):** Build `src/ingest.py` to chunk log files by 5-line window boundaries and extract error codes/identifiers into JSON metadata using regex.
* [x] **Day 4 (Dense Search):** Build `src/dense_retriever.py` with FAISS (`all-MiniLM-L6-v2`) using $L_2$-normalized inner product search.
* [x] **Day 5 (Lexical Search):** Build `src/lexical_retriever.py` with `rank_bm25` using regex tokenization to preserve error strings.
* [x] **Day 6 (Score Fusion):** Build `src/hybrid_retriever.py` implementing Min-Max normalization and weighted score merging.

### Phase 3: Adaptive Query Router & Pipeline Integration (Days 7–10)
* [x] **Day 7 (Router Logic):** Build `src/router.py` to inspect queries for exact error codes, hex tokens (`0x*`), or UUIDs and tag queries as `IDENTIFIER_HEAVY` vs. `CONCEPTUAL`.
* [x] **Day 8 (Dynamic Fusion):** Connect router output to `src/fusion.py` to automatically adjust weights ($0.8 / 0.2$ vs $0.2 / 0.8$).
* [x] **Day 9 (Reranking):** Implement `src/reranker.py` using `ms-marco-MiniLM-L-6-v2` over top-15 fused candidates.
* [x] **Day 10 (Generation):** Implement `src/generator.py` feeding context into local Ollama (`qwen2.5:3b`) or Gemini API.

### Phase 4: Web Interface & Dashboard (Days 11–13)
* [x] Implement test stabilization protocol (`conftest.py`, Pytest configuration, LLM mocking).
* [ ] Wrap API logic in FastAPI (`main.py`) for REST endpoint execution.
* [ ] Build "Glass Box" Streamlit UI in `app.py`:
  * **Dynamic Router Badge:** Visual indicator for `IDENTIFIER_HEAVY` vs `CONCEPTUAL`.
  * **Live Fusion Weight Meters:** Progress bars visualizing the $w_{\text{lexical}}$ vs. $w_{\text{dense}}$ split.
  * **Extracted Entity Tags:** Highlighted regex matches from the query.
  * **SRE Incident Presets:** Sidebar with 4 one-click pre-configured queries for live demonstrations.
  * **Evidence Inspector:** Expandable UI component revealing the top reranked log chunks.

### Phase 5: Experiments & Benchmarking (Days 14–17)
* [ ] Create a benchmark dataset of 100 queries (50 conceptual, 50 error-code/identifier heavy).
* [ ] Build `benchmark.py` comparing **Fixed 0.7/0.3 Baseline** vs. **Our Adaptive Router**.
* [ ] Calculate metrics: **Precision@1**, **MRR@3** (Mean Reciprocal Rank), and **p95 Latency**.
* [ ] Export benchmark statistics to `results/benchmark_summary.json`.
* [ ] Update `app.py` to include a "Research Metrics" tab with bar charts visualizing the benchmark improvements.

### Phase 6: Paper Writing & Publication (Days 18–21)
* [ ] Draft paper structure using IEEE conference template.
* [ ] Write **Introduction**, **Related Work** (citing Dalali et al., IEEE GAST 2026), **System Architecture**, **Evaluation**, and **Conclusion**.
* [ ] Record a 15-second demonstration GIF of the "Glass Box" UI for the repository.
* [ ] Push clean code, GIF, and `README.md` to public GitHub repository.
* [ ] Submit pre-print draft to **arXiv.org**.

---

## 5. Research Methodology & Benchmarking

### Research Title Strategy
> **"Adaptive Query-Type Routing in Hybrid RAG for Automated AIOps Incident Diagnosis"**

### Baseline vs. Proposed Model
| Metric | Fixed Hybrid Baseline (Dalali et al., 2026) | Our Proposed Adaptive Hybrid RAG |
|---|---|---|
| **Fusion Weights** | Fixed ($0.7 \text{ Semantic} / 0.3 \text{ Lexical}$) | Dynamic ($0.8/0.2$ based on Query Type) |
| **Error Code Handling** | Moderate precision loss due to fixed semantic dominance | High Precision@1 via BM25 score boost |
| **Target Metrics** | nDCG@3: 0.790, MRR@3: 0.945 | Targeted improvement in Precision@1 on identifier queries |

---

## 6. Repository Layout Blueprint

aiops-adaptive-rag/
├── PLAN.md                     <-- Master strategy document
├── README.md                   <-- Portfolio & resume overview (includes UI GIF)
├── requirements.txt            <-- Project dependencies
├── .env.example                <-- Environment variable template
├── pytest.ini                  <-- Test suite configuration
├── app.py                      <-- Streamlit web interface ("Glass Box")
├── main.py                     <-- FastAPI REST interface
├── benchmark.py                <-- Paper experiment runner
├── data/
│   ├── raw/                    <-- Sample log files (Loghub / K8s)
│   └── processed/              <-- Processed chunked JSON logs
├── src/
│   ├── ingest.py               <-- Log parsing & chunking
│   ├── dense_retriever.py      <-- FAISS embedding engine
│   ├── lexical_retriever.py    <-- BM25 search engine
│   ├── router.py               <-- Adaptive query classifier
│   ├── fusion.py               <-- Min-Max score normalizer
│   ├── reranker.py             <-- Cross-Encoder reranker
│   ├── pipeline.py             <-- Central RAG orchestrator
│   └── generator.py            <-- Ollama / Gemini LLM interface
└── tests/
    ├── conftest.py             <-- Pytest fixtures and env mocks
    ├── test_phase2.py          <-- Automated pipeline tests
    ├── test_phase3.py
    └── test_phase4.py

