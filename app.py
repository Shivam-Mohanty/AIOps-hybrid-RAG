import time
import os
import json
import requests
import streamlit as st
from src.pipeline import AIOpsRAGPipeline

# Streamlit Page Configuration
st.set_page_config(
    page_title="AIOps Diagnostic Assistant",
    page_icon="🔍",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for modern, premium AIOps Dashboard styling
st.markdown("""
<style>
    /* Metric Cards */
    .metric-card {
        background-color: #1E293B;
        border-radius: 10px;
        padding: 15px;
        border: 1px solid #334155;
        margin-bottom: 10px;
    }
    .badge-identifier {
        background-color: #991B1B;
        color: #FCA5A5;
        padding: 4px 12px;
        border-radius: 12px;
        font-weight: 600;
        font-size: 0.9em;
    }
    .badge-conceptual {
        background-color: #1E40AF;
        color: #93C5FD;
        padding: 4px 12px;
        border-radius: 12px;
        font-weight: 600;
        font-size: 0.9em;
    }
    .tag-token {
        background-color: #374151;
        color: #F3F4F6;
        padding: 2px 8px;
        border-radius: 6px;
        font-family: monospace;
        font-size: 0.85em;
        margin-right: 4px;
    }
    .chunk-box {
        background-color: #0F172A;
        border-left: 4px solid #3B82F6;
        padding: 12px;
        border-radius: 4px;
        font-family: 'Courier New', Courier, monospace;
        font-size: 0.88em;
        white-space: pre-wrap;
        margin-bottom: 10px;
    }
</style>
""", unsafe_allow_html=True)


# Cached Pipeline Loader to avoid model re-initialization on UI reruns
@st.cache_resource(show_spinner="Loading FAISS & Cross-Encoder Neural Models...")
def load_inmemory_pipeline():
    """
    Cached loader for in-memory pipeline instance.
    Uses @st.cache_resource to retain loaded models across Streamlit re-renders.
    """
    return AIOpsRAGPipeline.build_default()


# Sidebar Configuration & Backend Selection
st.sidebar.title("⚡ AIOps Control Panel")
st.sidebar.markdown("---")

execution_mode = st.sidebar.radio(
    "Execution Mode",
    options=["FastAPI REST API", "Direct Python (In-Memory)"],
    help="Select whether to send requests to the FastAPI REST backend or execute directly in Python."
)

api_url = "http://localhost:8000"
if execution_mode == "FastAPI REST API":
    api_url = st.sidebar.text_input("FastAPI Base URL", value="http://localhost:8000")
    # Backend Health Check
    try:
        res = requests.get(f"{api_url}/health", timeout=2)
        if res.status_code == 200 and res.json().get("pipeline_ready"):
            st.sidebar.success("🟢 FastAPI Backend Online")
        else:
            st.sidebar.warning("🟡 Backend Initializing...")
    except Exception:
        st.sidebar.error("🔴 Backend Offline (Make sure main.py is running)")

st.sidebar.markdown("---")
st.sidebar.subheader("Retrieval Parameters")
top_k_fusion = st.sidebar.slider("Top-K Fusion Candidates", min_value=5, max_value=30, value=15)
top_k_rerank = st.sidebar.slider("Top-K Reranked Chunks", min_value=1, max_value=10, value=5)


# Application Header
st.title("🛡️ AIOps Adaptive Hybrid RAG Diagnostic Assistant")
st.caption("Dynamic Query Routing • Min-Max Score Fusion • Cross-Encoder Reranking • Local/Cloud Synthesis")
st.markdown("---")

tab1, tab2 = st.tabs(["⚡ Live Diagnostic Pipeline", "📊 Research Metrics & Benchmarks"])

with tab1:
    # Quick Preset Sample Queries
    st.markdown("**Quick Test Presets:**")
    col_preset1, col_preset2, col_preset3, col_preset4 = st.columns(4)

    preset_query = ""
    if col_preset1.button("🚨 Identifier: ERR_K8S_503"):
        preset_query = "ERR_K8S_503 Kubernetes pod OOMKilled crash in prod namespace"
    if col_preset2.button("🔑 Identifier: 0x80004005"):
        preset_query = "Database connection timeout 0x80004005 auth service failure"
    if col_preset3.button("🧠 Conceptual: Memory Spike"):
        preset_query = "High memory usage and latency spikes in backend service"
    if col_preset4.button("🧠 Conceptual: Cascading Failures"):
        preset_query = "Microservice unable to process incoming requests due to thread pool exhaustion"

    # Query Input
    user_query = st.text_area(
        "Enter Incident Log Query or Diagnostic Question:",
        value=preset_query if preset_query else "",
        height=80,
        placeholder="e.g. ERR_K8S_503 pod crashed with exit code 137..."
    )

    submit_button = st.button("🚀 Run Adaptive Diagnosis", type="primary", use_container_width=True)

    if submit_button or preset_query:
        if not user_query.strip():
            st.error("Please enter a valid non-empty query string.")
        else:
            with st.spinner("Processing query through Adaptive Hybrid RAG Pipeline..."):
                pipeline_data = None
                error_msg = None

                if execution_mode == "FastAPI REST API":
                    try:
                        payload = {
                            "query": user_query.strip(),
                            "top_k_fusion": top_k_fusion,
                            "top_k_rerank": top_k_rerank
                        }
                        response = requests.post(f"{api_url}/api/v1/query", json=payload, timeout=30)
                        if response.status_code == 200:
                            pipeline_data = response.json()
                        else:
                            error_msg = f"API Error {response.status_code}: {response.text}"
                    except Exception as ex:
                        error_msg = f"Failed to connect to FastAPI REST server at {api_url}. Error: {str(ex)}"
                else:
                    # Direct Python In-Memory mode using cached pipeline
                    try:
                        start_t = time.perf_counter()
                        pipe = load_inmemory_pipeline()
                        raw_out = pipe.run(
                            query=user_query.strip(),
                            top_k_fusion=top_k_fusion,
                            top_k_rerank=top_k_rerank
                        )
                        elapsed_ms = round((time.perf_counter() - start_t) * 1000, 2)

                        # Transform in-memory output to unified format
                        formatted_chunks = []
                        chunks = raw_out.get("reranked_chunks", [])
                        scores = raw_out.get("rerank_scores", [])
                        for idx, chunk in enumerate(chunks):
                            sc = scores[idx] if idx < len(scores) else 0.0
                            formatted_chunks.append({
                                "text": chunk.get("text", ""),
                                "file_path": chunk.get("file_path", ""),
                                "start_line": chunk.get("start_line", 0),
                                "end_line": chunk.get("end_line", 0),
                                "score": round(float(sc), 4)
                            })

                        pipeline_data = {
                            "query": user_query.strip(),
                            "routing": {
                                "query_type": raw_out["query_type"],
                                "w_lexical": raw_out["routing_weights"]["w_lexical"],
                                "w_dense": raw_out["routing_weights"]["w_dense"],
                                "extracted_identifiers": raw_out["extracted_identifiers"]
                            },
                            "fused_count": raw_out["fused_count"],
                            "reranked_chunks": formatted_chunks,
                            "diagnostic_output": raw_out["diagnostic_output"],
                            "provider": raw_out["provider"],
                            "latency_ms": elapsed_ms
                        }
                    except Exception as ex:
                        error_msg = f"In-Memory Execution Error: {str(ex)}"

            if error_msg:
                st.error(error_msg)
            elif pipeline_data:
                routing = pipeline_data["routing"]
                q_type = routing["query_type"]
                w_lex = routing["w_lexical"]
                w_dense = routing["w_dense"]
                identifiers = routing["extracted_identifiers"]
                latency = pipeline_data["latency_ms"]
                provider = pipeline_data["provider"]

                st.subheader("📊 Adaptive Classification & Diagnostic Metrics")
                m_col1, m_col2, m_col3, m_col4 = st.columns(4)

                with m_col1:
                    st.metric(label="Query Classification", value=q_type)
                    if q_type == "IDENTIFIER_HEAVY":
                        st.markdown('<span class="badge-identifier">BM25 Lexical Boosted</span>', unsafe_allow_html=True)
                    else:
                        st.markdown('<span class="badge-conceptual">FAISS Semantic Boosted</span>', unsafe_allow_html=True)

                with m_col2:
                    st.metric(label="Fusion Weights (Lex / Dense)", value=f"{w_lex:.1f} / {w_dense:.1f}")
                    st.progress(w_lex, text=f"Lexical Weight: {int(w_lex*100)}%")

                with m_col3:
                    st.metric(label="End-to-End Latency", value=f"{latency} ms")
                    st.caption(f"Backend Mode: {execution_mode}")

                with m_col4:
                    st.metric(label="LLM Provider", value=provider.upper())
                    st.caption("Local / Cloud Grounded")

                if identifiers:
                    st.markdown("**Extracted Error Identifiers:** " + " ".join([f'<span class="tag-token">{ident}</span>' for ident in identifiers]), unsafe_allow_html=True)

                st.markdown("---")

                # Diagnostic Answer
                st.subheader("💡 Diagnostic Synthesis & Root Cause Analysis")
                st.markdown(pipeline_data["diagnostic_output"])

                st.markdown("---")

                # Log Chunks Inspector
                st.subheader(f"📄 Retrieved & Reranked Log Chunks (Top {len(pipeline_data['reranked_chunks'])})")
                
                for i, chunk_info in enumerate(pipeline_data["reranked_chunks"], start=1):
                    score = chunk_info["score"]
                    file_p = chunk_info.get("file_path", "log_data")
                    start_l = chunk_info.get("start_line", 0)
                    end_l = chunk_info.get("end_line", 0)
                    
                    with st.expander(f"Chunk #{i} | Relevancy Score: {score:.4f} | {file_p} (L{start_l}-L{end_l})"):
                        st.code(chunk_info["text"], language="log")

with tab2:
    st.header("📊 Empirical Research Metrics & Benchmarks")
    st.markdown("""
    Comparative empirical evaluation comparing the **Adaptive Query Router** against a **Fixed Hybrid Baseline** (0.7 Semantic / 0.3 Lexical)
    across a ground-truth dataset of 100 AIOps queries (50 Identifier-Heavy, 50 Conceptual).
    """)

    summary_path = "results/benchmark_summary.json"
    if not os.path.exists(summary_path):
        st.warning("⚠️ Benchmark summary file (`results/benchmark_summary.json`) not found. Run `python benchmark.py` to generate evaluation results.")
    else:
        with open(summary_path, "r", encoding="utf-8") as f:
            bench_data = json.load(f)

        metrics = bench_data.get("metrics", {})
        baseline = metrics.get("baseline", {})
        adaptive = metrics.get("adaptive", {})
        improvements = metrics.get("improvements", {})

        st.subheader("🎯 Comparative Metric Highlights")

        c1, c2, c3, c4 = st.columns(4)
        with c1:
            b_p1 = baseline.get("overall", {}).get("precision_at_1", 0)
            a_p1 = adaptive.get("overall", {}).get("precision_at_1", 0)
            p1_gain = improvements.get("overall_precision_at_1_gain_pct", 0)
            st.metric("Overall Precision@1", f"{a_p1:.2%}", delta=f"{p1_gain:+.1f}% vs Baseline")

        with c2:
            b_id_p1 = baseline.get("identifier_heavy", {}).get("precision_at_1", 0)
            a_id_p1 = adaptive.get("identifier_heavy", {}).get("precision_at_1", 0)
            id_gain = improvements.get("identifier_heavy_precision_at_1_gain_pct", 0)
            st.metric("Identifier Precision@1", f"{a_id_p1:.2%}", delta=f"{id_gain:+.1f}% vs Baseline")

        with c3:
            b_mrr = baseline.get("overall", {}).get("mrr_at_3", 0)
            a_mrr = adaptive.get("overall", {}).get("mrr_at_3", 0)
            mrr_diff = a_mrr - b_mrr
            st.metric("Overall MRR@3", f"{a_mrr:.4f}", delta=f"{mrr_diff:+.4f} vs Baseline")

        with c4:
            a_p95 = adaptive.get("overall", {}).get("p95_latency_ms", 0)
            st.metric("Adaptive p95 Latency", f"{a_p95:.1f} ms", help="Warmup-adjusted p95 timer measurement")

        st.markdown("---")

        st.subheader("📋 Empirical Performance Matrix")

        table_data = [
            {
                "Query Category": "Identifier-Heavy (Exact UUID / Error Code)",
                "Baseline P@1": f"{baseline.get('identifier_heavy', {}).get('precision_at_1', 0):.2%}",
                "Adaptive P@1": f"{adaptive.get('identifier_heavy', {}).get('precision_at_1', 0):.2%}",
                "Baseline MRR@3": f"{baseline.get('identifier_heavy', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive MRR@3": f"{adaptive.get('identifier_heavy', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive p95 Latency": f"{adaptive.get('identifier_heavy', {}).get('p95_latency_ms', 0):.1f} ms",
            },
            {
                "Query Category": "Conceptual (Natural Language Diagnosis)",
                "Baseline P@1": f"{baseline.get('conceptual', {}).get('precision_at_1', 0):.2%}",
                "Adaptive P@1": f"{adaptive.get('conceptual', {}).get('precision_at_1', 0):.2%}",
                "Baseline MRR@3": f"{baseline.get('conceptual', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive MRR@3": f"{adaptive.get('conceptual', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive p95 Latency": f"{adaptive.get('conceptual', {}).get('p95_latency_ms', 0):.1f} ms",
            },
            {
                "Query Category": "OVERALL (All Queries)",
                "Baseline P@1": f"{baseline.get('overall', {}).get('precision_at_1', 0):.2%}",
                "Adaptive P@1": f"{adaptive.get('overall', {}).get('precision_at_1', 0):.2%}",
                "Baseline MRR@3": f"{baseline.get('overall', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive MRR@3": f"{adaptive.get('overall', {}).get('mrr_at_3', 0):.4f}",
                "Adaptive p95 Latency": f"{adaptive.get('overall', {}).get('p95_latency_ms', 0):.1f} ms",
            }
        ]

        st.table(table_data)
        st.caption(f"Evaluated on {bench_data.get('total_queries_evaluated', 100)} queries | Statically loaded from results/benchmark_summary.json")

