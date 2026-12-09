"use client";

import React, { useState, useEffect, useCallback } from "react";
import AsciiBackground from "@/components/ui/ascii-background";
import { Header } from "@/components/Header";
import { PresetBar, PresetItem } from "@/components/PresetBar";
import { GlassBoxRoutingCard } from "@/components/GlassBoxRoutingCard";
import { DiagnosticReportCard } from "@/components/DiagnosticReportCard";
import { LogEvidenceInspector } from "@/components/LogEvidenceInspector";
import { BenchmarkDashboard } from "@/components/BenchmarkDashboard";
import {
  DEFAULT_API_BASE_URL,
  QueryResponse,
  HealthResponse,
  checkBackendHealth,
  runQuery,
} from "@/lib/api";
import {
  Terminal,
  Play,
  RotateCcw,
  AlertTriangle,
  Loader2,
  Cpu,
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"live" | "benchmark">("live");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [topKFusion, setTopKFusion] = useState(15);
  const [topKRerank, setTopKRerank] = useState(5);
  const [apiUrl, setApiUrl] = useState(DEFAULT_API_BASE_URL);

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
    setLoadingStep("INSPECTING QUERY & CLASSIFYING INTENT...");

    try {
      setTimeout(() => setLoadingStep("PARALLEL FAISS & BM25 RETRIEVAL..."), 200);
      setTimeout(() => setLoadingStep("MIN-MAX SCORE FUSION & CROSS-ENCODER RERANK..."), 500);
      setTimeout(() => setLoadingStep("SYNTHESIZING GROUNDED ROOT CAUSE REPORT..."), 900);

      const result = await runQuery(searchQuery.trim(), {
        topKFusion,
        topKRerank,
        baseUrl: apiUrl,
      });

      setQueryResult(result);
    } catch (err: any) {
      console.warn("Backend unavailable, using rich realistic demo fallback:", err);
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
    <div className="min-h-screen bg-black text-neutral-100 flex flex-col font-mono relative overflow-x-hidden selection:bg-white selection:text-black">
      {/* Background Unicorn Studio WebGL ASCII canvas - dimmed overlay */}
      <AsciiBackground className="fixed inset-0 w-full h-full z-0" opacity={0.25} />

      {/* Screen Corner Reticle Accents */}
      <div className="fixed top-0 left-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-l-2 border-white/20 pointer-events-none z-40" />
      <div className="fixed top-0 right-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-r-2 border-white/20 pointer-events-none z-40" />
      <div className="fixed bottom-0 left-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-l-2 border-white/20 pointer-events-none z-40" />
      <div className="fixed bottom-0 right-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-r-2 border-white/20 pointer-events-none z-40" />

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
      <main className="relative z-10 flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {activeTab === "live" ? (
          <>
            {/* SRE Presets Bar */}
            <PresetBar
              onSelectPreset={handleSelectPreset}
              selectedId={selectedPresetId}
              disabled={isLoading}
            />

            {/* Query Input Console */}
            <div className="border border-white/20 bg-black/80 p-5 backdrop-blur-md relative">
              {/* Corner bracket accents */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white/40" />
              <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white/40" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white/40" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white/40" />

              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-neutral-400" />
                  <span>◆ DIAGNOSTIC.QUERY // ENTER INCIDENT LOGS OR ERROR SIGNATURE</span>
                </label>
                {searchQuery && (
                  <button
                    onClick={handleClear}
                    disabled={isLoading}
                    className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>[ RESET ]</span>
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
                  className="w-full border border-white/20 bg-black/90 px-4 py-3 text-xs text-white placeholder-neutral-500 transition-colors focus:border-white focus:outline-none font-mono"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-neutral-500 hidden sm:inline tracking-wider">
                  SHORTCUT: <kbd className="border border-white/20 bg-white/5 px-1.5 py-0.5 text-[10px] text-white">CTRL + ENTER</kbd> TO EXECUTE
                </span>

                {/* Landing page style CTA button */}
                <button
                  onClick={handleRunQuery}
                  disabled={isLoading || !searchQuery.trim()}
                  className="relative px-5 py-2.5 bg-transparent text-white font-mono text-xs border border-white hover:bg-white hover:text-black transition-all duration-200 group text-center uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                >
                  <span className="hidden lg:block absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="hidden lg:block absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  {isLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>{loadingStep || "PROCESSING PIPELINE..."}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>EXECUTE ADAPTIVE DIAGNOSIS</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error / Notice Alert */}
            {error && (
              <div className="flex items-start gap-3 border border-amber-500/40 bg-amber-950/20 p-4 text-amber-300 text-xs font-mono">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <div className="flex-1">{error}</div>
              </div>
            )}

            {/* Loading Indicator Card */}
            {isLoading && (
              <div className="border border-white/20 bg-black/90 p-8 text-center space-y-3 font-mono">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-white text-white animate-pulse">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-xs font-bold text-white tracking-widest uppercase">
                  EXECUTING HYBRID RAG RETRIEVAL PIPELINE
                </h3>
                <p className="text-[11px] text-neutral-400">
                  &gt; {loadingStep}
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

      {/* Technical Landing Page Style Footer */}
      <footer className="relative z-10 border-t border-white/20 bg-black/60 backdrop-blur-sm py-3 mt-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 text-[9px] font-mono text-white/50 tracking-wider">
          <div className="flex items-center gap-3 sm:gap-6">
            <span>PIPELINE.ACTIVE</span>
            <div className="hidden sm:flex gap-1">
              <div className="w-1 h-3 bg-white/40" style={{ height: "10px" }} />
              <div className="w-1 h-3 bg-white/40" style={{ height: "14px" }} />
              <div className="w-1 h-3 bg-white/40" style={{ height: "8px" }} />
              <div className="w-1 h-3 bg-white/40" style={{ height: "12px" }} />
            </div>
            <span>V1.0.0</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden sm:inline">◐ DIAGNOSTIC.ENGINE</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
              <div className="w-1 h-1 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
              <div className="w-1 h-1 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
            </div>
            <span>HYBRID RAG // BM25 + FAISS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
