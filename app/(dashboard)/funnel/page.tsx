"use client";
import { useState } from "react";
import CohortFunnelChart from "@/components/charts/CohortFunnelChart";
import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import { MOCK_FUNNEL } from "@/mocks/data";
import { cn } from "@/lib/utils";

export default function FunnelPage() {
  const [selected, setSelected] = useState(0);
  const cohort  = MOCK_FUNNEL[selected];
  const prev    = MOCK_FUNNEL[1];
  const overall = ((cohort.stages.at(-1)!.count / cohort.stages[0].count) * 100).toFixed(1);

  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader
        title="Funnel analysis"
        subtitle="Cohort-based lead journey · stage history, not stock ratios"
      />

      {/* Cohort tabs */}
      <div className="flex gap-1.5">
        {MOCK_FUNNEL.map((c, i) => (
          <button key={i} onClick={() => setSelected(i)}
            className={cn(
              "px-4 py-1.5 rounded border text-sm transition-colors",
              selected === i
                ? "bg-brand border-brand text-white font-medium"
                : "bg-surface border-surface-border text-text-secondary hover:border-text-disabled",
            )}>
            {c.cohortLabel}
          </button>
        ))}
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Leads created",      value: cohort.stages[0].count.toLocaleString(), sub: "Entry stage" },
          { label: "Qualified",          value: cohort.stages[2].count.toLocaleString(), sub: `${((cohort.stages[2].count / cohort.stages[0].count) * 100).toFixed(0)}% of leads` },
          { label: "Bookings",           value: cohort.stages[5].count.toLocaleString(), sub: `${((cohort.stages[5].count / cohort.stages[0].count) * 100).toFixed(1)}% of leads` },
          { label: "Overall conversion", value: `${overall}%`,                           sub: "Lead → Booking" },
        ].map(({ label, value, sub }) => (
          <div key={label} className="panel px-4 py-3.5">
            <p className="text-xs text-text-tertiary mb-1">{label}</p>
            <p className="text-xl font-semibold text-text-primary leading-none">{value}</p>
            <p className="text-2xs text-text-tertiary mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Funnel */}
      <Panel
        title={`${cohort.cohortLabel} · stage funnel`}
        subtitle="Hover a stage to reveal drop-off reasons"
      >
        <CohortFunnelChart cohort={cohort} showDropOff />
      </Panel>

      {/* Period comparison */}
      <Panel title="Period comparison" subtitle="Current vs previous cohort by stage">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th className="text-right">{MOCK_FUNNEL[0].cohortLabel}</th>
                <th className="text-right">{MOCK_FUNNEL[1].cohortLabel}</th>
                <th className="text-right">Change</th>
                <th className="text-right">Conv. % (current)</th>
                <th className="text-right">Avg days in stage</th>
              </tr>
            </thead>
            <tbody>
              {cohort.stages.map((stage, i) => {
                const prevStage = prev.stages[i];
                const diff      = stage.count - prevStage.count;
                const diffPct   = prevStage.count > 0 ? ((diff / prevStage.count) * 100).toFixed(1) : "—";
                return (
                  <tr key={stage.stage}>
                    <td className="font-medium text-text-primary">{stage.stage}</td>
                    <td className="text-right font-semibold text-text-primary">{stage.count.toLocaleString()}</td>
                    <td className="text-right text-text-tertiary">{prevStage.count.toLocaleString()}</td>
                    <td className={cn(
                      "text-right font-medium",
                      diff >= 0 ? "text-rag-green" : "text-rag-red",
                    )}>
                      {diff >= 0 ? "+" : ""}{diff} ({diffPct}%)
                    </td>
                    <td className={cn(
                      "text-right font-medium",
                      stage.conversionFromPrev == null ? "text-text-tertiary" :
                      stage.conversionFromPrev >= 70   ? "text-rag-green" :
                      stage.conversionFromPrev >= 50   ? "text-rag-amber" : "text-rag-red",
                    )}>
                      {stage.conversionFromPrev != null ? `${stage.conversionFromPrev.toFixed(1)}%` : "—"}
                    </td>
                    <td className="text-right text-text-secondary">{stage.avgDaysInStage}d</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
