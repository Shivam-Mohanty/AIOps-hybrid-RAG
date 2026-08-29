"use client";

import React, { useState } from "react";
import {
  Compass,
  Database,
  FileCode2,
  Copy,
  Check,
  Zap,
  Layers,
  Sparkles,
} from "lucide-react";
import { RoutingInfo } from "@/lib/api";

interface GlassBoxRoutingCardProps {
  routing: RoutingInfo;
  latencyMs: number;
  fusedCount: number;
  provider: string;
}

export const GlassBoxRoutingCard: React.FC<GlassBoxRoutingCardProps> = ({
  routing,
  latencyMs,
  fusedCount,
  provider,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isIdentifier = routing.query_type === "IDENTIFIER_HEAVY";
  const wLexPct = Math.round(routing.w_lexical * 100);
  const wDensePct = Math.round(routing.w_dense * 100);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-[#111827]/90 p-5 shadow-xl backdrop-blur-md transition-all">
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-400">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              Glass-Box Routing Decision
              <span className="text-[11px] font-normal text-slate-400">
                (Adaptive Query Classifier)
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Real-time dynamic weight synthesis calculated from query inspection
            </p>
          </div>
        </div>

        {/* Classification Pill */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
              isIdentifier
                ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 shadow-lg shadow-emerald-500/10"
                : "border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 shadow-lg shadow-indigo-500/10"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isIdentifier ? "bg-emerald-400 animate-ping" : "bg-indigo-400 animate-pulse"
              }`}
            />
            <span>{routing.query_type.replace("_", " ")}</span>
          </div>
        </div>
      </div>

      {/* Grid of details */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: Dual Weight Gauge (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                Dynamic Fusion Weight Allocation
              </span>
              <span className="text-slate-400 font-mono text-[11px]">
                w_lexical: <strong className="text-emerald-400">{routing.w_lexical.toFixed(2)}</strong> | w_dense: <strong className="text-indigo-400">{routing.w_dense.toFixed(2)}</strong>
              </span>
            </div>

            {/* Split Progress Meter Bar */}
            <div className="h-5 w-full overflow-hidden rounded-lg bg-slate-800/80 p-0.5 flex border border-slate-700/60 shadow-inner">
              <div
                style={{ width: `${wLexPct}%` }}
                className="flex items-center justify-center rounded-l-md bg-gradient-to-r from-emerald-600 to-teal-500 text-[11px] font-bold text-slate-950 transition-all duration-700 ease-out shadow-sm"
              >
                {wLexPct >= 15 && `BM25 ${wLexPct}%`}
              </div>
              <div
                style={{ width: `${wDensePct}%` }}
                className="flex items-center justify-center rounded-r-md bg-gradient-to-r from-indigo-500 to-cyan-500 text-[11px] font-bold text-white transition-all duration-700 ease-out shadow-sm"
              >
                {wDensePct >= 15 && `FAISS ${wDensePct}%`}
              </div>
            </div>

            {/* Sub Labels */}
            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <FileCode2 className="h-3.5 w-3.5" />
                <span className="font-medium">BM25 Exact Lexical ({wLexPct}%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-400">
                <Database className="h-3.5 w-3.5" />
                <span className="font-medium">FAISS Dense Semantic ({wDensePct}%)</span>
              </div>
            </div>
          </div>

          {/* Extracted Identifiers */}
          <div className="mt-4 pt-3 border-t border-slate-800/70">
            <span className="text-[11px] font-medium text-slate-400 block mb-1.5">
              Extracted Regex Entities & Error Tokens:
            </span>
            {routing.extracted_identifiers && routing.extracted_identifiers.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {routing.extracted_identifiers.map((ident) => (
                  <button
                    key={ident}
                    onClick={() => handleCopy(ident)}
                    className="group flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
                    title="Click to copy identifier"
                  >
                    <span>{ident}</span>
                    {copiedId === ident ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3 text-emerald-400/60 opacity-60 group-hover:opacity-100" />
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs italic text-slate-500">
                No exact hexadecimal, error codes, or UUID patterns detected — query evaluated conceptually.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Execution Metrics & Provider (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {/* Latency Box */}
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-medium">E2E Latency</span>
              <Zap className="h-3.5 w-3.5 text-amber-400" />
            </div>
            <div className="text-lg font-bold font-mono text-white">
              {latencyMs} <span className="text-xs font-normal text-slate-400">ms</span>
            </div>
            <span className="text-[10px] text-slate-500">
              Warmup-adjusted pipeline latency
            </span>
          </div>

          {/* Fused Candidates */}
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-medium">Fused Candidates</span>
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <div className="text-lg font-bold font-mono text-cyan-300">
              {fusedCount} <span className="text-xs font-normal text-slate-400">chunks</span>
            </div>
            <span className="text-[10px] text-slate-500">
              Ranked via Min-Max Fusion
            </span>
          </div>

          {/* Provider Box (spanning full width) */}
          <div className="col-span-2 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-400">
                Inference LLM Engine
              </span>
              <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 uppercase tracking-wide">
                Grounded
              </span>
            </div>
            <div className="text-sm font-semibold font-mono text-indigo-200 truncate">
              {provider}
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Strictly grounded on Cross-Encoder reranked evidence
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
