from typing import Dict, Any, List, Optional
from src.ingest import LogIngestor
from src.dense_retriever import DenseRetriever
from src.lexical_retriever import LexicalRetriever
from src.hybrid_retriever import HybridRetriever
from src.router import AdaptiveQueryRouter
from src.reranker import CrossEncoderReranker
from src.generator import DiagnosticGenerator

class AdaptiveFusionEngine:
    """
    Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust
    Min-Max score fusion weights based on detected query characteristics.
    """
    def __init__(self, router: AdaptiveQueryRouter, hybrid_retriever: HybridRetriever):
        self.router = router
        self.hybrid = hybrid_retriever

    def search(self, query: str, top_k: int = 15) -> Dict[str, Any]:
        routing_info = self.router.classify(query)
        results = self.hybrid.search(
            query=query,
            w_dense=routing_info["w_dense"],
            w_lexical=routing_info["w_lexical"],
            top_k=top_k
        )
        return {
            "query": query,
            "routing": routing_info,
            "results": results
        }

class AIOpsRAGPipeline:
    """
    End-to-End Adaptive Hybrid RAG Pipeline for AIOps Log Diagnosis.
    Pipeline stages:
    1. Ingestion / Chunk Indexing
    2. Adaptive Query Classification (Router)
    3. Dynamic Weight Min-Max Score Fusion (Dense + Lexical)
    4. Cross-Encoder Reranking
    5. Grounded LLM Diagnostic Synthesis
    """
    def __init__(
        self,
        router: AdaptiveQueryRouter,
        hybrid_retriever: HybridRetriever,
        reranker: CrossEncoderReranker,
        generator: DiagnosticGenerator
    ):
        self.router = router
        self.fusion_engine = AdaptiveFusionEngine(router, hybrid_retriever)
        self.reranker = reranker
        self.generator = generator

    @classmethod
    def build_default(
        cls, 
        raw_path: str = "data/raw/sample_logs.log",
        processed_path: str = "data/processed/chunks.json"
    ) -> "AIOpsRAGPipeline":
        """
        Factory method to instantiate and index the full pipeline with default components.
        """
        # Ingest
        ingestor = LogIngestor(raw_path=raw_path, processed_path=processed_path)
        chunks = ingestor.process()
        
        # Dense & Lexical Retrievers
        dense = DenseRetriever()
        dense.build_index(chunks)
        
        lexical = LexicalRetriever()
        lexical.build_index(chunks)
        
        hybrid = HybridRetriever(dense, lexical)
        
        router = AdaptiveQueryRouter()
        reranker = CrossEncoderReranker()
        generator = DiagnosticGenerator()
        
        return cls(
            router=router,
            hybrid_retriever=hybrid,
            reranker=reranker,
            generator=generator
        )

    def run(self, query: str, top_k_fusion: int = 15, top_k_rerank: int = 5) -> Dict[str, Any]:
        """
        Executes the full pipeline for a given user query.
        """
        # 1 & 2. Router + Adaptive Fusion
        fusion_out = self.fusion_engine.search(query, top_k=top_k_fusion)
        routing = fusion_out["routing"]
        fused_candidates = fusion_out["results"]
        
        # 3. Reranking
        reranked = self.reranker.rerank(query, fused_candidates, top_k=top_k_rerank)
        reranked_chunks = [item[0] for item in reranked]
        rerank_scores = [item[1] for item in reranked]
        
        # 4. LLM Generation
        gen_out = self.generator.generate(
            query=query, 
            chunks=reranked_chunks, 
            query_type=routing["query_type"]
        )
        
        return {
            "query": query,
            "query_type": routing["query_type"],
            "routing_weights": {
                "w_lexical": routing["w_lexical"],
                "w_dense": routing["w_dense"]
            },
            "extracted_identifiers": routing["extracted_identifiers"],
            "fused_count": len(fused_candidates),
            "reranked_chunks": reranked_chunks,
            "rerank_scores": rerank_scores,
            "diagnostic_output": gen_out["answer"],
            "provider": gen_out["provider"]
        }
