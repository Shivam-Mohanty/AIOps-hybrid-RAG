import os
import tempfile
import pytest
from src.ingest import LogIngestor
from src.dense_retriever import DenseRetriever
from src.lexical_retriever import LexicalRetriever
from src.hybrid_retriever import HybridRetriever
from src.router import AdaptiveQueryRouter
from src.fusion import AdaptiveFusionEngine
from src.reranker import CrossEncoderReranker
from src.generator import DiagnosticGenerator
from src.pipeline import AIOpsRAGPipeline

@pytest.fixture
def temp_env():
    with tempfile.TemporaryDirectory() as temp_dir:
        raw_path = os.path.join(temp_dir, "raw", "sample_logs.log")
        processed_path = os.path.join(temp_dir, "processed", "chunks.json")
        
        os.makedirs(os.path.dirname(raw_path), exist_ok=True)
        with open(raw_path, 'w', encoding='utf-8') as f:
            f.write("INFO 2026-08-12 10:00:00 Starting server\n")
            f.write("ERROR 2026-08-12 10:01:00 ERR_K8S_503 Timeout connecting to db\n")
            f.write("DEBUG 2026-08-12 10:02:00 Memory check normal\n")
            f.write("FATAL 2026-08-12 10:03:00 OOMKilled out of memory killed 0x80004005\n")
            f.write("INFO 2026-08-12 10:04:00 Restarting pod\n")
            f.write("ERROR 2026-08-12 10:05:00 POD_TIMEOUT during termination\n")
            
        yield raw_path, processed_path

def test_router():
    router = AdaptiveQueryRouter()
    
    # 1. Identifier heavy query
    q1 = "What caused ERR_K8S_503 at 0x80004005?"
    res1 = router.classify(q1)
    assert res1["query_type"] == "IDENTIFIER_HEAVY"
    assert res1["w_lexical"] == 0.8
    assert res1["w_dense"] == 0.2
    assert "ERR_K8S_503" in res1["extracted_identifiers"]
    assert "0x80004005" in res1["extracted_identifiers"]
    
    # 2. Conceptual query
    q2 = "Why is the application container experiencing random memory crashes?"
    res2 = router.classify(q2)
    assert res2["query_type"] == "CONCEPTUAL"
    assert res2["w_lexical"] == 0.2
    assert res2["w_dense"] == 0.8
    assert len(res2["extracted_identifiers"]) == 0

def test_adaptive_fusion(temp_env):
    raw_path, processed_path = temp_env
    ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
    chunks = ingestor.process()
    
    dense = DenseRetriever()
    dense.build_index(chunks)
    
    lexical = LexicalRetriever()
    lexical.build_index(chunks)
    
    hybrid = HybridRetriever(dense, lexical)
    router = AdaptiveQueryRouter()
    
    fusion_engine = AdaptiveFusionEngine(router, hybrid)
    
    res = fusion_engine.search("ERR_K8S_503", top_k=5)
    assert res["query"] == "ERR_K8S_503"
    assert res["routing"]["query_type"] == "IDENTIFIER_HEAVY"
    assert len(res["results"]) > 0

def test_reranker(temp_env):
    raw_path, processed_path = temp_env
    ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
    chunks = ingestor.process()
    
    candidates = [(c, 0.5) for c in chunks]
    reranker = CrossEncoderReranker()
    
    query = "OOMKilled memory issue"
    reranked = reranker.rerank(query, candidates, top_k=2)
    
    assert len(reranked) <= 2
    assert len(reranked) > 0
    assert isinstance(reranked[0][1], float)

def test_generator(temp_env):
    raw_path, processed_path = temp_env
    ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
    chunks = ingestor.process()
    
    generator = DiagnosticGenerator()
    out = generator.generate("OOMKilled", chunks, query_type="IDENTIFIER_HEAVY")
    
    assert "answer" in out
    assert "provider" in out
    assert out["context_chunks_count"] == len(chunks)
    assert "INCIDENT SUMMARY" in out["answer"]

def test_full_pipeline(temp_env):
    raw_path, processed_path = temp_env
    pipeline = AIOpsRAGPipeline.build_default(raw_path=raw_path, processed_path=processed_path)
    
    query = "Investigate ERR_K8S_503 connection error"
    result = pipeline.run(query)
    
    assert result["query"] == query
    assert result["query_type"] == "IDENTIFIER_HEAVY"
    assert result["routing_weights"]["w_lexical"] == 0.8
    assert len(result["reranked_chunks"]) > 0
    assert len(result["diagnostic_output"]) > 0
