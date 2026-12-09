import os
from typing import List, Tuple, Dict, Any

class CrossEncoderReranker:
    """
    Reranks initial fused candidate log chunks using a Cross-Encoder model,
    or passes through adaptive fusion scores when RERANKER_MODE=passthrough
    (for low-memory cloud deployments without PyTorch).
    """
    def __init__(self, model_name: str = "cross-encoder/ms-marco-MiniLM-L-6-v2"):
        self.model_name = model_name
        self.mode = os.getenv("RERANKER_MODE", "local").lower()
        self._model = None

    @property
    def model(self) -> Any:
        if self._model is None:
            from sentence_transformers import CrossEncoder
            self._model = CrossEncoder(self.model_name)
        return self._model

    def rerank(
        self, 
        query: str, 
        candidates: List[Tuple[Dict[str, Any], float]], 
        top_k: int = 5
    ) -> List[Tuple[Dict[str, Any], float]]:
        """
        Reranks a list of candidate chunks.
        
        Args:
            query: The user query string.
            candidates: List of (chunk_dict, float_score) from initial retrieval fusion.
            top_k: Number of reranked results to return.
            
        Returns:
            List of (chunk_dict, rerank_score) sorted by rerank_score descending.
        """
        if not candidates:
            return []

        if self.mode == "passthrough":
            return sorted(candidates, key=lambda x: x[1], reverse=True)[:top_k]

        pairs = [[query, c[0]["text"]] for c in candidates]
        scores = self.model.predict(pairs)

        reranked = []
        for idx, score in enumerate(scores):
            reranked.append((candidates[idx][0], float(score)))

        reranked.sort(key=lambda x: x[1], reverse=True)
        return reranked[:top_k]
