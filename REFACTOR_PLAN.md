# Architectural Refactoring Plan: Resolving Circular Dependencies

## Objective
The current codebase has circular dependencies and violates clean architecture layering (e.g., core domain logic importing presentation layer files, and sibling modules importing each other). 

Your task is to refactor the `import` statements across the `src/` directory to enforce a strict **Top-Down Dependency Tree**. Do not change the core business logic or algorithms—only fix the imports and class dependencies.

---

## Step 1: Clean the Presentation-to-Core Boundary
`src/pipeline.py` currently imports from `main.py` and/or `app.py`, creating a circular loop.
* **Action:** Open `src/pipeline.py`.
* **Action:** Delete any `import main`, `import app`, or `from main import ...` statements. 
* **Rule:** `src/pipeline.py` is the core orchestrator. It must only import from within `src/` or external packages.

## Step 2: Clean Level 1 Retrievers (Leaf Nodes)
`src/dense_retriever.py` and `src/lexical_retriever.py` are low-level engines but are currently importing higher-level orchestrators like `hybrid_retriever` and `pipeline`.
* **Action:** Open `src/dense_retriever.py` and `src/lexical_retriever.py`.
* **Action:** Remove any imports referencing `src.hybrid_retriever`, `src.pipeline`, `src.fusion`, or `tests`.
* **Rule:** These files must only import standard library modules and external packages (`faiss`, `sentence_transformers`, `rank_bm25`, `numpy`, `typing`).

## Step 3: Resolve the Fusion / Hybrid Retriever Entanglement
There is a bidirectional dependency between `src/fusion.py` and `src/hybrid_retriever.py`. We need to establish a one-way flow where the Hybrid Retriever acts as the coordinator.
* **Action:** Open `src/fusion.py`. Remove any imports referencing `src.hybrid_retriever`, `src.pipeline`, or `src.router`. Make `fusion.py` a pure mathematical/utility module that only handles score normalization and weighting logic.
* **Action:** Open `src/hybrid_retriever.py`. It is allowed to import `DenseRetriever`, `LexicalRetriever`, and the utilities from `src.fusion`. Ensure it coordinates the search and uses `fusion` to calculate the final scores.
* **Rule:** `fusion.py` must **never** import `hybrid_retriever.py`.

## Step 4: Clean the Router
* **Action:** Open `src/router.py`. 
* **Action:** Remove any imports referencing `src.pipeline`, `src.fusion`, or `src.hybrid_retriever`. 
* **Rule:** The `AdaptiveQueryRouter` should only take a string as input, perform regex classification, and return a dictionary of weights. It does not need to know about the pipeline or retrievers.

## Step 5: Verification
Once the imports are cleaned up across all 5 files:
1. Run `python -c "import src.pipeline"` to verify that no `ImportError` or `RecursionError` occurs.
2. Run the automated test suite: `pytest tests/` to guarantee that the pipeline still functions correctly with the new, clean dependency tree.