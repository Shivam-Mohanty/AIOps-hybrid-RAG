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
    <div className="space-y-6 font-mono">
      {/* Intro Header */}
      <div className="border border-white/20 bg-black/80 p-6 backdrop-blur-md relative">
        <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white/40" />
        <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white/40" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white/40" />
        <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white/40" />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="border border-white/30 bg-white/10 px-2 py-0.5 text-xs font-semibold text-white tracking-wider">
                IEEE BENCHMARK STUDY
              </span>
              <span className="text-xs text-neutral-400">
                // 100 Ground-Truth AIOps Queries Evaluated
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-wider sm:text-2xl">
              EMPIRICAL EVALUATION & LATENCY BENCHMARKS
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 leading-relaxed font-sans">
              Comparative benchmark evaluating the <strong>Proposed Adaptive Hybrid RAG Router</strong> against the <strong>Dalali et al. (IEEE GAST 2026) Fixed Hybrid Baseline</strong> (0.7 Semantic / 0.3 Lexical).
            </p>
          </div>

          <div className="border border-white/15 bg-black p-3 text-right">
            <span className="text-[11px] text-neutral-400 block tracking-wider">EVALUATION DATASET</span>
            <span className="font-mono text-sm font-bold text-white">
              {benchmarkData.total_queries_evaluated} INCIDENTS
            </span>
            <span className="text-[10px] text-neutral-500 block">50 Identifiers / 50 Conceptual</span>
          </div>
        </div>
      </div>

      {/* Top 4 Key Metric Highlight Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Identifier Precision Gain */}
        <div className="border border-white/15 bg-black/80 p-5 relative group hover:border-white/30 transition-colors">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold text-emerald-400 tracking-wider">IDENTIFIER P@1</span>
            <Award className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              {(adaptive.identifier_heavy.precision_at_1 * 100).toFixed(0)}%
            </span>
            <span className="text-xs text-neutral-500 line-through">
              {(baseline.identifier_heavy.precision_at_1 * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{improvements.identifier_heavy_precision_at_1_gain_pct.toFixed(0)}% GAIN</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 block">
            BM25 exact token lock eliminates vector drift
          </span>
        </div>

        {/* Card 2: Identifier MRR Gain */}
        <div className="border border-white/15 bg-black/80 p-5 relative group hover:border-white/30 transition-colors">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold text-white tracking-wider">IDENTIFIER MRR@3</span>
            <Target className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              {adaptive.identifier_heavy.mrr_at_3.toFixed(3)}
            </span>
            <span className="text-xs text-neutral-500 line-through">
              {baseline.identifier_heavy.mrr_at_3.toFixed(3)}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{(adaptive.identifier_heavy.mrr_at_3 - baseline.identifier_heavy.mrr_at_3).toFixed(3)} MRR</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 block">
            Mean reciprocal rank over top-3 candidates
          </span>
        </div>

        {/* Card 3: Overall Precision@1 */}
        <div className="border border-white/15 bg-black/80 p-5 relative group hover:border-white/30 transition-colors">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold text-white tracking-wider">OVERALL P@1</span>
            <FileCheck2 className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              {(adaptive.overall.precision_at_1 * 100).toFixed(0)}%
            </span>
            <span className="text-xs text-neutral-500 line-through">
              {(baseline.overall.precision_at_1 * 100).toFixed(0)}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>+{improvements.overall_precision_at_1_gain_pct.toFixed(1)}% IMPROVEMENT</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 block">
            Macro average across all 100 evaluation queries
          </span>
        </div>

        {/* Card 4: p95 Tail Latency */}
        <div className="border border-white/15 bg-black/80 p-5 relative group hover:border-white/30 transition-colors">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold text-white tracking-wider">ADAPTIVE P95</span>
            <Zap className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              {adaptive.overall.p95_latency_ms.toFixed(0)}
            </span>
            <span className="text-xs text-neutral-400">ms</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-300">
            <span>INCLUDES NEURAL CROSS-ENCODER</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 block">
            Measured with full warmup-adjusted timer
          </span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="border border-white/20 bg-black/80 p-6 backdrop-blur-md relative">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-white" />
              ◆ EMPIRICAL EVALUATION: BASELINE VS. ADAPTIVE ROUTER
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Comparative benchmark across query archetypes (Identifier-Heavy vs Conceptual vs Overall)
            </p>
          </div>

          {/* Metric Selector Toggle */}
          <div className="flex items-center gap-1 border border-white/20 bg-black p-1">
            <button
              onClick={() => setActiveMetricView("precision")}
              className={`px-3 py-1 text-xs tracking-wider transition-all cursor-pointer ${
                activeMetricView === "precision"
                  ? "bg-white text-black font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              PRECISION@1 (%)
            </button>
            <button
              onClick={() => setActiveMetricView("mrr")}
              className={`px-3 py-1 text-xs tracking-wider transition-all cursor-pointer ${
                activeMetricView === "mrr"
                  ? "bg-white text-black font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              MRR@3 SCORE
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
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="category" stroke="#737373" fontSize={11} tickLine={false} fontFamily="monospace" />
              <YAxis
                stroke="#737373"
                fontSize={11}
                tickLine={false}
                fontFamily="monospace"
                domain={activeMetricView === "precision" ? [0, 100] : [0, 1.0]}
                unit={activeMetricView === "precision" ? "%" : ""}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#000000",
                  borderColor: "#404040",
                  borderRadius: "0px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#ffffff",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px", fontFamily: "monospace", paddingTop: "10px" }} />
              <Bar dataKey="Baseline" fill="#525252" radius={[0, 0, 0, 0]} name="Dalali et al. Fixed Baseline" />
              <Bar dataKey="Adaptive" fill="#ffffff" radius={[0, 0, 0, 0]} name="Our Adaptive Router (Dynamic)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full Empirical Evaluation Table */}
      <div className="border border-white/20 bg-black/80 p-6 backdrop-blur-md relative">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-white" />
            ◆ EMPIRICAL RESULTS MATRIX
          </h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            Standardized evaluation metrics across 100 incident traces
          </p>
        </div>

        <div className="overflow-x-auto border border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/15 bg-white/5 text-neutral-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-4 py-2.5">QUERY ARCHETYPE</th>
                <th className="px-4 py-2.5">BASELINE P@1</th>
                <th className="px-4 py-2.5 text-white">ADAPTIVE P@1</th>
                <th className="px-4 py-2.5">BASELINE MRR@3</th>
                <th className="px-4 py-2.5 text-white">ADAPTIVE MRR@3</th>
                <th className="px-4 py-2.5">P95 LATENCY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-neutral-300">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-semibold text-white">
                  <span className="inline-block w-1.5 h-1.5 bg-emerald-400 mr-2"></span>
                  Identifier-Heavy (Exact Error / Hex / UUID)
                </td>
                <td className="px-4 py-3 text-neutral-400">{(baseline.identifier_heavy.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.identifier_heavy.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-neutral-400">{baseline.identifier_heavy.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-white">{adaptive.identifier_heavy.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.identifier_heavy.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-semibold text-white">
                  <span className="inline-block w-1.5 h-1.5 bg-white mr-2"></span>
                  Conceptual (Semantic Natural Language)
                </td>
                <td className="px-4 py-3 text-neutral-400">{(baseline.conceptual.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.conceptual.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-neutral-400">{baseline.conceptual.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-white">{adaptive.conceptual.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.conceptual.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
              <tr className="bg-white/5 font-bold text-white">
                <td className="px-4 py-3">
                  <span className="inline-block w-1.5 h-1.5 bg-white mr-2"></span>
                  OVERALL (Macro Evaluation)
                </td>
                <td className="px-4 py-3 text-neutral-400">{(baseline.overall.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 font-bold text-emerald-400">{(adaptive.overall.precision_at_1 * 100).toFixed(1)}%</td>
                <td className="px-4 py-3 text-neutral-400">{baseline.overall.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3 font-bold text-white">{adaptive.overall.mrr_at_3.toFixed(4)}</td>
                <td className="px-4 py-3">{adaptive.overall.p95_latency_ms.toFixed(1)} ms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
