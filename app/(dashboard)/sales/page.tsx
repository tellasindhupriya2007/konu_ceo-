import KPIGrid from "@/components/kpi/KPIGrid";
import PipelineAgeingChart from "@/components/charts/PipelineAgeingChart";
import LossReasonsChart from "@/components/charts/LossReasonsChart";
import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import StatusPill from "@/components/shared/StatusPill";
import {
  MOCK_KPI_VALUES, MOCK_PIPELINE_AGEING,
  MOCK_LOSS_REASONS, MOCK_OWNER_SUMMARY, MOCK_DEALS,
} from "@/mocks/data";
import { formatINR } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

export default function SalesPage() {
  const kv = MOCK_KPI_VALUES;

  // Pipeline by stage
  const stageMap: Record<string, { count: number; total: number }> = {};
  MOCK_DEALS.forEach((d) => {
    if (!["Closed Won", "Closed Lost"].includes(d.stage)) {
      if (!stageMap[d.stage]) stageMap[d.stage] = { count: 0, total: 0 };
      stageMap[d.stage].count++;
      stageMap[d.stage].total += d.amount;
    }
  });

  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader title="Sales" subtitle="Pipeline, funnel and team performance" />

      <section>
        <SectionLabel>Key metrics</SectionLabel>
        <KPIGrid ids={["S-01","S-04","S-07","S-08"]} values={kv} cols={4} size="md" />
      </section>

      <section>
        <SectionLabel>Process metrics</SectionLabel>
        <KPIGrid ids={["S-02","S-03","S-05","S-12"]} values={kv} cols={4} size="sm" />
      </section>

      <section>
        <SectionLabel>Pipeline</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Pipeline by stage */}
          <Panel title="Open pipeline by stage"
            subtitle="Stale deals (60d+ no activity) excluded">
            <div className="space-y-1">
              {Object.entries(stageMap).map(([stage, { count, total }]) => (
                <div key={stage} className="flex items-center justify-between py-2.5 border-b border-surface-divider last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{stage}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-text-tertiary">{count} deals</span>
                    <span className="text-sm font-semibold text-text-primary">{formatINR(total, true)}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-2xs text-text-tertiary mt-3">Source: ZCRM (mock)</p>
          </Panel>

          {/* Ageing */}
          <Panel title="Pipeline ageing" subtitle="Open deals by days in current stage — S-14">
            <PipelineAgeingChart data={MOCK_PIPELINE_AGEING} />
          </Panel>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Loss reasons */}
          <Panel title="Closed lost — reasons" subtitle="Mandatory picklist · missing reasons flagged — S-16">
            <LossReasonsChart data={MOCK_LOSS_REASONS} />
            <p className="text-2xs text-text-tertiary mt-2">Red bar = missing reason. Mandatory picklist enforced on Closed Lost.</p>
          </Panel>

          {/* Owner summary */}
          <Panel title="Owner summary" subtitle="Team-level view · S-17 · not individual performance monitoring">
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    {["Owner","Leads","Contacted","QL","Visits","Bookings","Overdue"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MOCK_OWNER_SUMMARY.map((row) => (
                    <tr key={row.owner}>
                      <td className="font-medium text-text-primary">{row.owner}</td>
                      <td>{row.leads}</td>
                      <td>{row.contacted}</td>
                      <td>{row.qualified}</td>
                      <td>{row.siteVisits}</td>
                      <td className="font-semibold text-text-primary">{row.bookings}</td>
                      <td>
                        <span className={`flex items-center gap-1 text-xs font-medium ${
                          row.overdue > 8 ? "text-rag-red" : row.overdue > 4 ? "text-rag-amber" : "text-text-tertiary"
                        }`}>
                          {row.overdue > 5 && <AlertTriangle className="w-3 h-3" />}
                          {row.overdue}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </section>

      <section>
        <SectionLabel>Pipeline value KPIs</SectionLabel>
        <KPIGrid ids={["S-09","S-10","S-06","S-15"]} values={kv} cols={4} size="sm" />
      </section>
    </div>
  );
}
