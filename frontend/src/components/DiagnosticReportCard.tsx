"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FileText,
  Copy,
  Check,
  BrainCircuit,
  TerminalSquare,
  Sparkles,
} from "lucide-react";

interface DiagnosticReportCardProps {
  diagnosticOutput: string;
  provider: string;
  latencyMs: number;
}

export const DiagnosticReportCard: React.FC<DiagnosticReportCardProps> = ({
  diagnosticOutput,
  provider,
  latencyMs,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(diagnosticOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-[#111827]/90 p-5 shadow-xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-400">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              Diagnostic Synthesis & Root Cause Analysis
            </h2>
            <p className="text-xs text-slate-400">
              Grounded multi-source root cause determination & remediation instructions
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-mono text-slate-300">
            <TerminalSquare className="h-3.5 w-3.5 text-cyan-400" />
            <span>{provider}</span>
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-700 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Markdown Content Area */}
      <div className="mt-4 rounded-xl border border-slate-800/60 bg-slate-900/40 p-5 font-sans leading-relaxed text-slate-200">
        <div className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:text-white prose-h1:text-lg prose-h2:text-base prose-h3:text-sm prose-p:text-xs sm:prose-p:text-sm prose-p:text-slate-300 prose-code:text-emerald-300 prose-code:bg-slate-800/80 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-xs prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 prose-ul:text-xs sm:prose-ul:text-sm prose-li:text-slate-300 prose-strong:text-cyan-300">
          <ReactMarkdown>{diagnosticOutput}</ReactMarkdown>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-cyan-400" />
          Cross-Encoder Re-ranked context verified
        </span>
        <span className="font-mono">Synthesis Latency: {latencyMs}ms</span>
      </div>
    </div>
  );
};
