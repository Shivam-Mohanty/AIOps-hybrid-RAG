import os
from typing import List, Tuple, Dict, Any, Optional
import numpy as np
import faiss
import requests

HF_EMBED_URL = (
    "https://router.huggingface.co/hf-inference/models/"
    "sentence-transformers/all-MiniLM-L6-v2/pipeline/feature-extraction"
)


class DenseRetriever:
    def __init__(self, model_name: str = "all-MiniLM-L6-v2", dim: int = 384):
        self.model_name = model_name
        self.dim = dim
        self.provider = os.getenv("EMBEDDING_PROVIDER", "local").lower()
        self.hf_token = os.getenv("HF_TOKEN")
        self.model: Optional[Any] = None
        if self.provider == "fastembed":
            os.environ.setdefault("OMP_NUM_THREADS", "1")
            os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
            from fastembed import TextEmbedding
            self.model = TextEmbedding(
                model_name="sentence-transformers/all-MiniLM-L6-v2",
                threads=1,
            )
        elif self.provider != "hf_api":
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer(model_name)
        self.index = faiss.IndexFlatIP(self.dim)
        self.chunks: List[Dict[str, Any]] = []

    def _encode(self, texts: List[str]) -> np.ndarray:
        if self.provider == "fastembed":
            vectors = list(self.model.embed(texts, batch_size=16))
            arr = np.asarray(vectors, dtype=np.float32)
            if arr.ndim == 1:
                arr = arr.reshape(1, -1)
            return np.ascontiguousarray(arr, dtype=np.float32)

        if self.provider == "hf_api":
            if not self.hf_token:
                raise RuntimeError("HF_TOKEN is required when EMBEDDING_PROVIDER=hf_api")
            res = requests.post(
                HF_EMBED_URL,
                headers={
                    "Authorization": f"Bearer {self.hf_token}",
                    "Content-Type": "application/json",
                },
                json={"inputs": texts},
                timeout=30,
            )
            res.raise_for_status()
            arr = np.asarray(res.json(), dtype=np.float32)
            if arr.ndim == 3:
                arr = arr.mean(axis=1)
            elif arr.ndim == 1:
                arr = arr.reshape(1, -1)
            return np.ascontiguousarray(arr, dtype=np.float32)

        embeddings = self.model.encode(texts, convert_to_numpy=True)
        arr = np.asarray(embeddings, dtype=np.float32)
        if arr.ndim == 1:
            arr = arr.reshape(1, -1)
        return np.ascontiguousarray(arr, dtype=np.float32)

    def build_index(self, chunks: List[Dict[str, Any]]) -> None:
        self.chunks = chunks
        if not chunks:
            return

        texts = [c["text"] for c in chunks]
        embeddings = self._encode(texts)
        faiss.normalize_L2(embeddings)
        self.index.add(embeddings)

    def search(self, query: str, top_k: int = 10) -> List[Tuple[Dict[str, Any], float]]:
        if not self.chunks or self.index.ntotal == 0:
            return []

        q_emb = self._encode([query])
        faiss.normalize_L2(q_emb)

        # FAISS search returns squared distances/inner products and indices
        scores, indices = self.index.search(q_emb, min(top_k, len(self.chunks)))

        results = []
        for score, idx in zip(scores[0], indices[0]):
            if idx != -1:
                results.append((self.chunks[idx], float(score)))

        return results
