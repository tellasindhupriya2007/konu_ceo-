"use client";
import { cn } from "@/lib/utils";
import type { FunnelCohort } from "@/types";

interface Props { cohort: FunnelCohort; showDropOff?: boolean }

const STAGE_COLORS = ["#0369A1","#0F1C3F","#6366F1","#7C3AED","#B45309","#15803D"];

export default function CohortFunnelChart({ cohort, showDropOff = true }: Props) {
  const max = cohort.stages[0]?.count ?? 1;

  return (
    <div className="space-y-1.5">
      {/* Column headers */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-44 flex-shrink-0" />
        <div className="flex-1 text-2xs text-text-tertiary">Volume</div>
        <div className="w-16 text-right flex-shrink-0 text-2xs text-text-tertiary">Conv.</div>
      </div>

      {cohort.stages.map((stage, i) => {
        const pct = (stage.count / max) * 100;
        const hasDropOff = showDropOff && stage.dropOffReasons && Object.keys(stage.dropOffReasons).length > 0;
        return (
          <div key={stage.stage} className="group">
            <div className="flex items-center gap-3">
              {/* Stage label */}
              <div className="w-44 flex-shrink-0">
                <p className="text-xs text-text-secondary truncate">{stage.stage}</p>
              </div>

              {/* Bar track */}
              <div className="flex-1 relative h-6 bg-surface-muted rounded overflow-hidden">
                <div
                  className="h-full rounded transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: STAGE_COLORS[i % STAGE_COLORS.length] }}
                />
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-white leading-none">
                  {stage.count.toLocaleString()}
                </span>
              </div>

              {/* Conversion */}
              <div className="w-16 text-right flex-shrink-0">
                {stage.conversionFromPrev != null ? (
                  <span className={cn(
                    "text-xs font-medium",
                    stage.conversionFromPrev >= 70 ? "text-rag-green" :
                    stage.conversionFromPrev >= 50 ? "text-rag-amber" : "text-rag-red",
                  )}>
                    {stage.conversionFromPrev.toFixed(1)}%
                  </span>
                ) : (
                  <span className="text-xs text-text-tertiary">—</span>
                )}
              </div>
            </div>

            {/* Drop-off reasons — reveal on hover */}
            {hasDropOff && (
              <div className="ml-[188px] mt-1 pb-1 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {Object.entries(stage.dropOffReasons!).map(([reason, count]) => (
                  <span key={reason}
                    className="text-2xs bg-rag-redBg text-rag-red border border-rag-redBdr px-1.5 py-px rounded">
                    {reason} · {count}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <p className="text-2xs text-text-tertiary mt-2 ml-[188px]">
        Hover a stage to see drop-off reasons · Cohort-based, not stock ratios
      </p>
    </div>
  );
}
