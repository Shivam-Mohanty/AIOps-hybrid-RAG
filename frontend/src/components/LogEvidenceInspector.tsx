"use client";

import React, { useState } from "react";
import {
  FileText,
  ChevronDown,
  ChevronUp,
  FileCode,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { ChunkInfo } from "@/lib/api";

interface LogEvidenceInspectorProps {
  chunks: ChunkInfo[];
  highlightKeywords?: string[];
}

export const LogEvidenceInspector: React.FC<LogEvidenceInspectorProps> = ({
  chunks,
  highlightKeywords = [],
}) => {
  // Expand first 2 chunks by default
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({
    0: true,
    1: true,
  });

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const expandAll = () => {
    const all: Record<number, boolean> = {};
    chunks.forEach((_, idx) => {
      all[idx] = true;
    });
    setExpandedIndices(all);
  };

  const collapseAll = () => {
    setExpandedIndices({});
  };

  const formatLineNumber = (lineNum: number) => {
    return lineNum.toString().padStart(4, " ");
  };

  // Syntax highlight error lines and keywords
  const renderLogLines = (text: string, startLine: number) => {
    const lines = text.split("\n");

    return (
      <div className="font-mono text-xs leading-relaxed">
        {lines.map((line, idx) => {
          const currentLineNum = startLine + idx;
          const isErrorLine =
            /error|critical|fatal|exception|fail|timeout|killed|oom/i.test(line);

          return (
            <div
              key={idx}
              className={`flex items-start gap-3 px-2 py-0.5 rounded transition-colors ${
                isErrorLine
                  ? "bg-rose-500/10 text-rose-300 font-medium"
                  : "text-slate-300 hover:bg-slate-800/40"
              }`}
            >
              <span className="select-none text-[11px] text-slate-600 font-mono shrink-0">
                {formatLineNumber(currentLineNum)}
              </span>
              <span className="break-all whitespace-pre-wrap flex-1">{line}</span>
            </div>
          );
        })}
      </div>
    );
  };

  if (!chunks || chunks.length === 0) {
    return (
      <div className="w-full rounded-2xl border border-slate-800 bg-[#111827]/70 p-6 text-center text-slate-400">
        <FileText className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        <p className="text-sm">No log evidence retrieved yet. Submit a diagnostic query above.</p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-[#111827]/90 p-5 shadow-xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-emerald-400">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              Retrieved Log Evidence
              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-300">
                Top-{chunks.length} Reranked
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Ranked candidates scored by <code className="text-cyan-300 font-mono text-[11px]">ms-marco-MiniLM-L-6-v2</code> Cross-Encoder
            </p>
          </div>
        </div>

        {/* Expand / Collapse buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={expandAll}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 transition-colors"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Chunk List */}
      <div className="mt-4 space-y-3">
        {chunks.map((chunk, idx) => {
          const isExpanded = !!expandedIndices[idx];
          // Cross-encoder score normalized percentage for visual bar (score typically ranges from -10 to +10 or 0-1)
          const normalizedScore = Math.max(0, Math.min(1, chunk.score > 1 ? chunk.score / 10 : (chunk.score + 5) / 10));
          const scorePercent = Math.round(normalizedScore * 100);

          return (
            <div
              key={idx}
              className={`rounded-xl border transition-all ${
                isExpanded
                  ? "border-slate-700 bg-slate-900/90 shadow-md"
                  : "border-slate-800/80 bg-slate-900/40 hover:border-slate-700"
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleExpand(idx)}
                className="w-full flex items-center justify-between p-3.5 text-left cursor-pointer transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/10 font-mono text-xs font-bold text-indigo-400 border border-indigo-500/20">
                    #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-200">
                    <FileCode className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{chunk.file_path || "raw_logs.log"}</span>
                  </div>
                  <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    Lines {chunk.start_line}–{chunk.end_line}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Relevancy Score Meter */}
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">Rerank Score:</span>
                    <span className="font-mono text-xs font-bold text-emerald-400">
                      {chunk.score.toFixed(4)}
                    </span>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Accordion Body */}
              {isExpanded && (
                <div className="border-t border-slate-800 px-3.5 py-3 bg-[#0B0F19]/90 rounded-b-xl">
                  <div className="overflow-x-auto rounded-lg bg-slate-950 p-3 border border-slate-850">
                    {renderLogLines(chunk.text, chunk.start_line)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
