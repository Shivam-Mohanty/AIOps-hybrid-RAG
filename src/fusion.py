import numpy as np
from typing import List

def min_max_scale(scores: List[float]) -> np.ndarray:
    if not scores:
        return np.array([])
    scores_arr = np.array(scores)
    min_val = np.min(scores_arr)
    max_val = np.max(scores_arr)
    # Add epsilon to prevent division by zero
    return (scores_arr - min_val) / (max_val - min_val + 1e-8)
