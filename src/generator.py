import os
import requests
from typing import List, Dict, Any, Optional

class DiagnosticGenerator:
    """
    Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:
    1. Local Ollama instance (if accessible)
    2. Google Gemini API (if GEMINI_API_KEY is present)
    3. Structured Fallback Engine (for test environment / offline operation)
    """
    def __init__(
        self,
        ollama_url: Optional[str] = None,
        ollama_model: str = "qwen2.5:3b",
        llm_model: Optional[str] = None,
        llm_base_url: Optional[str] = None,
    ):
        self.ollama_url = ollama_url or os.getenv("OLLAMA_URL")
        self.ollama_model = ollama_model
        self.llm_api_key = os.getenv("LLM_API_KEY")
        self.llm_base_url = (llm_base_url or os.getenv("LLM_BASE_URL") or "https://api.groq.com/openai/v1").rstrip("/")
        self.llm_model = llm_model or os.getenv("LLM_MODEL") or "moonshotai/kimi-k2-instruct"

    def _build_prompt(self, query: str, chunks: List[Dict[str, Any]], query_type: str) -> str:
        context_str = "\n---\n".join(
            [f"[Chunk ID: {c.get('chunk_id', 'N/A')} | Identifiers: {c.get('extracted_codes', [])}]\n{c.get('text', '')}" for c in chunks]
        )
        if not context_str:
            context_str = "No relevant log chunks retrieved."

        prompt = f"""You are an expert AIOps Systems Reliability Engineer (SRE).
Analyze the following retrieved log context and provide a structured incident diagnosis.

Query Type: {query_type}
User Query: {query}

Retrieved Log Context:
{context_str}

Format your output into 3 distinct sections:
1. INCIDENT SUMMARY & ROOT CAUSE: Concise explanation of what failed based strictly on the log context.
2. EXTRACTED LOG EVIDENCE: Mention specific error codes, hex codes, or timestamps found.
3. RECOMMENDED RESOLUTION: Step-by-step remediation steps for the engineering team.
"""
        return prompt

    def _try_ollama(self, prompt: str) -> Optional[str]:
        if not self.ollama_url:
            return None
        try:
            payload = {
                "model": self.ollama_model,
                "prompt": prompt,
                "stream": False
            }
            res = requests.post(self.ollama_url, json=payload, timeout=5)
            if res.status_code == 200:
                data = res.json()
                return data.get("response")
        except Exception:
            pass
        return None

    def _try_openai_compat(self, prompt: str) -> Optional[str]:
        if not self.llm_api_key:
            return None
        try:
            url = f"{self.llm_base_url}/chat/completions"
            headers = {
                "Authorization": f"Bearer {self.llm_api_key}",
                "Content-Type": "application/json",
            }
            payload = {
                "model": self.llm_model,
                "messages": [{"role": "user", "content": prompt}],
            }
            res = requests.post(url, headers=headers, json=payload, timeout=25)
            if res.status_code == 200:
                choices = res.json().get("choices", [])
                if choices:
                    return choices[0].get("message", {}).get("content")
        except Exception:
            pass
        return None

    def _fallback_generate(self, query: str, chunks: List[Dict[str, Any]], query_type: str) -> str:
        codes = []
        for c in chunks:
            codes.extend(c.get("extracted_codes", []))
        codes = list(set(codes))
        
        codes_str = ", ".join(codes) if codes else "None"
        
        return f"""### 1. INCIDENT SUMMARY & ROOT CAUSE
Analyzed query '{query}' against {len(chunks)} log window(s). Query classified as [{query_type}]. High correlation detected with log identifiers: {codes_str}.

### 2. EXTRACTED LOG EVIDENCE
Extracted error codes / identifiers: {codes_str}.

### 3. RECOMMENDED RESOLUTION
1. Inspect service pod status associated with identifier: {codes_str}.
2. Check memory allocations and verify network connectivity for reported timeouts.
"""

    def generate(self, query: str, chunks: List[Dict[str, Any]], query_type: str = "UNKNOWN") -> Dict[str, Any]:
        prompt = self._build_prompt(query, chunks, query_type)
        
        # 2. Try OpenAI-compatible API (Groq / OpenRouter / Kimi)
        llm_resp = self._try_openai_compat(prompt)
        if llm_resp:
            return {
                "answer": llm_resp,
                "provider": self.llm_model,
                "context_chunks_count": len(chunks)
            }
        
        # 1. Try Ollama
        ollama_resp = self._try_ollama(prompt)
        if ollama_resp:
            return {
                "answer": ollama_resp,
                "provider": "ollama",
                "context_chunks_count": len(chunks)
            }
            
        # 3. Fallback
        fallback_resp = self._fallback_generate(query, chunks, query_type)
        return {
            "answer": fallback_resp,
            "provider": "fallback_mock",
            "context_chunks_count": len(chunks)
        }
