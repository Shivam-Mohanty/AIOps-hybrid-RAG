from typing import List, Tuple, Dict, Any
from src.router import AdaptiveQueryRouter
from src.hybrid_retriever import HybridRetriever

class AdaptiveFusionEngine:
    """
    Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust
    Min-Max score fusion weights based on detected query characteristics.
    """
    def __init__(self, router: AdaptiveQueryRouter, hybrid_retriever: HybridRetriever):
        self.router = router
        self.hybrid = hybrid_retriever

    def search(self, query: str, top_k: int = 15) -> Dict[str, Any]:
        """
        Executes adaptive search.
        
        Returns:
            Dict with query metadata, routing parameters, and retrieved results.
        """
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
