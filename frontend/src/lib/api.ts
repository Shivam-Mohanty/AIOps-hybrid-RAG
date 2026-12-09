import benchmarkJson from "@/data/benchmark_summary.json";

export interface RoutingInfo {
  query_type: "IDENTIFIER_HEAVY" | "CONCEPTUAL";
  w_lexical: number;
  w_dense: number;
  extracted_identifiers: string[];
}

export interface ChunkInfo {
  text: string;
  file_path: string;
  start_line: number;
  end_line: number;
  score: number;
}

export interface QueryResponse {
  query: string;
  routing: RoutingInfo;
  fused_count: number;
  reranked_chunks: ChunkInfo[];
  diagnostic_output: string;
  provider: string;
  latency_ms: number;
}

export interface HealthResponse {
  status: string;
  pipeline_ready: boolean;
  version: string;
}

export interface BenchmarkMetricsCategory {
  precision_at_1: number;
  mrr_at_3: number;
  p95_latency_ms: number;
}

export interface BenchmarkSummaryData {
  timestamp: string;
  total_queries_evaluated: number;
  quick_mode: boolean;
  metrics: {
    baseline: {
      overall: BenchmarkMetricsCategory;
      identifier_heavy: BenchmarkMetricsCategory;
      conceptual: BenchmarkMetricsCategory;
    };
    adaptive: {
      overall: BenchmarkMetricsCategory;
      identifier_heavy: BenchmarkMetricsCategory;
      conceptual: BenchmarkMetricsCategory;
    };
    improvements: {
      overall_precision_at_1_gain_pct: number;
      identifier_heavy_precision_at_1_gain_pct: number;
    };
  };
}

export const DEFAULT_API_BASE_URL = "/backend";

export async function checkBackendHealth(
  baseUrl = DEFAULT_API_BASE_URL
): Promise<HealthResponse> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const cleanBase = baseUrl.replace(/\/+$/, "");
    const res = await fetch(`${cleanBase}/health`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return {
        status: "error",
        pipeline_ready: false,
        version: "unknown",
      };
    }
    return (await res.json()) as HealthResponse;
  } catch {
    return {
      status: "offline",
      pipeline_ready: false,
      version: "unknown",
    };
  }
}

export async function runQuery(
  query: string,
  options?: {
    topKFusion?: number;
    topKRerank?: number;
    baseUrl?: string;
  }
): Promise<QueryResponse> {
  const baseUrl = (options?.baseUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
  const top_k_fusion = options?.topKFusion ?? 15;
  const top_k_rerank = options?.topKRerank ?? 5;

  const res = await fetch(`${baseUrl}/api/v1/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query,
      top_k_fusion,
      top_k_rerank,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "Unknown error");
    throw new Error(`API Error (${res.status}): ${errText}`);
  }

  return (await res.json()) as QueryResponse;
}

export function getBenchmarkSummary(): BenchmarkSummaryData {
  return benchmarkJson as unknown as BenchmarkSummaryData;
}
