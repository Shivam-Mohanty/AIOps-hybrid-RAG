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
  Cpu,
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
    <div className="w-full border border-white/20 bg-black/80 p-5 backdrop-blur-md font-mono relative">
      {/* Corner bracket accents */}
      <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white/40" />
      <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white/40" />
      <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white/40" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white/40" />

      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center border border-white/30 bg-white/5 text-white">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
              <span>◆ ROUTING.DECISION // GLASS-BOX ENGINE</span>
            </h2>
            <p className="text-[11px] text-neutral-400 tracking-wide mt-0.5">
              Dynamic weight synthesis computed from AST / regex signature analysis
            </p>
          </div>
        </div>

        {/* Classification Badge */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 border px-3 py-1 text-xs font-bold tracking-widest uppercase ${
              isIdentifier
                ? "border-emerald-500/50 bg-emerald-950/30 text-emerald-400"
                : "border-white/40 bg-white/10 text-white"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isIdentifier ? "bg-emerald-400 animate-ping" : "bg-white animate-pulse"
              }`}
            />
            <span>[{routing.query_type.replace("_", " ")}]</span>
          </div>
        </div>
      </div>

      {/* Grid details */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: Dual Weight Gauge (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-white/15 bg-black/90 p-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-semibold text-white/90 flex items-center gap-2 tracking-wider">
                <Layers className="h-3.5 w-3.5 text-white/70" />
                FUSION WEIGHT ALLOCATION
              </span>
              <span className="text-neutral-400 text-[11px]">
                W_LEXICAL: <strong className="text-emerald-400">{routing.w_lexical.toFixed(2)}</strong> | W_DENSE: <strong className="text-white">{routing.w_dense.toFixed(2)}</strong>
              </span>
            </div>

            {/* Split Progress Meter Bar */}
            <div className="h-6 w-full border border-white/20 bg-neutral-950 p-0.5 flex">
              <div
                style={{ width: `${wLexPct}%` }}
                className="flex items-center justify-center bg-emerald-500 text-[10px] font-bold text-black transition-all duration-700 ease-out tracking-wider"
              >
                {wLexPct >= 15 && `BM25 ${wLexPct}%`}
              </div>
              <div
                style={{ width: `${wDensePct}%` }}
                className="flex items-center justify-center bg-white text-[10px] font-bold text-black transition-all duration-700 ease-out tracking-wider"
              >
                {wDensePct >= 15 && `FAISS ${wDensePct}%`}
              </div>
            </div>

            {/* Sub Labels */}
            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <FileCode2 className="h-3.5 w-3.5" />
                <span>BM25 EXACT LEXICAL ({wLexPct}%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/80">
                <Database className="h-3.5 w-3.5" />
                <span>FAISS DENSE SEMANTIC ({wDensePct}%)</span>
              </div>
            </div>
          </div>

          {/* Extracted Identifiers */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <span className="text-[11px] text-neutral-400 block mb-2 tracking-wider">
              ◆ EXTRACTED REGEX ENTITIES & TOKENS:
            </span>
            {routing.extracted_identifiers && routing.extracted_identifiers.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {routing.extracted_identifiers.map((ident) => (
                  <button
                    key={ident}
                    onClick={() => handleCopy(ident)}
                    className="group flex items-center gap-1.5 border border-emerald-500/40 bg-emerald-950/20 px-2.5 py-1 text-xs text-emerald-300 hover:border-emerald-400 hover:bg-emerald-900/30 transition-colors cursor-pointer"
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
              <p className="text-xs italic text-neutral-500">
                No regex tokens or hex signatures found — evaluated via semantic vector space.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Execution Metrics & Provider (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {/* Latency Box */}
          <div className="border border-white/15 bg-black/90 p-3.5">
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-xs tracking-wider">E2E LATENCY</span>
              <Zap className="h-3.5 w-3.5 text-white/70" />
            </div>
            <div className="text-xl font-bold text-white">
              {latencyMs} <span className="text-xs font-normal text-neutral-400">ms</span>
            </div>
            <span className="text-[10px] text-neutral-500 tracking-wider">
              WARMUP-ADJUSTED
            </span>
          </div>

          {/* Fused Candidates */}
          <div className="border border-white/15 bg-black/90 p-3.5">
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-xs tracking-wider">FUSED POOL</span>
              <Cpu className="h-3.5 w-3.5 text-white/70" />
            </div>
            <div className="text-xl font-bold text-white">
              {fusedCount} <span className="text-xs font-normal text-neutral-400">chunks</span>
            </div>
            <span className="text-[10px] text-neutral-500 tracking-wider">
              MIN-MAX SCORE FUSION
            </span>
          </div>

          {/* Provider Box (spanning full width) */}
          <div className="col-span-2 border border-white/15 bg-black/90 p-3.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-neutral-400 tracking-wider">
                SYNTHESIS INFERENCE ENGINE
              </span>
              <span className="border border-white/20 bg-white/5 px-1.5 py-0.5 text-[9px] text-white/80 uppercase tracking-widest">
                VERIFIED
              </span>
            </div>
            <div className="text-sm font-semibold text-white truncate">
              {provider}
            </div>
            <p className="text-[10px] text-neutral-500 mt-0.5 tracking-wider">
              STRICTLY GROUNDED ON TOP CROSS-ENCODER PASSAGES
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
