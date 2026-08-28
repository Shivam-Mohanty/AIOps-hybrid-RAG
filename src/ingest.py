import json
import os
import re
import uuid
from typing import List, Dict, Any

class LogIngestor:
    def __init__(self, raw_path: str = "data/raw/sample_logs.log", processed_path: str = "data/processed/chunks.json"):
        self.raw_path = raw_path
        self.processed_path = processed_path
        # Pattern to match: 
        # - Hex: 0x[a-fA-F0-9]+
        # - UUID: [a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}
        # - Uppercase with underscores: [A-Z]+_[A-Z0-9_]+
        # - OOMKilled specifically as mentioned in requirements
        self.pattern = re.compile(r'\b(?:0x[a-fA-F0-9]+|[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|[A-Z]+_[A-Z0-9_]+|OOMKilled)\b')
    
    def _create_mock_logs(self):
        os.makedirs(os.path.dirname(self.raw_path), exist_ok=True)
        with open(self.raw_path, 'w', encoding='utf-8') as f:
            f.write("INFO 2026-08-12 10:00:00 starting service\n")
            f.write("ERROR 2026-08-12 10:01:00 ERR_K8S_503 timeout\n")
            f.write("DEBUG 2026-08-12 10:02:00 loading configs\n")
            f.write("FATAL 2026-08-12 10:03:00 OOMKilled out of memory 0x80004005\n")
            f.write("INFO 2026-08-12 10:04:00 shutting down\n")
            f.write("ERROR 2026-08-12 10:05:00 POD_TIMEOUT during termination\n")
            
    def process(self, force_reprocess: bool = False) -> List[Dict[str, Any]]:
        if not force_reprocess and os.path.exists(self.processed_path):
            with open(self.processed_path, 'r', encoding='utf-8') as f:
                return json.load(f)
                
        if not os.path.exists(self.raw_path):
            self._create_mock_logs()
            
        with open(self.raw_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
            
        chunks = []
        window_size = 5
        
        for i in range(0, len(lines), window_size):
            chunk_lines = lines[i:i + window_size]
            text = "".join(chunk_lines).strip()
            if not text:
                continue
                
            extracted_codes = list(set(self.pattern.findall(text)))
            
            chunk_dict = {
                "chunk_id": str(uuid.uuid4()),
                "text": text,
                "extracted_codes": extracted_codes,
                "source_file": os.path.basename(self.raw_path)
            }
            chunks.append(chunk_dict)
            
        os.makedirs(os.path.dirname(self.processed_path), exist_ok=True)
        with open(self.processed_path, 'w', encoding='utf-8') as f:
            json.dump(chunks, f, indent=2)
            
        return chunks
