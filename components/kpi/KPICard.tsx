"use client";
import { useState } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, formatNumber, calcChangePercent, formatRelativeTime } from "@/lib/utils";
import { getDefinition } from "@/lib/kpi/definitions";
import RAGBadge from "./RAGBadge";
import DiagnosticLabel from "@/components/shared/DiagnosticLabel";
import NoDataState from "@/components/shared/NoDataState";
import KPIDefinitionModal from "./KPIDefinitionModal";
import type { RAGStatus } from "@/types";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Props {
  parameterId: string;
  value: number | null;
  previousValue?: number | null;
  trend?: Array<{ date: string; value: number }>;
  ragStatus: RAGStatus;
  asOf: string | null;
  isMockData?: boolean;
  className?: string;
  size?: "sm" | "md";   // sm = secondary, md = primary
}

export default function KPICard({
  parameterId, value, previousValue, trend,
  ragStatus, asOf, className, size = "md",
}: Props) {
  const [showDef, setShowDef] = useState(false);
  const def = getDefinition(parameterId);
  if (!def) return null;

  const change = value != null && previousValue != null
    ? calcChangePercent(value, previousValue) : null;

  const isGoodChange =
    change == null ? null :
    def.direction === "higher-better" ? change >= 0 :
    def.direction === "lower-better"  ? change <= 0 : null;

  const sparkColor =
    ragStatus === "green" ? "#15803D" :
    ragStatus === "red"   ? "#B91C1C" : "#B45309";

  return (
    <>
      <button
        className={cn(
          "panel text-left w-full group transition-shadow hover:shadow-panel focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          size === "md" ? "p-4" : "p-3.5",
          className,
        )}
        onClick={() => setShowDef(true)}
        title="Click for definition and source"
      >
        {/* Top row: label + RAG */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span className="text-xs font-medium text-text-secondary leading-tight">
              {def.label}
            </span>
            {def.isDiagnostic && <DiagnosticLabel />}
          </div>
          <RAGBadge status={ragStatus} className="flex-shrink-0 mt-px" />
        </div>

        {/* Value */}
        {value == null ? (
          <NoDataState size="sm" />
        ) : (
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className={cn(
                "font-semibold text-text-primary leading-none tracking-tight",
                size === "md" ? "text-2xl" : "text-xl",
              )}>
                {formatNumber(value, def.unit)}
              </div>

              {change != null && (
                <div className={cn(
                  "flex items-center gap-0.5 mt-1.5 text-xs",
                  isGoodChange === true  ? "text-rag-green" :
                  isGoodChange === false ? "text-rag-red"   : "text-text-tertiary",
                )}>
                  {change > 0.5  ? <TrendingUp   className="w-3 h-3" /> :
                   change < -0.5 ? <TrendingDown  className="w-3 h-3" /> :
                                   <Minus         className="w-3 h-3" />}
                  <span>
                    {change >= 0 ? "+" : ""}{change.toFixed(1)}%
                    <span className="text-text-tertiary font-normal ml-1">vs prev</span>
                  </span>
                </div>
              )}
            </div>

            {trend && trend.length > 0 && (
              <div className="w-16 h-9 flex-shrink-0 opacity-70">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trend}>
                    <Line type="monotone" dataKey="value" stroke={sparkColor}
                      strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-surface-divider">
          <span className="text-2xs text-text-tertiary font-mono">{def.id}</span>
          <span className="text-2xs text-text-tertiary">
            {asOf ? formatRelativeTime(asOf) : "unknown"}
          </span>
        </div>
      </button>

      {showDef && (
        <KPIDefinitionModal definition={def} ragStatus={ragStatus} onClose={() => setShowDef(false)} />
      )}
    </>
  );
}
