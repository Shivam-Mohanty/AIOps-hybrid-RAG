import re
from typing import Dict, Any, List

class AdaptiveQueryRouter:
    """
    Adaptive Query Router for AIOps Log Diagnosis.
    Inspects queries for exact identifiers (error codes, hex values, UUIDs, stack trace markers)
    and dynamically outputs retrieval weights (w_lexical vs w_dense).
    """
    def __init__(self):
        # Regex to detect hex tokens, UUIDs, standard uppercase error constants, and common k8s/system error patterns
        self.pattern = re.compile(
            r'\b(?:0x[a-fA-F0-9]+|'
            r'[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|'
            r'[A-Z0-9]+_[A-Z0-9_]+|'
            r'OOMKilled|NullPointerException|ETIMEDOUT|SIGSEGV|ErrImagePull|CrashLoopBackOff|SegmentationFault)\b'
        )

    def classify(self, query: str) -> Dict[str, Any]:
        """
        Classifies query into IDENTIFIER_HEAVY or CONCEPTUAL.
        
        Returns:
            Dict containing query_type, w_lexical, w_dense, and extracted_identifiers.
        """
        matches = list(set(self.pattern.findall(query)))
        
        if matches:
            query_type = "IDENTIFIER_HEAVY"
            w_lexical = 0.8
            w_dense = 0.2
        else:
            query_type = "CONCEPTUAL"
            w_lexical = 0.2
            w_dense = 0.8
            
        return {
            "query_type": query_type,
            "w_lexical": w_lexical,
            "w_dense": w_dense,
            "extracted_identifiers": matches
        }
