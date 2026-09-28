"use client";

import React, { useState } from "react";
import {
  FileText,
  ChevronDown,
  ChevronUp,
  FileCode,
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
              className={`flex items-start gap-3 px-2 py-0.5 transition-colors ${
                isErrorLine
                  ? "bg-rose-500/10 text-rose-300 font-medium"
                  : "text-neutral-300 hover:bg-white/5"
              }`}
            >
              <span className="select-none text-[11px] text-neutral-600 font-mono shrink-0">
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
      <div className="w-full border border-white/20 bg-black/80 p-6 text-center text-neutral-400 font-mono">
        <FileText className="mx-auto h-8 w-8 text-neutral-600 mb-2" />
        <p className="text-xs tracking-wider">
          NO LOG EVIDENCE RETRIEVED // SUBMIT A DIAGNOSTIC QUERY ABOVE
        </p>
      </div>
    );
  }

  return (
    <div className="w-full border border-white/20 bg-black/80 p-5 backdrop-blur-md font-mono relative">
      {/* Corner bracket accents */}
      <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white/40" />
      <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white/40" />
      <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white/40" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white/40" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center border border-white/30 bg-white/5 text-white">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
              ◆ RETRIEVED.LOG.EVIDENCE // TOP-{chunks.length} PASSAGES
            </h2>
            <p className="text-[11px] text-neutral-400 tracking-wide mt-0.5">
              Ranked candidates scored by <code className="text-white border border-white/20 px-1 py-0.2 bg-white/5 text-[10px]">ms-marco-MiniLM-L-6-v2</code> Cross-Encoder
            </p>
          </div>
        </div>

        {/* Expand / Collapse buttons */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={expandAll}
            className="border border-white/20 bg-black px-2.5 py-1 text-neutral-300 hover:text-white hover:border-white transition-colors cursor-pointer"
          >
            [ EXPAND ALL ]
          </button>
          <button
            onClick={collapseAll}
            className="border border-white/20 bg-black px-2.5 py-1 text-neutral-300 hover:text-white hover:border-white transition-colors cursor-pointer"
          >
            [ COLLAPSE ALL ]
          </button>
        </div>
      </div>

      {/* Chunk List */}
      <div className="mt-4 space-y-2.5">
        {chunks.map((chunk, idx) => {
          const isExpanded = !!expandedIndices[idx];

          return (
            <div
              key={idx}
              className={`border transition-all ${
                isExpanded
                  ? "border-white/20 bg-black/90 shadow-md"
                  : "border-white/10 bg-black/60 hover:border-white/20"
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleExpand(idx)}
                className="w-full flex items-center justify-between p-3 text-left cursor-pointer transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center border border-white/30 text-[10px] font-bold text-white bg-white/5">
                    #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <FileCode className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{chunk.file_path || "raw_logs.log"}</span>
                  </div>
                  <span className="border border-white/10 bg-white/5 px-1.5 py-0.2 text-[10px] text-neutral-400">
                    L{chunk.start_line}–L{chunk.end_line}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Relevancy Score */}
                  <div className="hidden sm:flex items-center gap-2 text-xs">
                    <span className="text-[11px] text-neutral-400 tracking-wider">RERANK SCORE:</span>
                    <span className="font-bold text-emerald-400">
                      {chunk.score.toFixed(4)}
                    </span>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-neutral-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-neutral-400" />
                  )}
                </div>
              </button>

              {/* Accordion Body */}
              {isExpanded && (
                <div className="border-t border-white/10 p-3 bg-black/95">
                  <div className="overflow-x-auto border border-white/10 bg-black p-3">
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
