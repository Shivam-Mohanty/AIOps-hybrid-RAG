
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

Here is the complete implementation plan and prompt to hand directly to Google Antigravity to build the Next.js frontend for your **AIOps Diagnostic Assistant**.

Save this text as **`FRONTEND_PLAN.md`** in your project root, and then prompt your agent with:

> *"Please read `FRONTEND_PLAN.md` and scaffold and build the Next.js frontend application."*

---

# Phase 6 Frontend Implementation Plan: Next.js + Tailwind CSS AIOps Assistant

## Objective
Build a modern, enterprise-grade dark-mode web application in `frontend/` powered by Next.js 14/15, TypeScript, Tailwind CSS, Lucide icons, and Recharts. The UI will connect to the FastAPI backend (`http://localhost:8000`) and visually showcase the Adaptive Hybrid RAG engine as an interactive "Glass Box" tool.

---

## 1. Project Scaffolding

1. Initialize Next.js project inside `frontend/`:
   npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm



2. Install supporting UI libraries inside `frontend/`:

cd frontend
npm install lucide-react clsx tailwind-merge recharts react-markdown




3. Update `main.py` in the root repository to ensure `CORSMiddleware` explicitly permits `http://localhost:3000`:

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "[http://127.0.0.1:3000](http://127.0.0.1:3000)"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


## 2. Design System & Theme Specifications

* **Palette:** Deep Obsidian Dark Theme (`bg-[#0B0F19]`, card surfaces `bg-[#111827]/80` with subtle border glows `border-slate-800`).
* **Accents:**
* Lexical / Identifier Mode: Emerald green (`#10B981`)
* Dense / Semantic Mode: Indigo / Cyan (`#6366F1` / `#06B6D4`)
* Error & Warning badges: Rose / Amber (`#F43F5E` / `#F59E0B`)



---

## 3. Component Hierarchy (`frontend/src/components/`)

### 1. `Header.tsx`

* Top navigation bar with app logo and system status probe.
* Queries `http://localhost:8000/health` on load to show a live green badge (`● API Connected`) or red badge (`○ Offline`).
* Tab switcher: **⚡ Live Incident Investigation** vs **📊 Research & Benchmark Metrics**.

### 2. `PresetBar.tsx`

* Quick-access SRE incident buttons to immediately populate the search input:
* 🏷️ `ERR_K8S_503 pod OOMKilled in namespace prod`
* 🏷️ `Database connection timeout 0x80004005 in auth`
* 🏷️ `High memory usage and CPU throttling causing latency`
* 🏷️ `Microservice unable to process incoming HTTP requests`



### 3. `GlassBoxRoutingCard.tsx` (Core Visual Differentiator)

* Displays the real-time routing decision returned by `/api/v1/query`:
* **Classification Pill:** `IDENTIFIER_HEAVY` (Green badge) vs `CONCEPTUAL` (Purple badge).
* **Dual Weight Progress Gauge:** Visual split bar showing $w_{\text{lexical}}$ (e.g., 80%) vs $w_{\text{dense}}$ (e.g., 20%).
* **Extracted Identifier Badges:** Renders any regex-extracted error codes, hex strings, or UUIDs as highlighted tags.



### 4. `DiagnosticReportCard.tsx`

* Renders the LLM-generated diagnostic output with Markdown styling.
* Displays model provider tag (e.g., `qwen2.5:3b (Local SLM)` or `gemini-1.5-flash`) and an execution latency badge (e.g., `⚡ 124ms`).

### 5. `LogEvidenceInspector.tsx`

* Collapsible cards displaying the top-5 reranked log chunks.
* Shows:
* Cross-Encoder relevance score bar.
* Source file badge and line numbers (e.g., `OpenStack_2k.log : Lines 142–147`).
* Monospace log text container with syntax-highlighted error lines.



### 6. `BenchmarkDashboard.tsx` (Tab 2)

* Visualizes the empirical evaluation results from Phase 5:
* **Top Metric Cards:**
* Identifier Precision@1: **4.0% $\rightarrow$ 58.0%** (+1,350% Gain 🚀)
* Identifier MRR@3: **0.040 $\rightarrow$ 0.603** (+0.563 Boost)
* Overall Precision@1: **38.0% $\rightarrow$ 65.0%** (+71.0% Gain)


* **Recharts Bar Chart:** Side-by-side comparison of *Dalali et al. Fixed Baseline (0.7/0.3)* vs *Proposed Adaptive Router*.



---

## 4. API Integration Layer (`frontend/src/lib/api.ts`)


export interface QueryResponse {
  query: string;
  routing: {
    query_type: 'IDENTIFIER_HEAVY' | 'CONCEPTUAL';
    w_lexical: number;
    w_dense: number;
    extracted_identifiers: string[];
  };
  reranked_chunks: Array<{
    chunk_id: string;
    text: string;
    file_path: string;
    start_line: number;
    end_line: number;
    score: number;
  }>;
  diagnostic_output: string;
  provider: string;
  latency_ms?: number;
}

export async function runQuery(query: string): Promise<QueryResponse> {
  const res = await fetch('http://localhost:8000/api/v1/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, top_k_fusion: 15, top_k_rerank: 5 }),
  });
  if (!res.ok) throw new Error('Query execution failed');
  return res.json();
}



---

## 5. Verification & Launch

1. Start FastAPI backend:

venv\Scripts\python -m uvicorn main:app --port 8000




2. Start Next.js frontend:
cd frontend && npm run dev



3. Open `http://localhost:3000`, test preset clicks, verify weight meters transition smoothly, and confirm the Benchmark tab renders charts.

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

