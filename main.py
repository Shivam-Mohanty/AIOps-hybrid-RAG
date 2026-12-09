import os
import time
from typing import List, Dict, Any, Optional
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src.pipeline import AIOpsRAGPipeline


class QueryRequest(BaseModel):
    query: str = Field(..., min_length=1, description="Diagnostic query text cannot be empty.")
    top_k_fusion: int = Field(15, ge=1, le=50, description="Top-K candidates from score fusion")
    top_k_rerank: int = Field(5, ge=1, le=20, description="Top-K candidate chunks after cross-encoder reranking")


class RoutingInfo(BaseModel):
    query_type: str
    w_lexical: float
    w_dense: float
    extracted_identifiers: List[str]


class ChunkInfo(BaseModel):
    text: str
    file_path: str
    start_line: int
    end_line: int
    score: float


class QueryResponse(BaseModel):
    query: str
    routing: RoutingInfo
    fused_count: int
    reranked_chunks: List[ChunkInfo]
    diagnostic_output: str
    provider: str
    latency_ms: float


class HealthResponse(BaseModel):
    status: str
    pipeline_ready: bool
    version: str


class IngestResponse(BaseModel):
    status: str
    chunks_processed: int
    message: str


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager.
    Builds and initializes the AIOps Adaptive RAG Pipeline at startup.
    """
    print("[FastAPI] Initializing AIOps Adaptive RAG Pipeline...")
    if getattr(app.state, "pipeline", None) is None:
        raw_path = os.getenv("RAW_LOG_PATH", "data/raw/sample_logs.log")
        app.state.pipeline = AIOpsRAGPipeline.build_default(raw_path=raw_path)
    print("[FastAPI] Pipeline initialized and ready.")
    yield
    print("[FastAPI] Shutting down server.")


app = FastAPI(
    title="AIOps Adaptive Hybrid RAG Diagnostic API",
    description="REST API for adaptive query classification, hybrid log retrieval, reranking, and diagnostic synthesis.",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for web clients (comma-separated ALLOWED_ORIGINS env var, defaults to "*")
allowed_origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials="*" not in allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", response_model=HealthResponse)
@app.get("/health", response_model=HealthResponse)
async def health_check():
    """
    Health check endpoint.
    """
    is_ready = hasattr(app.state, "pipeline") and app.state.pipeline is not None
    return HealthResponse(
        status="ok" if is_ready else "initializing",
        pipeline_ready=is_ready,
        version="1.0.0"
    )


@app.post("/api/v1/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """
    Main diagnostic query processing endpoint.
    Executes adaptive query classification, hybrid retrieval, cross-encoder reranking,
    and LLM diagnostic synthesis. Returns results along with end-to-end execution latency.
    """
    pipeline: Optional[AIOpsRAGPipeline] = getattr(app.state, "pipeline", None)
    if not pipeline:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AIOps Pipeline is not initialized yet."
        )

    start_time = time.perf_counter()
    try:
        pipeline_out = pipeline.run(
            query=request.query,
            top_k_fusion=request.top_k_fusion,
            top_k_rerank=request.top_k_rerank
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Pipeline processing failed: {str(e)}"
        )
    
    elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)

    # Convert raw chunk dicts/scores to ChunkInfo Pydantic models
    formatted_chunks: List[ChunkInfo] = []
    chunks = pipeline_out.get("reranked_chunks", [])
    scores = pipeline_out.get("rerank_scores", [])

    for idx, chunk in enumerate(chunks):
        score = scores[idx] if idx < len(scores) else 0.0
        formatted_chunks.append(
            ChunkInfo(
                text=chunk.get("text", ""),
                file_path=chunk.get("file_path", ""),
                start_line=chunk.get("start_line", 0),
                end_line=chunk.get("end_line", 0),
                score=round(float(score), 4)
            )
        )

    routing_data = RoutingInfo(
        query_type=pipeline_out.get("query_type", "CONCEPTUAL"),
        w_lexical=pipeline_out.get("routing_weights", {}).get("w_lexical", 0.5),
        w_dense=pipeline_out.get("routing_weights", {}).get("w_dense", 0.5),
        extracted_identifiers=pipeline_out.get("extracted_identifiers", [])
    )

    return QueryResponse(
        query=pipeline_out.get("query", request.query),
        routing=routing_data,
        fused_count=pipeline_out.get("fused_count", 0),
        reranked_chunks=formatted_chunks,
        diagnostic_output=pipeline_out.get("diagnostic_output", "No response generated."),
        provider=pipeline_out.get("provider", "unknown"),
        latency_ms=elapsed_ms
    )


@app.post("/api/v1/ingest", response_model=IngestResponse)
async def reingest_logs(
    raw_path: str = "data/raw/sample_logs.log",
    processed_path: str = "data/processed/chunks.json"
):
    """
    Re-ingests log files and rebuilds the FAISS & BM25 indices.
    """
    try:
        new_pipeline = AIOpsRAGPipeline.build_default(raw_path=raw_path, processed_path=processed_path)
        app.state.pipeline = new_pipeline
        return IngestResponse(
            status="success",
            chunks_processed=len(new_pipeline.fusion_engine.hybrid.dense.chunks),
            message="Successfully re-ingested logs and updated search indices."
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Re-ingestion failed: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
