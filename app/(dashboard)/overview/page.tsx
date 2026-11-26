import KPIGrid from "@/components/kpi/KPIGrid";
import LeadTrendChart from "@/components/charts/LeadTrendChart";
import SourceDonutChart from "@/components/charts/SourceDonutChart";
import CohortFunnelChart from "@/components/charts/CohortFunnelChart";
import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import StatusPill from "@/components/shared/StatusPill";
import { MOCK_KPI_VALUES, MOCK_FUNNEL, MOCK_SPEND_BY_PLATFORM } from "@/mocks/data";
import { subDays } from "date-fns";

function buildLeadTrend() {
  return Array.from({ length: 30 }, (_, i) => {
    const leads = Math.round(28 * (1 + (Math.random() - 0.5) * 0.2));
    return { date: subDays(new Date(), 29 - i).toISOString(), leads, qualifiedLeads: Math.round(leads * 0.25) };
  });
}
const TREND_DATA = buildLeadTrend();

const SOURCES = [
  { name: "Zoho CRM",          status: "mock"    as const, note: "A1 · Wave 1 · Build connector"       },
  { name: "Meta Ads",           status: "pending" as const, note: "A2 · Wave 2 · Access pending"        },
  { name: "Google Ads",         status: "pending" as const, note: "A2 · Wave 2 · Access pending"        },
  { name: "Google Analytics 4", status: "pending" as const, note: "A2 · Wave 2 · Service account needed"},
  { name: "WhatsApp Business",  status: "pending" as const, note: "A2 · Wave 2 · Cloud API pending"     },
  { name: "Zoho Books",         status: "pending" as const, note: "A2 · Wave 2 · Finance owner approval"},
];

export default function OverviewPage() {
  const kv = MOCK_KPI_VALUES;
  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader
        title="Overview"
        subtitle="Sales & Marketing · Last 30 days"
      />

      {/* Tier-1 KPIs */}
      <section>
        <SectionLabel description="Click any metric for formula, source and definition">
          Tier-1 KPIs
        </SectionLabel>
        <KPIGrid ids={["S-01","S-04","S-07","S-08","M-01","M-05"]} values={kv} cols={6} size="md" />
      </section>

      {/* Secondary KPIs */}
      <section>
        <SectionLabel>Process & diagnostic metrics</SectionLabel>
        <KPIGrid ids={["S-02","S-03","S-05","S-12","S-15","M-02","M-07","M-15"]} values={kv} cols={4} size="sm" />
      </section>

      {/* Charts */}
      <section>
        <SectionLabel>Trends</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel className="lg:col-span-2" title="Lead intake" subtitle="New leads and qualified leads — daily, last 30 days">
            <LeadTrendChart data={TREND_DATA} />
          </Panel>
          <Panel title="Leads by source" subtitle="Attribution split · paid vs organic">
            <SourceDonutChart data={MOCK_SPEND_BY_PLATFORM} />
          </Panel>
        </div>
      </section>

      {/* Funnel snapshot */}
      <section>
        <Panel
          title="Funnel snapshot"
          subtitle="Cohort-based lead journey · last 30 days"
          action={<span className="text-2xs text-text-tertiary">Hover stages for drop-off</span>}
        >
          <CohortFunnelChart cohort={MOCK_FUNNEL[0]} showDropOff />
        </Panel>
      </section>

      {/* Source status */}
      <section>
        <SectionLabel description="Only confirmed sources show as active. Pending sources must pass Appendix A discovery before data flows.">
          Data source status
        </SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {SOURCES.map((s) => (
            <div key={s.name} className="panel flex items-center gap-3 px-4 py-3">
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                s.status === "mock"      ? "bg-amber-400" :
                s.status === "pending"   ? "bg-text-disabled" : "bg-rag-green"
              }`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-text-primary truncate">{s.name}</p>
                <p className="text-2xs text-text-tertiary truncate">{s.note}</p>
              </div>
              <StatusPill variant={s.status === "mock" ? "amber" : "pending"} dot={false}>
                {s.status}
              </StatusPill>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
