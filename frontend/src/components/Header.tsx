"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Activity,
  SlidersHorizontal,
  RefreshCw,
  Zap,
  BarChart3,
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
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#0B0F19]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0B0F19]">
              <ShieldAlert className="h-5 w-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                AIOps <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Adaptive RAG</span>
              </h1>
              <span className="hidden rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-xs font-semibold text-indigo-300 sm:inline-block">
                Glass-Box Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Dynamic Query Routing • Min-Max Score Fusion • Cross-Encoder Reranking
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          <button
            onClick={() => onTabChange("live")}
            className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              activeTab === "live"
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="h-3.5 w-3.5 text-cyan-300" />
            <span>Live Investigation</span>
          </button>
          <button
            onClick={() => onTabChange("benchmark")}
            className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              activeTab === "benchmark"
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5 text-emerald-300" />
            <span>Research & Benchmarks</span>
          </button>
        </div>

        {/* Status & Controls */}
        <div className="flex items-center gap-2">
          {/* Health status pill */}
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
              isOnline
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-rose-500/30 bg-rose-500/10 text-rose-400"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isOnline
                  ? "bg-emerald-400 animate-pulse"
                  : "bg-rose-400"
              }`}
            />
            <span className="hidden sm:inline">
              {isOnline ? "FastAPI Connected" : "API Offline"}
            </span>
            <button
              onClick={onRefreshHealth}
              disabled={isCheckingHealth}
              title="Refresh connection status"
              className="ml-1 hover:text-white"
            >
              <RefreshCw
                className={`h-3 w-3 ${
                  isCheckingHealth ? "animate-spin text-slate-300" : "text-slate-400"
                }`}
              />
            </button>
          </div>

          {/* Settings button */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            title="Retrieval Configuration"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-400" />
            <span className="hidden md:inline">Config</span>
          </button>
        </div>
      </div>

      {/* Settings Dropdown Drawer */}
      {showSettings && (
        <div className="border-t border-slate-800 bg-[#0F172A] px-4 py-4 sm:px-6">
          <div className="mx-auto max-w-7xl grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                FastAPI Base URL
              </label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                placeholder="http://localhost:8000"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Top-K Fusion Candidates</span>
                <span className="text-cyan-400 font-mono">{topKFusion}</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={topKFusion}
                onChange={(e) => setTopKFusion(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400">
                Candidates combined from FAISS + BM25
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Top-K Rerank Chunks</span>
                <span className="text-emerald-400 font-mono">{topKRerank}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={topKRerank}
                onChange={(e) => setTopKRerank(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400">
                Log chunks passed to LLM synthesizer
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
