"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Copy,
  Check,
  BrainCircuit,
  Terminal,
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
            <BrainCircuit className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
              ◆ ROOT.CAUSE.ANALYSIS // SYNTHESIS REPORT
            </h2>
            <p className="text-[11px] text-neutral-400 tracking-wide mt-0.5">
              Grounded multi-source incident synthesis & operational remediation guide
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 border border-white/20 bg-black px-2.5 py-1 text-xs text-neutral-300">
            <Terminal className="h-3 w-3 text-white/60" />
            <span>{provider}</span>
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 border border-white px-3 py-1 text-xs text-white hover:bg-white hover:text-black transition-colors cursor-pointer tracking-wider"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-400">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>[ COPY REPORT ]</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Markdown Content Area */}
      <div className="mt-4 border border-white/10 bg-black/90 p-5 text-neutral-200 leading-relaxed font-sans">
        <div className="prose prose-invert max-w-none prose-headings:font-mono prose-headings:font-bold prose-headings:text-white prose-h1:text-base prose-h2:text-sm prose-h3:text-xs prose-p:text-xs sm:prose-p:text-sm prose-p:text-neutral-300 prose-code:text-emerald-300 prose-code:bg-white/5 prose-code:border prose-code:border-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-xs prose-pre:bg-black prose-pre:border prose-pre:border-white/20 prose-ul:text-xs sm:prose-ul:text-sm prose-li:text-neutral-300 prose-strong:text-white">
          <ReactMarkdown>{diagnosticOutput}</ReactMarkdown>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-500 font-mono tracking-wider">
        <span className="flex items-center gap-1.5">
          <span className="text-white/60">◆</span>
          <span>CROSS-ENCODER GROUNDED CONTEXT</span>
        </span>
        <span>LATENCY: {latencyMs}ms</span>
      </div>
    </div>
  );
};
