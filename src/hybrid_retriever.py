from typing import List, Tuple, Dict, Any
import numpy as np
from src.dense_retriever import DenseRetriever
from src.lexical_retriever import LexicalRetriever

class HybridRetriever:
    def __init__(self, dense_retriever: DenseRetriever, lexical_retriever: LexicalRetriever):
        self.dense = dense_retriever
        self.lexical = lexical_retriever

    def _min_max_scale(self, scores: List[float]) -> np.ndarray:
        if not scores:
            return np.array([])
        scores_arr = np.array(scores)
        min_val = np.min(scores_arr)
        max_val = np.max(scores_arr)
        # Add epsilon to prevent division by zero
        return (scores_arr - min_val) / (max_val - min_val + 1e-8)

    def search(self, query: str, w_dense: float = 0.7, w_lexical: float = 0.3, top_k: int = 5) -> List[Tuple[Dict[str, Any], float]]:
        # Fetch from both with a larger pool to ensure overlap
        pool_size = max(top_k * 2, 20)
        dense_results = self.dense.search(query, top_k=pool_size)
        lexical_results = self.lexical.search(query, top_k=pool_size)
        
        if not dense_results and not lexical_results:
            return []
            
        chunk_map = {}
        dense_scores_map = {}
        lexical_scores_map = {}
        
        for chunk, score in dense_results:
            chunk_id = chunk["chunk_id"]
            chunk_map[chunk_id] = chunk
            dense_scores_map[chunk_id] = score
            
        for chunk, score in lexical_results:
            chunk_id = chunk["chunk_id"]
            chunk_map[chunk_id] = chunk
            lexical_scores_map[chunk_id] = score
            
        all_chunk_ids = list(chunk_map.keys())
        
        raw_dense = [dense_scores_map.get(cid, 0.0) for cid in all_chunk_ids]
        raw_lexical = [lexical_scores_map.get(cid, 0.0) for cid in all_chunk_ids]
        
        norm_dense = self._min_max_scale(raw_dense)
        norm_lexical = self._min_max_scale(raw_lexical)
        
        fused_results = []
        for i, cid in enumerate(all_chunk_ids):
            score = (w_dense * norm_dense[i]) + (w_lexical * norm_lexical[i])
            fused_results.append((chunk_map[cid], float(score)))
            
        # Sort by fused score descending
        fused_results.sort(key=lambda x: x[1], reverse=True)
        
        return fused_results[:top_k]
