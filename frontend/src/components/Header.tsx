"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  RefreshCw,
  Zap,
  BarChart3,
  ChevronLeft,
} from "lucide-react";
import { HealthResponse } from "@/lib/api";

interface HeaderProps {
  activeTab: "live" | "benchmark";
  onTabChange: (tab: "live" | "benchmark") => void;
  health: HealthResponse | null;
  isCheckingHealth: boolean;
  onRefreshHealth: () => void;
  topKFusion: number;
  setTopKFusion: (val: number) => void;
  topKRerank: number;
  setTopKRerank: (val: number) => void;
  apiUrl: string;
  setApiUrl: (val: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  health,
  isCheckingHealth,
  onRefreshHealth,
  topKFusion,
  setTopKFusion,
  topKRerank,
  setTopKRerank,
  apiUrl,
  setApiUrl,
}) => {
  const [showSettings, setShowSettings] = useState(false);

  const isOnline = health?.status === "ok" && health?.pipeline_ready;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Home link */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-[11px] font-mono text-white/50 hover:text-white transition-colors border border-white/20 px-2 py-1 hover:border-white/50"
            title="Return to Landing Page"
          >
            <ChevronLeft className="h-3 w-3" />
            <span className="hidden sm:inline">ROOT</span>
          </Link>

          <div className="flex items-center gap-2 lg:gap-3">
            <Link
              href="/"
              className="font-mono text-white text-lg lg:text-xl font-bold tracking-widest italic transform -skew-x-12 hover:opacity-80 transition-opacity"
            >
              AIOps
            </Link>
            <div className="h-3.5 w-px bg-white/40"></div>
            <span className="text-white/60 text-[9px] lg:text-[10px] font-mono tracking-wider">
              DIAGNOSTIC CONSOLE
            </span>
          </div>
        </div>

        {/* Tab Navigation - ASCII Terminal Style */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onTabChange("live")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider transition-all cursor-pointer ${
              activeTab === "live"
                ? "bg-white text-black font-bold shadow-sm"
                : "border border-white/20 text-white/60 hover:text-white hover:border-white/40 bg-black/40"
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>01 // LIVE.DIAGNOSIS</span>
          </button>
          <button
            onClick={() => onTabChange("benchmark")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider transition-all cursor-pointer ${
              activeTab === "benchmark"
                ? "bg-white text-black font-bold shadow-sm"
                : "border border-white/20 text-white/60 hover:text-white hover:border-white/40 bg-black/40"
            }`}
          >
            <BarChart3 className="h-3 w-3" />
            <span>02 // BENCHMARKS</span>
          </button>
        </div>

        {/* Status & Controls */}
        <div className="flex items-center gap-2">
          {/* Health status telemetry pill */}
          <div
            className={`flex items-center gap-2 border px-2.5 py-1 text-[11px] font-mono tracking-wider ${
              isOnline
                ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-400"
                : "border-rose-500/40 bg-rose-950/20 text-rose-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isOnline ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
              }`}
            />
            <span className="hidden sm:inline">
              {isOnline ? "SYS.ONLINE" : "SYS.OFFLINE"}
            </span>
            <button
              onClick={onRefreshHealth}
              disabled={isCheckingHealth}
              title="Refresh connection status"
              className="ml-0.5 hover:text-white cursor-pointer"
            >
              <RefreshCw
                className={`h-2.5 w-2.5 ${
                  isCheckingHealth ? "animate-spin text-white" : "text-white/50"
                }`}
              />
            </button>
          </div>

          {/* Settings button */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-1.5 border border-white/20 bg-black/60 px-2.5 py-1 text-[11px] font-mono text-white/80 hover:border-white hover:text-white transition-colors cursor-pointer"
            title="Retrieval Configuration"
          >
            <SlidersHorizontal className="h-3 w-3 text-white/60" />
            <span className="hidden md:inline">CONFIG</span>
          </button>
        </div>
      </div>

      {/* Settings Dropdown Drawer */}
      {showSettings && (
        <div className="border-t border-white/20 bg-black/95 px-4 py-4 sm:px-6">
          <div className="mx-auto max-w-7xl grid gap-4 sm:grid-cols-3 font-mono">
            <div>
              <label className="block text-[11px] font-mono text-white/70 mb-1 tracking-wider">
                ◆ FASTAPI BASE URL
              </label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="w-full border border-white/20 bg-black px-3 py-1.5 text-xs text-white placeholder-white/40 focus:border-white focus:outline-none"
                placeholder="http://localhost:8000"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/70 mb-1 tracking-wider">
                <span>◆ TOP-K FUSION CANDIDATES</span>
                <span className="text-white font-bold">{topKFusion}</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={topKFusion}
                onChange={(e) => setTopKFusion(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
              <span className="text-[9px] text-white/40">
                FAISS Dense + BM25 Lexical pool
              </span>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/70 mb-1 tracking-wider">
                <span>◆ TOP-K RERANK CHUNKS</span>
                <span className="text-white font-bold">{topKRerank}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={topKRerank}
                onChange={(e) => setTopKRerank(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
              <span className="text-[9px] text-white/40">
                Neural Cross-Encoder top passages
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
