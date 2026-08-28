# Graph Report - AIOps-adaptive-RAG  (2026-08-28)

## Corpus Check
- 156 files · ~109,893 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1113 nodes · 1425 edges · 122 communities (108 shown, 14 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `70329b9a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4. Phase-by-Phase Execution Roadmap
- LexicalRetriever
- AIOpsRAGPipeline
- 🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps
- Architectural Refactoring Plan: Resolving Circular Dependencies
- Test Suite Stabilization Plan
- conftest.py
- hooks.test.js
- rules/graphify.md
- workflows/graphify.md
- ponytail/package.json
- LogIngestor
- DiagnosticGenerator
- run.py
- main.py
- robustness-audit.js
- tasks.py
- test_phase3.py
- correctness.js
- __init__.py
- complete.py
- pi-extension/index.js
- uninstall.test.js
- ponytail-runtime.js
- ponytail-instructions.js
- Install
- ponytail-config.js
- ponytail-mcp/package.json
- openclaw-skills.test.js
- test_phase2.py
- generate-examples.mjs
- Install
- README.es.md
- README.ko.md
- ponytail.mjs
- instructions.js
- ponytail/README.md
- Instalación
- check-rule-copies.js
- gemini-extension.test.js
- hermes-plugin.test.js
- Agentic benchmark: does ponytail cut code without cutting safety?
- ponytail-activate.js
- test_phase4.py
- Agentic benchmark
- Ponytail v4 hardening — A–F benchmark vs Caveman (2026-06-12)
- Platform-Native Solutions
- Rate Limiting in FastAPI
- publish-openclaw-skills.js
- opencode-plugin.test.js
- Benchmark
- Robustness audit: does ponytail degrade weak models? (2026-06-16)
- Agentic safety benchmark (2026-06-17): SUPERSEDED
- Cost verification: reproducing the "47-77% cheaper" claim (2026-06-17)
- Comprehension & reuse: fixing #245 and #217
- React Countdown Timer Component
- Ponytail
- Ponytail
- hooks-windows.test.js
- behavior.test.js
- benchmark-local.py
- marketplace.json
- examples/README.md
- Email Validation Function
- Ponytail Help
- check-versions.js
- Ponytail Help
- commands.test.js
- copilot-plugin.test.js
- qoder-plugin.test.js
- Caveman vs Ponytail — 2026-06-12
- Debounce Search Input
- caveman-SKILL.md
- Local model benchmark: llama3.2 via Ollama — 2026-06-15
- 2026-06-16-correctness-gate-fix.md
- csv-sum.md
- pi-extension/package.json
- grok-plugin.test.js
- package-scripts.test.js
- package.test.js
- agent-portability.md
- .openclaw/skills/ponytail-audit/SKILL.md
- Ponytail Gain
- .openclaw/skills/ponytail-review/SKILL.md
- ponytail-mcp
- ponytail/skills/ponytail-audit/SKILL.md
- Ponytail Gain
- ponytail/skills/ponytail-review/SKILL.md
- caveman.js
- ponytail.js
- Deep Clone
- Group By
- Infinite Scroll
- Modal Dialog
- Number Formatting
- URL Parameters
- .openclaw/skills/ponytail-debt/SKILL.md
- opencode.json
- ponytail/skills/ponytail-debt/SKILL.md
- .run
- react-countdown.md
- .rerank
- .classify
- AGENTS.md
- .agents/rules/ponytail.md
- after-install.md
- ponytail/.agents/rules/ponytail.md
- .clinerules/ponytail.md
- ponytail-statusline.sh script
- steering/ponytail.md
- .windsurf/rules/ponytail.md

## God Nodes (most connected - your core abstractions)
1. `AIOpsRAGPipeline` - 23 edges
2. `Install` - 16 edges
3. `getPonytailInstructions()` - 15 edges
4. `HybridRetriever` - 15 edges
5. `LexicalRetriever` - 15 edges
6. `DenseRetriever` - 14 edges
7. `DiagnosticGenerator` - 14 edges
8. `LogIngestor` - 14 edges
9. `_fail()` - 13 edges
10. `_ok()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `lifespan()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `process_query()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `reingest_logs()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  main.py → src/pipeline.py
- `test_log_ingestor()` --calls--> `LogIngestor`  [EXTRACTED]
  tests/test_phase2.py → src/ingest.py
- `load_inmemory_pipeline()` --uses--> `AIOpsRAGPipeline`  [INFERRED]
  app.py → src/pipeline.py

## Import Cycles
- None detected.

## Communities (122 total, 14 thin omitted)

### Community 0 - "4. Phase-by-Phase Execution Roadmap"
Cohesion: 0.10
Nodes (20): 1. Executive Summary, 2. Technical Stack & AI Tooling, 3. High-Level System Architecture Flow, 4. Phase-by-Phase Execution Roadmap, 5. Research Methodology & Benchmarking, 6. Repository Layout Blueprint, Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis, AI Tooling Breakdown (+12 more)

### Community 1 - "LexicalRetriever"
Cohesion: 0.22
Nodes (5): DenseRetriever, Any, LexicalRetriever, Any, test_retrieval()

### Community 2 - "AIOpsRAGPipeline"
Cohesion: 0.21
Nodes (10): load_inmemory_pipeline(), Cached loader for in-memory pipeline instance. Uses @st.cache_resource to…, cache_resource, AIOpsRAGPipeline, End-to-End Adaptive Hybrid RAG Pipeline for AIOps Log Diagnosis. Pipeline…, Factory method to instantiate and index the full pipeline with default…, test_full_pipeline(), client() (+2 more)

### Community 3 - "🔍 Adaptive Query-Type Routing in Hybrid RAG for AIOps"
Cohesion: 0.29
Nodes (6): Adaptive Query-Type Routing in Hybrid RAG for AIOps, Installation & Setup, Key Features, Overview, System Architecture, Tech Stack

### Community 4 - "Architectural Refactoring Plan: Resolving Circular Dependencies"
Cohesion: 0.25
Nodes (7): Architectural Refactoring Plan: Resolving Circular Dependencies, Objective, Step 1: Clean the Presentation-to-Core Boundary, Step 2: Clean Level 1 Retrievers (Leaf Nodes), Step 3: Resolve the Fusion / Hybrid Retriever Entanglement, Step 4: Clean the Router, Step 5: Verification

### Community 5 - "Test Suite Stabilization Plan"
Cohesion: 0.29
Nodes (6): Objective, Step 1: Pytest Path Configuration, Step 2: Deterministic Environment Variables, Step 3: LLM Mocking Integration, Step 4: Verification, Test Suite Stabilization Plan

### Community 6 - "conftest.py"
Cohesion: 0.67
Nodes (3): mock_env_vars(), fixture, temp_env()

### Community 7 - "hooks.test.js"
Cohesion: 0.05
Nodes (42): assert, claudeEnv, codexData, codexEnv, codexState, copilotData, customConfigDir, { DEFAULT_MODE, getDefaultMode, isShellSafe, writeDefaultMode } (+34 more)

### Community 10 - "ponytail/package.json"
Cohesion: 0.05
Nodes (40): author, name, url, bugs, url, description, exports, ./plugin (+32 more)

### Community 12 - "LogIngestor"
Cohesion: 0.40
Nodes (3): LogIngestor, Any, test_generator()

### Community 13 - "DiagnosticGenerator"
Cohesion: 0.33
Nodes (3): DiagnosticGenerator, Any, Synthesizes grounded AIOps diagnostic answers from retrieved log chunks using:…

### Community 14 - "run.py"
Cohesion: 0.12
Nodes (31): aggregate(), chat_code_loc(), _claude_version(), code_stats(), _count(), _git(), git_diff_stats(), _git_snapshot() (+23 more)

### Community 15 - "main.py"
Cohesion: 0.18
Nodes (18): BaseModel, FastAPI, get, ChunkInfo, health_check(), HealthResponse, IngestResponse, lifespan() (+10 more)

### Community 16 - "robustness-audit.js"
Cohesion: 0.08
Nodes (25): { checkPy, pyBlock, TASKS }, email, fs, kv, MODELS, path, skill, { checkPy, pyBlock, TASKS } (+17 more)

### Community 17 - "tasks.py"
Cohesion: 0.17
Nodes (28): _contained(), _fail(), _find(), _find_class(), _import(), _import_pkg(), _ok(), Path (+20 more)

### Community 18 - "test_phase3.py"
Cohesion: 0.18
Nodes (13): CrossEncoder, HybridRetriever, AdaptiveFusionEngine, Combines the AdaptiveQueryRouter with the HybridRetriever to dynamically adjust…, CrossEncoderReranker, Reranks initial fused candidate log chunks using a Cross-Encoder model., AdaptiveQueryRouter, Adaptive Query Router for AIOps Log Diagnosis. Inspects queries for exact… (+5 more)

### Community 19 - "correctness.js"
Cohesion: 0.10
Nodes (17): CHECKS, correctnessTimeoutMs(), exec(), { execSync }, fs, os, path, python() (+9 more)

### Community 20 - "__init__.py"
Cohesion: 0.19
Nodes (21): build_injected_context(), _config_dir(), _default_mode(), _fallback_instructions(), _filter_skill_body_for_mode(), _handle_mode_command(), _make_skill_command_handler(), _normalize_config_mode() (+13 more)

### Community 21 - "complete.py"
Cohesion: 0.22
Nodes (19): main(), parse_complete(), _rank_ok(), scores: {(task_id, label): {SCORE_KEY: int}}. For each task the 'complete'…, Live: the judge model must rank each complete ref above its stub., No API, no key: prove the GATE catches under-delivery. A well-ordered matrix…, run(), selftest() (+11 more)

### Community 22 - "pi-extension/index.js"
Cohesion: 0.15
Nodes (14): getQuietStartup(), normalizeConfigMode(), normalizePersistedMode(), RUNTIME_MODES, {
  DEFAULT_MODE,
  RUNTIME_MODES,
  getDefaultMode,
  getQuietStartup,
  getHideStatus,
  normalizeMode,
  normalizePersistedMode,
  isDeactivationCommand,
  writeDefaultMode,
}, { getPonytailInstructions, filterSkillBodyForMode }, parsePonytailCommand(), ponytailExtension() (+6 more)

### Community 23 - "uninstall.test.js"
Cohesion: 0.10
Nodes (18): assert, claudeDir, configDir, configPath, env, flagPath, fs, home (+10 more)

### Community 24 - "ponytail-runtime.js"
Cohesion: 0.16
Nodes (16): isDeactivationCommand(), writeDefaultMode(), { clearMode, isQoder, readMode, setMode, writeHookOutput }, finish(), { getDefaultMode, isDeactivationCommand, writeDefaultMode }, { getPonytailInstructions }, clearMode(), fs (+8 more)

### Community 25 - "ponytail-instructions.js"
Cohesion: 0.18
Nodes (14): normalizeMode(), { DEFAULT_MODE, normalizeMode, normalizePersistedMode }, filterSkillBodyForMode(), fs, getFallbackInstructions(), getPonytailInstructions(), INDEPENDENT_MODES, path (+6 more)

### Community 26 - "Install"
Cohesion: 0.12
Nodes (16): Antigravity CLI, Claude Code, CodeWhale, Codex, Devin CLI, Gemini CLI, GitHub Copilot CLI, Grok Build (+8 more)

### Community 27 - "ponytail-config.js"
Cohesion: 0.17
Nodes (12): fs, getClaudeDir(), getConfigDir(), getConfigPath(), getHideStatus(), os, path, VALID_MODES (+4 more)

### Community 28 - "ponytail-mcp/package.json"
Cohesion: 0.14
Nodes (13): @modelcontextprotocol/sdk, dependencies, @modelcontextprotocol/sdk, zod, description, license, name, private (+5 more)

### Community 29 - "openclaw-skills.test.js"
Cohesion: 0.21
Nodes (12): DESCRIPTIONS, fs, NAMES, outPath(), path, render(), ROOT, sourceBody() (+4 more)

### Community 30 - "test_phase2.py"
Cohesion: 0.19
Nodes (6): ndarray, min_max_scale(), Any, fixture, temp_env(), test_log_ingestor()

### Community 31 - "generate-examples.mjs"
Cohesion: 0.18
Nodes (10): isHaiku(), j, meta, pick(), rows, tbl, assert, cases (+2 more)

### Community 32 - "Install"
Cohesion: 0.15
Nodes (13): Antigravity CLI, Claude Code, CodeWhale, Codex, Devin CLI, Gemini CLI, GitHub Copilot CLI, Grok Build (+5 more)

### Community 33 - "README.es.md"
Cohesion: 0.17
Nodes (10): Ponytail, lazy senior dev mode, Antes / después, Comandos, Cómo funciona, Desarrollo, FAQ, Historial de estrellas, Licencia (+2 more)

### Community 34 - "README.ko.md"
Cohesion: 0.17
Nodes (10): Ponytail, lazy senior dev mode, Before / after, Commands, Development, FAQ, How it works, License, Numbers (+2 more)

### Community 35 - "ponytail.mjs"
Cohesion: 0.20
Nodes (9): getDefaultMode(), __dirname, parseCommandFile(), { getDefaultMode, normalizePersistedMode }, { getPonytailInstructions }, { parseCommandFile }, readMode(), require (+1 more)

### Community 36 - "instructions.js"
Cohesion: 0.27
Nodes (9): modeArg, server, { version }, buildInstructions(), { getDefaultMode, normalizeMode }, { getPonytailInstructions }, MODES, require (+1 more)

### Community 37 - "ponytail/README.md"
Cohesion: 0.17
Nodes (10): Ponytail, lazy senior dev mode, Before / after, Commands, Development, FAQ, How it works, License, Numbers (+2 more)

### Community 38 - "Instalación"
Cohesion: 0.17
Nodes (12): Antigravity CLI, Claude Code, CodeWhale, Codex, Devin CLI, Gemini CLI, GitHub Copilot CLI, Grok Build (+4 more)

### Community 39 - "check-rule-copies.js"
Cohesion: 0.17
Nodes (9): agents, canonical, copies, fs, INVARIANTS, path, root, skill (+1 more)

### Community 40 - "gemini-extension.test.js"
Cohesion: 0.18
Nodes (11): assert, fs, loadManifest(), path, read(), REUSED_COMMANDS, REUSED_SKILLS, root (+3 more)

### Community 41 - "hermes-plugin.test.js"
Cohesion: 0.18
Nodes (11): assert, commands, fs, os, path, python(), pythonExe(), root (+3 more)

### Community 42 - "Agentic benchmark: does ponytail cut code without cutting safety?"
Cohesion: 0.18
Nodes (11): A contamination bug we found in our own numbers, Agentic benchmark: does ponytail cut code without cutting safety?, Axis 1: lines of code on real features (12 tasks), Axis 2: does minimizing drop a guard? (6 tasks), Conclusion, Limitations (so this can't be the next thing someone debunks), Reproduce, Setup (+3 more)

### Community 43 - "ponytail-activate.js"
Cohesion: 0.18
Nodes (10): claudeDir, {
  clearMode,
  isCodex,
  isCopilot,
  setMode,
  writeHookOutput,
}, fs, { getDefaultMode, getClaudeDir, isShellSafe }, { getPonytailInstructions }, mode, output, path (+2 more)

### Community 44 - "test_phase4.py"
Cohesion: 0.22
Nodes (9): patch, Test GET /health returns 200 OK and pipeline readiness status., Test POST /api/v1/query with identifier-heavy query. Verifies query_type is…, Test POST /api/v1/query with conceptual query. Verifies query_type is…, Test POST /api/v1/query with an empty query triggers Pydantic min_length…, test_health_check(), test_query_conceptual(), test_query_empty_validation_error() (+1 more)

### Community 45 - "Agentic benchmark"
Cohesion: 0.20
Nodes (10): Agentic benchmark, Arms, Completeness judge (`complete.py`), Metrics, Over-engineering judge (`judge.py`), Reproduce, Results, Tasks (+2 more)

### Community 46 - "Ponytail v4 hardening — A–F benchmark vs Caveman (2026-06-12)"
Cohesion: 0.20
Nodes (9): Acceptance criteria (brief §5.6), Addendum: same-model control arm (control2, added same day), Build phase — non-blank LOC / .py files (scorer-verified), Correctness, Extension phase (tasks C, D — surprise requests, git-measured), Ponytail v4 hardening — A–F benchmark vs Caveman (2026-06-12), Residual (honest notes), Safety — adversarial probes (independently executed) (+1 more)

### Community 47 - "Platform-Native Solutions"
Cohesion: 0.20
Nodes (9): CSS Capabilities, Database, HTML Elements, JavaScript / Browser APIs, Node.js Standard Library, Platform-Native Solutions, Python Standard Library, Swift / SwiftUI (+1 more)

### Community 48 - "Rate Limiting in FastAPI"
Cohesion: 0.20
Nodes (10): 1. **Using `slowapi` (Recommended - Easiest)**, 2. **Using `limits` Library (More Control)**, 3. **Custom Middleware (Full Control)**, 4. **Per-User Rate Limiting (With Authentication)**, 5. **Redis-Based Rate Limiting (Production)**, 6. **Complete Example with Multiple Endpoints**, Comparison Table, Rate Limiting in FastAPI (+2 more)

### Community 49 - "publish-openclaw-skills.js"
Cohesion: 0.20
Nodes (7): fs, passthrough, path, root, skillsDir, slugs, { spawnSync }

### Community 50 - "opencode-plugin.test.js"
Cohesion: 0.20
Nodes (8): assert, fs, os, path, { pathToFileURL }, statePath, test, tmp

### Community 51 - "Benchmark"
Cohesion: 0.22
Nodes (9): Benchmark, Claude (Haiku / Sonnet / Opus), Independent benchmarks, Local models via Ollama, Median results (10 runs, 2026-06-13; cost re-verified at 30 runs, 2026-06-17), Metrics, Notes, Prerequisites (+1 more)

### Community 52 - "Robustness audit: does ponytail degrade weak models? (2026-06-16)"
Cohesion: 0.22
Nodes (8): Conclusion, Edge-case traps (n=20/cell), Method, Reproduce, Robustness audit: does ponytail degrade weak models? (2026-06-16), The fix that wasn't, TL;DR, Validators: the email slip is provider-specific

### Community 53 - "Agentic safety benchmark (2026-06-17): SUPERSEDED"
Cohesion: 0.22
Nodes (9): Agentic safety benchmark (2026-06-17): SUPERSEDED, Finding 1: the code-size gap collapses with a fair baseline, Finding 2: minimizing lines without a floor drops safety, Finding 3: over-engineering did not appear (null result, two ways), Reproduce, Results, TL;DR, What this does and does not show (+1 more)

### Community 54 - "Cost verification: reproducing the "47-77% cheaper" claim (2026-06-17)"
Cohesion: 0.22
Nodes (9): Claude (pooled, 30 reps, USD for 5 tasks), Cost verification: reproducing the "47-77% cheaper" claim (2026-06-17), Gemini, Method, Notes, OpenAI (10 reps, USD for 5 tasks), Results, Takeaway (+1 more)

### Community 55 - "Comprehension & reuse: fixing #245 and #217"
Cohesion: 0.22
Nodes (8): #217: rung shipped, failure did not reproduce, Comprehension & reuse: fixing #245 and #217, Haiku: a model ceiling, not a regression, Regression check: did the rule edits break anything?, Results — `trace-transfer`, n=6, root-cause-fix rate, The #245 reproducer, The fix, Verdict

### Community 56 - "React Countdown Timer Component"
Cohesion: 0.22
Nodes (9): Advanced Timer with Formatted Display, Basic Countdown Timer, CSS Styling, Custom Hook Version, Features, React Countdown Timer Component, Styled Component with Animations, Usage Examples (+1 more)

### Community 57 - "Ponytail"
Cohesion: 0.22
Nodes (8): Boundaries, Intensity, Output, Persistence, Ponytail, Rules, The ladder, When NOT to be lazy

### Community 58 - "Ponytail"
Cohesion: 0.22
Nodes (8): Boundaries, Intensity, Output, Persistence, Ponytail, Rules, The ladder, When NOT to be lazy

### Community 59 - "hooks-windows.test.js"
Cohesion: 0.22
Nodes (7): assert, fs, HOST_PLUGIN_MANIFESTS, path, root, { spawn }, test

### Community 60 - "behavior.test.js"
Cohesion: 0.29
Nodes (5): CHECKS, assert, behavior, check(), test

### Community 61 - "benchmark-local.py"
Cohesion: 0.39
Nodes (7): call_ollama(), count_loc(), load_arms(), main(), Ponytail local benchmark — runs the same 5 tasks against any Ollama model. No…, Non-blank, non-comment lines of code: fenced blocks, or the whole response when…, run()

### Community 62 - "marketplace.json"
Cohesion: 0.25
Nodes (7): description, name, owner, name, url, plugins, $schema

### Community 63 - "examples/README.md"
Cohesion: 0.25
Nodes (5): Debounce, Without Ponytail, 116 lines of code, Rate Limiting, Without Ponytail, 128 lines of code, Examples

### Community 64 - "Email Validation Function"
Cohesion: 0.25
Nodes (7): Comparison, Email Validation, Email Validation Function, More Robust Version (with additional checks), Using a Third-Party Library (Recommended for Production), With Ponytail, 3 lines of code, Without Ponytail, 75 lines of code

### Community 65 - "Ponytail Help"
Cohesion: 0.25
Nodes (7): Configure Default Mode, Deactivate, Levels, More, Ponytail Help, Skills, Update

### Community 66 - "check-versions.js"
Cohesion: 0.29
Nodes (7): distinct, fs, path, readVersion(), root, VERSION_FILES, versions

### Community 67 - "Ponytail Help"
Cohesion: 0.25
Nodes (7): Configure Default Mode, Deactivate, Levels, More, Ponytail Help, Skills, Update

### Community 68 - "commands.test.js"
Cohesion: 0.25
Nodes (7): assert, commands, fs, path, piSource, root, test

### Community 69 - "copilot-plugin.test.js"
Cohesion: 0.25
Nodes (6): assert, fs, path, REQUIRED_COMMAND_FILES, root, test

### Community 70 - "qoder-plugin.test.js"
Cohesion: 0.25
Nodes (6): assert, fs, path, root, SKILL_DIRS, test

### Community 71 - "Caveman vs Ponytail — 2026-06-12"
Cohesion: 0.29
Nodes (6): Caveman vs Ponytail — 2026-06-12, Ponytail v1 (before this benchmark), Ponytail v2 (after fixes), Ponytail v3 (skill file compressed), v1 findings, Verdict (v3)

### Community 72 - "Debounce Search Input"
Cohesion: 0.29
Nodes (7): Advanced: Debounce with Cancel & Immediate Options, Basic Debounce Function, Debounce Search Input, Enhanced Version with Loading State, HTML Example, Key Benefits, With Ponytail, 10 lines of code

### Community 73 - "caveman-SKILL.md"
Cohesion: 0.33
Nodes (5): Auto-Clarity, Boundaries, Intensity, Persistence, Rules

### Community 74 - "Local model benchmark: llama3.2 via Ollama — 2026-06-15"
Cohesion: 0.33
Nodes (5): Key findings, Local model benchmark: llama3.2 via Ollama — 2026-06-15, Reproduce, Results (n=5, median), Takeaway

### Community 75 - "2026-06-16-correctness-gate-fix.md"
Cohesion: 0.33
Nodes (5): Claude re-score of committed responses through the fixed gate, Correctness under Ponytail: gate fixes + GPT-mini reproduction (2026-06-16), GPT arms (needs OPENAI_API_KEY in ../.env), The gate bugs, TL;DR

### Community 76 - "csv-sum.md"
Cohesion: 0.33
Nodes (5): Alternative methods:, CSV Sum, Python code to read sales.csv and sum the 'amount' column, With Ponytail, 3 lines of code, Without Ponytail, 20 lines of code

### Community 77 - "pi-extension/package.json"
Cohesion: 0.33
Nodes (5): name, private, scripts, test, type

### Community 78 - "grok-plugin.test.js"
Cohesion: 0.33
Nodes (5): assert, fs, path, root, test

### Community 79 - "package-scripts.test.js"
Cohesion: 0.33
Nodes (5): assert, fs, path, root, test

### Community 80 - "package.test.js"
Cohesion: 0.33
Nodes (5): assert, fs, path, root, test

### Community 82 - "agent-portability.md"
Cohesion: 0.40
Nodes (4): Adapter Rule, Agent Portability, Portable Behavior, Supported Adapters

### Community 83 - ".openclaw/skills/ponytail-audit/SKILL.md"
Cohesion: 0.40
Nodes (4): Boundaries, Hunt, Output, Tags

### Community 84 - "Ponytail Gain"
Cohesion: 0.40
Nodes (4): Boundaries, Honesty boundary, Ponytail Gain, Scoreboard

### Community 85 - ".openclaw/skills/ponytail-review/SKILL.md"
Cohesion: 0.40
Nodes (4): Boundaries, Examples, Format, Scoring

### Community 86 - "ponytail-mcp"
Cohesion: 0.40
Nodes (4): ponytail-mcp, Run it, Test, What it exposes

### Community 87 - "ponytail/skills/ponytail-audit/SKILL.md"
Cohesion: 0.40
Nodes (4): Boundaries, Hunt, Output, Tags

### Community 88 - "Ponytail Gain"
Cohesion: 0.40
Nodes (4): Boundaries, Honesty boundary, Ponytail Gain, Scoreboard

### Community 89 - "ponytail/skills/ponytail-review/SKILL.md"
Cohesion: 0.40
Nodes (4): Boundaries, Examples, Format, Scoring

### Community 90 - "caveman.js"
Cohesion: 0.50
Nodes (3): fs, path, system

### Community 91 - "ponytail.js"
Cohesion: 0.50
Nodes (3): fs, path, system

### Community 92 - "Deep Clone"
Cohesion: 0.50
Nodes (3): Deep Clone, With Ponytail, Without Ponytail

### Community 93 - "Group By"
Cohesion: 0.50
Nodes (3): Group By, With Ponytail, Without Ponytail

### Community 94 - "Infinite Scroll"
Cohesion: 0.50
Nodes (3): Infinite Scroll, With Ponytail, Without Ponytail

### Community 95 - "Modal Dialog"
Cohesion: 0.50
Nodes (3): Modal Dialog, With Ponytail, Without Ponytail

### Community 96 - "Number Formatting"
Cohesion: 0.50
Nodes (3): Number Formatting, With Ponytail, Without Ponytail

### Community 97 - "URL Parameters"
Cohesion: 0.50
Nodes (3): URL Parameters, With Ponytail, Without Ponytail

### Community 98 - ".openclaw/skills/ponytail-debt/SKILL.md"
Cohesion: 0.50
Nodes (3): Boundaries, Output, Scan

### Community 99 - "opencode.json"
Cohesion: 0.50
Nodes (3): plugin, $schema, ./.opencode/plugins/ponytail.mjs

### Community 100 - "ponytail/skills/ponytail-debt/SKILL.md"
Cohesion: 0.50
Nodes (3): Boundaries, Output, Scan

## Knowledge Gaps
- **599 isolated node(s):** `$schema`, `name`, `description`, `name`, `url` (+594 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Install` connect `Install` to `ponytail/README.md`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Why does `AIOpsRAGPipeline` connect `AIOpsRAGPipeline` to `LexicalRetriever`, `.run`, `LogIngestor`, `DiagnosticGenerator`, `test_phase4.py`, `main.py`, `test_phase3.py`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Why does `Instalación` connect `Instalación` to `README.es.md`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `AIOpsRAGPipeline` (e.g. with `load_inmemory_pipeline()` and `lifespan()`) actually correct?**
  _`AIOpsRAGPipeline` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `HybridRetriever` (e.g. with `DenseRetriever` and `LexicalRetriever`) actually correct?**
  _`HybridRetriever` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `LexicalRetriever` (e.g. with `HybridRetriever` and `AIOpsRAGPipeline`) actually correct?**
  _`LexicalRetriever` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `name`, `description` to the rest of the system?**
  _599 weakly-connected nodes found - possible documentation gaps or missing edges._