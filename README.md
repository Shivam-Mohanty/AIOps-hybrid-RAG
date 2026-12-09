---
title: AIOps Adaptive RAG
emoji: 🔍
colorFrom: blue
colorTo: green
sdk: docker
app_port: 7860
---

#  Adaptive Query-Type Routing in Hybrid RAG for AIOps

![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
![FAISS](https://img.shields.io/badge/FAISS-Vector_Search-green)
![BM25](https://img.shields.io/badge/BM25-Lexical_Search-orange)
![Ollama](https://img.shields.io/badge/Ollama-Local_LLM-black)

##  Overview
Standard Retrieval-Augmented Generation (RAG) systems relying exclusively on vector embeddings (like FAISS) systematically fail on exact-match queries—such as error codes (`ERR_K8S_503`), hex values (`0x80004005`), or UUIDs found in IT system logs. 

This project implements an **AIOps Adaptive Hybrid RAG Pipeline**. Instead of using fixed fusion weights for dense and lexical search, it features a lightweight **Adaptive Query Router**. The router dynamically classifies incoming queries as either *Identifier-Heavy* or *Conceptual*, adjusting the retrieval fusion weights ($w_{lexical}$ vs. $w_{semantic}$) on the fly. 

This system is designed as both a **production-grade SRE diagnostic tool** and the foundation for an **academic systems research paper**.

##  Key Features
* **Adaptive Query Routing:** Detects hex codes, error patterns, and UUIDs via Regex to dynamically adjust search weighting.
* **Dual-Engine Retrieval:** Fuses Dense Vector Search (FAISS + `all-MiniLM-L6-v2`) with Lexical Search (BM25Okapi + custom tokenization).
* **Cross-Encoder Reranking:** Uses `ms-marco-MiniLM-L-6-v2` to jointly score and rerank the top merged candidates for maximum precision.
* **100% Local Execution:** Uses locally hosted SLMs (like `qwen2.5:3b` via Ollama) to guarantee zero data-leakage for sensitive company logs.
* **Automated Log Chunking:** Preserves log-trace context with sliding-window boundaries.

##  System Architecture

1. **Ingestion:** Raw system logs (e.g., Loghub, Kubernetes traces) are chunked and metadata-tagged with regex-extracted identifiers.
2. **Routing:** User query is classified $\rightarrow$ `IDENTIFIER_HEAVY` (Boost BM25) or `CONCEPTUAL` (Boost FAISS).
3. **Parallel Search:** FAISS and BM25 retrieve top candidates independently.
4. **Min-Max Fusion:** Scores are normalized and merged based on the Router's assigned weights.
5. **Reranking:** Cross-Encoder re-evaluates the top 15 chunks.
6. **Generation:** Grounded context is passed to the LLM to generate the diagnostic answer.

##  Tech Stack
* **Language:** Python 3.11
* **Retrieval & NLP:** `faiss-cpu`, `rank-bm25`, `sentence-transformers`
* **Local Inference:** `ollama`
* **Web UI / API:** Streamlit, FastAPI *(Upcoming Phase)*
* **Evaluation:** Pytest, custom benchmarking scripts

##  Installation & Setup

**1. Clone the repository:**
```bash
git clone [https://github.com/yourusername/aiops-adaptive-rag.git](https://github.com/yourusername/aiops-adaptive-rag.git)
cd aiops-adaptive-rag

 Academic Context & Acknowledgements
This project extends the hybrid retrieval architecture presented by Dalali et al. in "Hybrid Retrieval Augmented Generation: Reliable and Accurate Question Answering" (IEEE GAST, 2026).

While their baseline established the viability of CPU-friendly FAISS + BM25 + Cross-Encoder pipelines, this project addresses their explicit limitation of fixed fusion weights by introducing the dynamic, context-aware Adaptive Router specifically tuned for the AIOps domain.

Developed as a dual-purpose engineering portfolio project and systems research initiative.
