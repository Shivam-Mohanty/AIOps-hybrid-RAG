"use client";

import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Award,
  Zap,
  Target,
  FileCheck2,
  BookOpen,
  Info,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { BenchmarkSummaryData, getBenchmarkSummary } from "@/lib/api";

export const BenchmarkDashboard: React.FC = () => {
  const benchmarkData: BenchmarkSummaryData = getBenchmarkSummary();
  const [activeMetricView, setActiveMetricView] = useState<"precision" | "mrr">("precision");

  const { baseline, adaptive, improvements } = benchmarkData.metrics;

  // Chart Data for Precision@1
  const precisionData = [
    {
      category: "Identifier-Heavy",
      Baseline: Number((baseline.identifier_heavy.precision_at_1 * 100).toFixed(1)),
      Adaptive: Number((adaptive.identifier_heavy.precision_at_1 * 100).toFixed(1)),
    },
    {
      category: "Conceptual",
      Baseline: Number((baseline.conceptual.precision_at_1 * 100).toFixed(1)),
      Adaptive: Number((adaptive.conceptual.precision_at_1 * 100).toFixed(1)),
    },
    {
      category: "Overall (All 100)",
      Baseline: Number((baseline.overall.precision_at_1 * 100).toFixed(1)),
      Adaptive: Number((adaptive.overall.precision_at_1 * 100).toFixed(1)),
    },
  ];

  // Chart Data for MRR@3
  const mrrData = [
    {
      category: "Identifier-Heavy",
      Baseline: Number(baseline.identifier_heavy.mrr_at_3.toFixed(3)),
      Adaptive: Number(adaptive.identifier_heavy.mrr_at_3.toFixed(3)),
    },
    {
      category: "Conceptual",
      Baseline: Number(baseline.conceptual.mrr_at_3.toFixed(3)),
      Adaptive: Number(adaptive.conceptual.mrr_at_3.toFixed(3)),
    },
    {
      category: "Overall (All 100)",
      Baseline: Number(baseline.overall.mrr_at_3.toFixed(3)),
      Adaptive: Number(adaptive.overall.mrr_at_3.toFixed(3)),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="rounded-2xl border border-slate-800 bg-[#111827]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400">
                IEEE Benchmark Study
              </span>
              <span className="text-xs text-slate-500">
                Evaluated across 100 Ground-Truth AIOps Queries
              </span>
            </div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Empirical Performance & Research Benchmarks
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
              Comparative empirical evaluation pitting the <strong>Proposed Adaptive Hybrid RAG Router</strong> against the <strong>Dalali et al. (IEEE GAST 2026) Fixed Hybrid Baseline</strong> (0.7 Semantic / 0.3 Lexical).
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-right">
            <span className="text-[11px] text-slate-400 block">Evaluation Dataset</span>
            <span className="font-mono text-sm font-bold text-cyan-300">
              {benchmarkData.total_queries_evaluated} Incidents
            </span>
            <span className="text-[10px] text-slate-500 block">50 Identifiers / 50 Conceptual</span>
          </div>
        </div>
      </div>

      {/* Top 4 Key Metric Highlight Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Identifier Precision Gain */}
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 via-slate-900/80 to-[#111827] p-5 shadow-lg shadow-emerald-500/5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-emerald-400">Identifier Precision@1</span>
            <Award className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-white">
              {(adaptive.identifier_heavy.precision_at_1 * 100).toFixed(0)}%
            </span>
            <span className="text-xs text-slate-500 line-through">
              {(baseline.identifier_heavy.precision_at_1 * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{improvements.identifier_heavy_precision_at_1_gain_pct.toFixed(0)}% Gain 🚀</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Exact match BM25 boosting eliminates vector drift
          </span>
        </div>

        {/* Card 2: Identifier MRR Gain */}
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/30 via-slate-900/80 to-[#111827] p-5 shadow-lg shadow-indigo-500/5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-indigo-400">Identifier MRR@3</span>
            <Target className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-white">
              {adaptive.identifier_heavy.mrr_at_3.toFixed(3)}
            </span>
            <span className="text-xs text-slate-500 line-through">
              {baseline.identifier_heavy.mrr_at_3.toFixed(3)}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{(adaptive.identifier_heavy.mrr_at_3 - baseline.identifier_heavy.mrr_at_3).toFixed(3)} Reciprocal Rank</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Mean reciprocal rank over top-3 candidates
          </span>
        </div>

        {/* Card 3: Overall Precision@1 */}
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/30 via-slate-900/80 to-[#111827] p-5 shadow-lg shadow-cyan-500/5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-cyan-400">Overall Precision@1</span>
            <FileCheck2 className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-white">
              {(adaptive.overall.precision_at_1 * 100).toFixed(0)}%
            </span>
            <span className="text-xs text-slate-500 line-through">
              {(baseline.overall.precision_at_1 * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{improvements.overall_precision_at_1_gain_pct.toFixed(1)}% Improvement</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Macro average across all 100 evaluation queries
          </span>
        </div>

        {/* Card 4: p95 Tail Latency */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/30 via-slate-900/80 to-[#111827] p-5 shadow-lg shadow-amber-500/5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-amber-400">Adaptive p95 Latency</span>
            <Zap className="h-4 w-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-white">
              {adaptive.overall.p95_latency_ms.toFixed(0)}
            </span>
            <span className="text-xs text-slate-400 font-sans">ms</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-amber-300">
            <span>Includes Cross-Encoder Neural Rerank</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 block">
            Measured with full warmup-adjusted timer
          </span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="rounded-2xl border border-slate-800 bg-[#111827]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-indigo-400" />
              Empirical Evaluation: Baseline vs. Adaptive Router
            </h3>
            <p className="text-xs text-slate-400">
              Comparative benchmark across query archetypes (Identifier-Heavy vs Conceptual vs Overall)
            </p>
          </div>

          {/* Metric Selector Toggle */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1">
            <button
              onClick={() => setActiveMetricView("precision")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                activeMetricView === "precision"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Precision@1 (%)
            </button>
            <button
              onClick={() => setActiveMetricView("mrr")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                activeMetricView === "mrr"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              MRR@3 Score
            </button>
          </div>
        </div>

        {/* Recharts Container */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={activeMetricView === "precision" ? precisionData : mrrData}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="category" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                domain={activeMetricView === "precision" ? [0, 100] : [0, 1.0]}
                unit={activeMetricView === "precision" ? "%" : ""}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#f8fafc",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
              <Bar dataKey="Baseline" fill="#64748b" radius={[4, 4, 0, 0]} name="Dalali et al. Fixed Baseline" />
              <Bar dataKey="Adaptive" fill="#10b981" radius={[4, 4, 0, 0]} name="Our Adaptive Router (Dynamic)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full Empirical Evaluation Table */}
      <div className="rounded-2xl border border-slate-800 bg-[#111827]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="mb-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-cyan-400" />
            Empirical Results Matrix
          </h3>
          <p className="text-xs text-slate-400">
            Standardized evaluation metrics across 100 queries
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-slate-400 uppercase tracking-wider font-mono text-[11px]">
              <tr>
                <th className="px-4 py-3">Query Archetype</th>
                <th className="px-4 py-3">Baseline P@1</th>
                <th className="px-4 py-3 text-emerald-400">Adaptive P@1</th>
                <th className="px-4 py-3">Baseline MRR@3</th>
                <th className="px-4 py-3 text-cyan-400">Adaptive MRR@3</th>
                <th className="px-4 py-3">p95 Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-3 font-sans font-medium text-slate-200">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 mr-2"></span>
                  Identifier-Heavy (Exact Error / Hex / UUID)
                </td>
                <td className="px-4 py-3 text-slate-400">{(baseline.identifier_heavy.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.identifier_heavy.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-slate-400">{baseline.identifier_heavy.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-cyan-400">{adaptive.identifier_heavy.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.identifier_heavy.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-3 font-sans font-medium text-slate-200">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-400 mr-2"></span>
                  Conceptual (Semantic Natural Language)
                </td>
                <td className="px-4 py-3 text-slate-400">{(baseline.conceptual.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.conceptual.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-slate-400">{baseline.conceptual.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-cyan-400">{adaptive.conceptual.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.conceptual.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
              <tr className="bg-slate-900/60 font-semibold text-white">
                <td className="px-4 py-3 font-sans">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-white mr-2"></span>
                  OVERALL (Macro Evaluation)
                </td>
                <td className="px-4 py-3 text-slate-400">{(baseline.overall.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.overall.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-slate-400">{baseline.overall.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-cyan-400">{adaptive.overall.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.overall.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
