"use client";
import { X } from "lucide-react";
import type { KPIDefinition, RAGStatus } from "@/types";
import RAGBadge from "./RAGBadge";
import { FEED_CLASS_LABELS } from "@/lib/kpi/labels";

interface Props {
  definition: KPIDefinition;
  ragStatus: RAGStatus;
  onClose: () => void;
}

export default function KPIDefinitionModal({ definition: d, ragStatus, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/30"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface w-full sm:max-w-lg rounded-t-xl sm:rounded-xl shadow-float border border-surface-border animate-fade-in overflow-hidden">

        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-surface-border">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-text-tertiary">{d.id}</span>
            <RAGBadge status={ragStatus} />
            {d.isDiagnostic && (
              <span className="text-2xs font-medium text-text-tertiary bg-surface-muted border border-surface-border px-1.5 py-px rounded">
                diagnostic
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded flex items-center justify-center text-text-tertiary hover:text-text-primary hover:bg-surface-muted transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Title */}
          <div>
            <h2 className="text-base font-semibold text-text-primary">{d.label}</h2>
          </div>

          {/* Formula */}
          <div>
            <p className="section-label mb-1.5">Formula</p>
            <code className="block bg-surface-subtle border border-surface-border rounded px-3 py-2.5 text-xs font-mono text-text-secondary leading-relaxed">
              {d.formula}
            </code>
          </div>

          {/* RAG thresholds */}
          {d.ragThresholds && (
            <div>
              <p className="section-label mb-1.5">Thresholds</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: "green", label: "Green", variant: "green" as const },
                  { key: "amber", label: "Amber", variant: "amber" as const },
                  { key: "red",   label: "Red",   variant: "red"   as const },
                ].map(({ key, label, variant }) => (
                  <div key={key} className={cn_local(
                    "rounded border px-3 py-2",
                    variant === "green" ? "bg-rag-greenBg border-rag-greenBdr" :
                    variant === "amber" ? "bg-rag-amberBg border-rag-amberBdr" :
                    "bg-rag-redBg border-rag-redBdr",
                  )}>
                    <p className={cn_local(
                      "text-2xs font-semibold mb-0.5",
                      variant === "green" ? "text-rag-green" :
                      variant === "amber" ? "text-rag-amber" : "text-rag-red",
                    )}>{label}</p>
                    <p className="text-2xs text-text-secondary">
                      {d.ragThresholds![key as keyof typeof d.ragThresholds]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Source system",  value: d.sourceSystem    },
              { label: "Data owner",     value: d.owner           },
              { label: "Refresh",        value: d.refreshCadence  },
              { label: "Feed class",     value: `${d.feedClass} — ${FEED_CLASS_LABELS[d.feedClass]}` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-subtle rounded border border-surface-border px-3 py-2.5">
                <p className="text-2xs text-text-tertiary mb-0.5">{label}</p>
                <p className="text-xs text-text-secondary font-medium leading-snug">{value}</p>
              </div>
            ))}
          </div>

          {/* Source field */}
          <div>
            <p className="section-label mb-1.5">Source field path</p>
            <code className="block bg-surface-subtle border border-surface-border rounded px-3 py-2.5 text-2xs font-mono text-text-secondary leading-relaxed break-all">
              {d.sourceField}
            </code>
          </div>

          {d.isDiagnostic && (
            <div className="bg-surface-muted border border-surface-border rounded px-3 py-2.5 text-xs text-text-secondary">
              Diagnostic metric — for analysis only. Not a primary target per BRD Appendix E.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function cn_local(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
