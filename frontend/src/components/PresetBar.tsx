"use client";

import React from "react";
import { AlertCircle, KeyRound, Cpu, ServerCrash } from "lucide-react";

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
    tag: "CONCEPTUAL",
    type: "CONCEPTUAL",
    icon: Cpu,
    query: "High memory usage and CPU throttling causing severe latency spikes",
  },
  {
    id: "http_failure",
    label: "HTTP Thread Exhaustion",
    tag: "CONCEPTUAL",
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
      <div className="mb-2.5 flex items-center justify-between font-mono text-[11px]">
        <span className="flex items-center gap-2 text-white/70 tracking-wider">
          <span className="text-white">◆</span>
          <span>SRE INCIDENT PRESETS // SELECT TO TEST DYNAMIC ROUTING</span>
        </span>
        <span className="text-white/40 hidden sm:inline">
          [AUTO_CLASSIFY_ON_SELECT]
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 font-mono">
        {PRESET_QUERIES.map((preset) => {
          const Icon = preset.icon;
          const isIdentifier = preset.type === "IDENTIFIER_HEAVY";
          const isSelected = selectedId === preset.id;

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              disabled={disabled}
              className={`group relative flex items-start gap-2.5 border p-3 text-left transition-all ${
                isSelected
                  ? "border-white bg-white/10 shadow-lg text-white"
                  : "border-white/15 bg-black/70 hover:border-white/40 hover:bg-white/5 text-neutral-300"
              } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              {/* Corner reticle on hover */}
              <span className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 border-t border-l border-white opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 border-b border-r border-white opacity-0 group-hover:opacity-100 transition-opacity" />

              <div
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border ${
                  isSelected
                    ? "border-white bg-white text-black"
                    : isIdentifier
                    ? "border-emerald-500/40 text-emerald-400 bg-emerald-950/20"
                    : "border-white/20 text-white/80 bg-white/5"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-semibold text-white tracking-wide truncate">
                    {preset.label}
                  </span>
                  <span
                    className={`px-1.5 py-0.2 text-[9px] border tracking-wider font-mono ${
                      isIdentifier
                        ? "border-emerald-500/40 text-emerald-300 bg-emerald-950/30"
                        : "border-white/20 text-white/70 bg-white/5"
                    }`}
                  >
                    {preset.tag}
                  </span>
                </div>
                <p className="text-[10px] text-neutral-400 line-clamp-2 leading-relaxed">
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
