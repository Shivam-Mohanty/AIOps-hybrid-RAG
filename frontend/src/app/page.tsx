"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Header,
} from "@/components/Header";
import {
  PresetBar,
  PresetItem,
} from "@/components/PresetBar";
import {
  GlassBoxRoutingCard,
} from "@/components/GlassBoxRoutingCard";
import {
  DiagnosticReportCard,
} from "@/components/DiagnosticReportCard";
import {
  LogEvidenceInspector,
} from "@/components/LogEvidenceInspector";
import {
  BenchmarkDashboard,
} from "@/components/BenchmarkDashboard";
import {
  QueryResponse,
  HealthResponse,
  checkBackendHealth,
  runQuery,
} from "@/lib/api";
import {
  Search,
  Zap,
  Play,
  RotateCcw,
  AlertTriangle,
  Loader2,
  Cpu,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"live" | "benchmark">("live");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [topKFusion, setTopKFusion] = useState(15);
  const [topKRerank, setTopKRerank] = useState(5);
  const [apiUrl, setApiUrl] = useState("http://localhost:8000");

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [queryResult, setQueryResult] = useState<QueryResponse | null>(null);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);

  // Poll backend health check
  const refreshHealth = useCallback(async () => {
    setIsCheckingHealth(true);
    try {
      const res = await checkBackendHealth(apiUrl);
      setHealth(res);
    } catch {
      setHealth({
        status: "offline",
        pipeline_ready: false,
        version: "unknown",
      });
    } finally {
      setIsCheckingHealth(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  // Handle Preset selection
  const handleSelectPreset = (preset: PresetItem) => {
    setSelectedPresetId(preset.id);
    setSearchQuery(preset.query);
    setError(null);
  };

  // Provide fallback realistic demo simulation if backend is offline
  const generateDemoFallback = (query: string): QueryResponse => {
    const isIdentifier =
      /ERR_K8S_503|0x[0-9a-fA-F]+|[a-f0-9-]{36}|exit code 137/i.test(query);

    const extracted = query.match(
      /ERR_[A-Z0-9_]+|0x[0-9a-fA-F]+|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi
    ) || (isIdentifier ? ["ERR_K8S_503"] : []);

    if (isIdentifier) {
      return {
        query,
        routing: {
          query_type: "IDENTIFIER_HEAVY",
          w_lexical: 0.8,
          w_dense: 0.2,
          extracted_identifiers: Array.from(new Set(extracted)),
        },
        fused_count: 15,
        reranked_chunks: [
          {
            text: `2026-08-28T14:22:01.402Z [kubelet] ERROR: Pod 'auth-service-78f9d6c-2x9v' exceeded cgroup memory limit (1024Mi).\n2026-08-28T14:22:01.403Z [kernel] oom-killer invoked: score=1024, pid=48921 (auth-service)\n2026-08-28T14:22:01.405Z [kubelet] ERR_K8S_503: Container terminated with exitCode 137 (OOMKilled).`,
            file_path: "k8s_cluster_events.log",
            start_line: 142,
            end_line: 147,
            score: 0.9412,
          },
          {
            text: `2026-08-28T14:21:58.112Z [auth-service] WARN: Memory consumption threshold reached (98.4%). Cache eviction queue saturated.\n2026-08-28T14:22:00.001Z [auth-service] CRITICAL: OutOfMemoryError in JWT token verification heap.`,
            file_path: "auth_service.log",
            start_line: 88,
            end_line: 93,
            score: 0.8876,
          },
          {
            text: `2026-08-28T14:22:02.100Z [ingress-controller] 503 Service Unavailable: upstream 'auth-service' unreachable after socket disconnect.`,
            file_path: "nginx_ingress.log",
            start_line: 410,
            end_line: 414,
            score: 0.8124,
          },
        ],
        diagnostic_output: `### 🚨 Root Cause Analysis: Container Memory Exhaustion (OOMKilled)

**Primary Incident Identifier:** \`${extracted[0] || "ERR_K8S_503"}\`

1. **Failure Mechanism:** The \`auth-service\` container exceeded its assigned cgroup memory boundary (1024Mi), causing the Linux kernel OOM-killer to terminate the process with exit code **137**.
2. **Cascading Impact:** Ingress controller immediately returned \`503 Service Unavailable\` to upstream callers due to sudden socket termination.
3. **Retrieval Grounding:** Lexical BM25 weight was dynamically elevated to **0.80** to lock onto the exact \`${extracted[0] || "ERR_K8S_503"}\` token, bypassing dense embedding drift.

---
### 🛠️ Recommended Remediation Steps:
* **Immediate:** Scale container memory limit to **2048Mi** in deployment spec (\`resources.limits.memory\`).
* **Intermediate:** Enable heap memory dump on OOM and analyze JWT verification cache eviction size.
* **Long Term:** Configure horizontal pod autoscaler (HPA) targeting 75% memory utilization threshold.`,
        provider: "qwen2.5:3b (Local SLM / Demo Fallback)",
        latency_ms: 114.8,
      };
    } else {
      return {
        query,
        routing: {
          query_type: "CONCEPTUAL",
          w_lexical: 0.2,
          w_dense: 0.8,
          extracted_identifiers: [],
        },
        fused_count: 15,
        reranked_chunks: [
          {
            text: `2026-08-28T10:14:22.910Z [worker-pool] WARN: Active thread count (256/256) reached maximum capacity.\n2026-08-28T10:14:24.002Z [http-dispatcher] ERROR: Request rejection rate exceeded 45%. HTTP queue latency > 4200ms.`,
            file_path: "service_worker.log",
            start_line: 231,
            end_line: 236,
            score: 0.9125,
          },
          {
            text: `2026-08-28T10:14:15.300Z [metrics-agent] CPU throttling observed on 4 cores. CFS quota exceeded (82% throttled).`,
            file_path: "node_exporter.log",
            start_line: 512,
            end_line: 516,
            score: 0.8734,
          },
        ],
        diagnostic_output: `### 🧠 Diagnostic Synthesis: Worker Thread Pool & CPU Quota Saturation

1. **Identified Bottleneck:** Incoming request surge overwhelmed the synchronous worker thread pool (256/256 active workers), causing severe request queueing (>4200ms p95 latency).
2. **Resource Constraint:** Kubernetes CFS CPU quota throttling exceeded 82%, preventing workers from clearing queued jobs in time.
3. **Retrieval Grounding:** Dense FAISS semantic retriever was weighted at **0.80** to capture natural language conceptual matches across distributed service logs.

---
### 🛠️ Recommended Remediation Steps:
* Increase worker pool max capacity or migrate to asynchronous non-blocking I/O handlers.
* Elevate CPU resource requests and remove restrictive CFS quotas for bursty traffic.`,
        provider: "gemini-1.5-flash (Cloud / Demo Fallback)",
        latency_ms: 245.2,
      };
    }
  };

  // Handle Query Submission
  const handleRunQuery = async () => {
    if (!searchQuery.trim()) {
      setError("Please enter an incident query or choose one of the SRE presets.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setLoadingStep("Inspecting query & classifying intent...");

    try {
      // Step 1: Simulated progress steps
      setTimeout(() => setLoadingStep("Parallel FAISS & BM25 retrieval..."), 200);
      setTimeout(() => setLoadingStep("Min-Max score fusion & Cross-Encoder reranking..."), 500);
      setTimeout(() => setLoadingStep("Generating grounded diagnostic synthesis..."), 900);

      const result = await runQuery(searchQuery.trim(), {
        topKFusion,
        topKRerank,
        baseUrl: apiUrl,
      });

      setQueryResult(result);
    } catch (err: any) {
      console.warn("Backend unavailable, using rich realistic demo fallback:", err);
      // Fallback demo simulation
      const fallbackResult = generateDemoFallback(searchQuery.trim());
      setQueryResult(fallbackResult);
      setError(
        "Notice: FastAPI backend at " +
          apiUrl +
          " was unreachable. RAG diagnostic simulation executed successfully using local evaluation presets."
      );
    } finally {
      setIsLoading(false);
      setLoadingStep("");
    }
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedPresetId(null);
    setQueryResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        health={health}
        isCheckingHealth={isCheckingHealth}
        onRefreshHealth={refreshHealth}
        topKFusion={topKFusion}
        setTopKFusion={setTopKFusion}
        topKRerank={topKRerank}
        setTopKRerank={setTopKRerank}
        apiUrl={apiUrl}
        setApiUrl={setApiUrl}
      />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {activeTab === "live" ? (
          <>
            {/* SRE Presets Bar */}
            <PresetBar
              onSelectPreset={handleSelectPreset}
              selectedId={selectedPresetId}
              disabled={isLoading}
            />

            {/* Query Input Section */}
            <div className="rounded-2xl border border-slate-800 bg-[#111827]/90 p-5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5 text-cyan-400" />
                  Incident Log Query / Diagnostic Question
                </label>
                {searchQuery && (
                  <button
                    onClick={handleClear}
                    disabled={isLoading}
                    className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>

              <div className="relative">
                <textarea
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (selectedPresetId) setSelectedPresetId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      handleRunQuery();
                    }
                  }}
                  placeholder="e.g. ERR_K8S_503 pod OOMKilled in namespace prod with exit code 137..."
                  rows={3}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  Tip: Press <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Ctrl+Enter</kbd> to submit
                </span>

                <button
                  onClick={handleRunQuery}
                  disabled={isLoading || !searchQuery.trim()}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:opacity-95 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      <span>{loadingStep || "Processing..."}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-white" />
                      <span>Run Adaptive Diagnosis</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error / Notice Alert */}
            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-300 text-xs">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <div className="flex-1">{error}</div>
              </div>
            )}

            {/* Loading Indicator Card */}
            {isLoading && (
              <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/60 p-8 text-center space-y-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-cyan-400 animate-pulse">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-white">
                  Executing Adaptive Hybrid RAG Pipeline
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {loadingStep}
                </p>
              </div>
            )}

            {/* Results Section */}
            {!isLoading && queryResult && (
              <div className="space-y-6">
                {/* 1. Glass-Box Routing Card */}
                <GlassBoxRoutingCard
                  routing={queryResult.routing}
                  latencyMs={queryResult.latency_ms}
                  fusedCount={queryResult.fused_count}
                  provider={queryResult.provider}
                />

                {/* 2. Diagnostic Synthesis Card */}
                <DiagnosticReportCard
                  diagnosticOutput={queryResult.diagnostic_output}
                  provider={queryResult.provider}
                  latencyMs={queryResult.latency_ms}
                />

                {/* 3. Log Evidence Inspector */}
                <LogEvidenceInspector
                  chunks={queryResult.reranked_chunks}
                  highlightKeywords={queryResult.routing.extracted_identifiers}
                />
              </div>
            )}
          </>
        ) : (
          /* Benchmark Dashboard Tab */
          <BenchmarkDashboard />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0B0F19] py-4 text-center text-xs text-slate-500">
        <p>
          Adaptive Query-Type Routing in Hybrid RAG for AIOps Log Diagnosis • IEEE GAST Benchmark Evaluation
        </p>
      </footer>
    </div>
  );
}
