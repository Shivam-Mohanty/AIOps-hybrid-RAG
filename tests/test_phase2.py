import os
import tempfile
import json
import pytest
from src.ingest import LogIngestor
from src.dense_retriever import DenseRetriever
from src.lexical_retriever import LexicalRetriever
from src.hybrid_retriever import HybridRetriever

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

def test_log_ingestor(temp_env):
    raw_path, processed_path = temp_env
    ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
    chunks = ingestor.process()
    
    # 6 lines, 5 line window -> 2 chunks (5 lines, 1 line)
    assert len(chunks) == 2 
    assert chunks[0]["source_file"] == "sample_logs.log"
    assert "chunk_id" in chunks[0]
    
    # Check extracted codes
    codes = set(chunks[0]["extracted_codes"] + chunks[1]["extracted_codes"])
    assert "ERR_K8S_503" in codes
    assert "0x80004005" in codes
    assert "OOMKilled" in codes
    assert "POD_TIMEOUT" in codes
    
    # Check JSON output
    assert os.path.exists(processed_path)
    with open(processed_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        assert len(data) == 2
        assert isinstance(data, list)
        assert data[0]["chunk_id"] == chunks[0]["chunk_id"]

def test_retrieval(temp_env):
    raw_path, processed_path = temp_env
    ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
    chunks = ingestor.process()
    
    # Setup dense
    dense = DenseRetriever()
    dense.build_index(chunks)
    
    # Setup lexical
    lexical = LexicalRetriever()
    lexical.build_index(chunks)
    
    # Setup hybrid
    hybrid = HybridRetriever(dense, lexical)
    
    # Query for exact match
    query = "ERR_K8S_503"
    results = hybrid.search(query, top_k=5)
    
    assert len(results) > 0
    top_chunk, top_score = results[0]
    
    # Check that ERR_K8S_503 is in the text
    assert query in top_chunk["text"]
    assert isinstance(top_score, float)
    # The normalized fused score could theoretically be exactly 1.0 (if w_dense + w_lexical = 1.0)
    assert 0.0 <= top_score <= 1.0 + 1e-5
