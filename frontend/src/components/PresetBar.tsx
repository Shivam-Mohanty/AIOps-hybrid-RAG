"use client";

import React from "react";
import { AlertCircle, KeyRound, Cpu, ServerCrash, Sparkles } from "lucide-react";

export interface PresetItem {
  id: string;
  label: string;
  type: "IDENTIFIER_HEAVY" | "CONCEPTUAL";
  icon: React.ComponentType<{ className?: string }>;
  query: string;
  tag: string;
}

export const PRESET_QUERIES: PresetItem[] = [
  {
    id: "k8s_oom",
    label: "K8s OOM Crash",
    tag: "ERR_K8S_503",
    type: "IDENTIFIER_HEAVY",
    icon: AlertCircle,
    query: "ERR_K8S_503 pod OOMKilled crash in namespace prod with exit code 137",
  },
  {
    id: "hex_timeout",
    label: "Auth Timeout Hex",
    tag: "0x80004005",
    type: "IDENTIFIER_HEAVY",
    icon: KeyRound,
    query: "Database connection timeout 0x80004005 in auth service connection pool",
  },
  {
    id: "mem_spike",
    label: "Memory & CPU Throttle",
    tag: "Conceptual",
    type: "CONCEPTUAL",
    icon: Cpu,
    query: "High memory usage and CPU throttling causing severe latency spikes",
  },
  {
    id: "http_failure",
    label: "HTTP Thread Exhaustion",
    tag: "Conceptual",
    type: "CONCEPTUAL",
    icon: ServerCrash,
    query: "Microservice unable to process incoming HTTP requests due to worker thread pool exhaustion",
  },
];

interface PresetBarProps {
  onSelectPreset: (preset: PresetItem) => void;
  selectedId?: string | null;
  disabled?: boolean;
}

export const PresetBar: React.FC<PresetBarProps> = ({
  onSelectPreset,
  selectedId,
  disabled,
}) => {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span>SRE Incident Investigation Presets:</span>
        </span>
        <span className="text-[11px] text-slate-500">
          Click any incident to test adaptive routing
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {PRESET_QUERIES.map((preset) => {
          const Icon = preset.icon;
          const isIdentifier = preset.type === "IDENTIFIER_HEAVY";
          const isSelected = selectedId === preset.id;

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              disabled={disabled}
              className={`group flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? isIdentifier
                    ? "border-emerald-500 bg-emerald-950/40 shadow-lg shadow-emerald-500/10"
                    : "border-indigo-500 bg-indigo-950/40 shadow-lg shadow-indigo-500/10"
                  : "border-slate-800 bg-[#111827]/70 hover:border-slate-700 hover:bg-[#111827]"
              } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
            >
              <div
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isIdentifier
                    ? "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20"
                    : "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-white truncate">
                    {preset.label}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-medium ${
                      isIdentifier
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                        : "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                    }`}
                  >
                    {preset.tag}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                  {preset.query}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
