from typing import List, Tuple, Dict, Any
import re
from rank_bm25 import BM25Okapi

class LexicalRetriever:
    def __init__(self):
        self.bm25: BM25Okapi | None = None
        self.chunks: List[Dict[str, Any]] = []
        
    def _tokenize(self, text: str) -> List[str]:
        # Convert to lowercase and find all valid tokens
        return re.findall(r'[\w\-]+', text.lower())
        
    def build_index(self, chunks: List[Dict[str, Any]]) -> None:
        self.chunks = chunks
        if not chunks:
            self.bm25 = None
            return
            
        tokenized_corpus = [self._tokenize(c["text"]) for c in chunks]
        self.bm25 = BM25Okapi(tokenized_corpus)

    def search(self, query: str, top_k: int = 10) -> List[Tuple[Dict[str, Any], float]]:
        if not self.bm25 or not self.chunks:
            return []
            
        tokenized_query = self._tokenize(query)
        scores = self.bm25.get_scores(tokenized_query)
        
        # Get top-k indices sorted by score in descending order
        top_indices = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)[:top_k]
        
        results = []
        for idx in top_indices:
            results.append((self.chunks[idx], float(scores[idx])))
            
        return results
