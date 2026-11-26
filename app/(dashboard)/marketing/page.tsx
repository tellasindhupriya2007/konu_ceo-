import KPIGrid from "@/components/kpi/KPIGrid";
import SpendByPlatformChart from "@/components/charts/SpendByPlatformChart";
import SpendTrendChart from "@/components/charts/SpendTrendChart";
import SourceDonutChart from "@/components/charts/SourceDonutChart";
import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import StatusPill from "@/components/shared/StatusPill";
import {
  MOCK_KPI_VALUES, MOCK_CAMPAIGNS, MOCK_SPEND_BY_PLATFORM,
  MOCK_SPEND_TREND, MOCK_WHATSAPP_FUNNEL,
} from "@/mocks/data";
import { formatINR } from "@/lib/utils";

export default function MarketingPage() {
  const kv = MOCK_KPI_VALUES;

  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader
        title="Marketing"
        subtitle="Spend, attribution and lead quality · ad platform connectors pending"
      />

      <section>
        <SectionLabel description="CPQL is the primary marketing KPI per BRD Appendix E">
          Primary metrics
        </SectionLabel>
        <KPIGrid ids={["M-01","M-05","M-07","M-02"]} values={kv} cols={4} size="md" />
      </section>

      <section>
        <SectionLabel description="For analysis only — not targets">
          Diagnostic metrics
        </SectionLabel>
        <KPIGrid ids={["M-04","M-06","M-15","M-08"]} values={kv} cols={4} size="sm" />
      </section>

      <section>
        <SectionLabel>Spend overview</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel title="Spend by platform" subtitle="INR · GST shown at settlement">
            <SpendByPlatformChart data={MOCK_SPEND_BY_PLATFORM} />
          </Panel>
          <Panel title="Daily spend" subtitle="Last 30 days — M-01">
            <SpendTrendChart data={MOCK_SPEND_TREND} />
          </Panel>
          <Panel title="Leads by source" subtitle="Attribution · unattributed shown separately">
            <SourceDonutChart data={MOCK_SPEND_BY_PLATFORM} />
          </Panel>
        </div>
      </section>

      <section>
        <Panel
          title="Campaign quality"
          subtitle="Lead → qualified lead rate by campaign · M-08 · first-touch attribution"
          action={<StatusPill variant="amber" dot>Requires Meta + ZCRM join</StatusPill>}
        >
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Platform</th>
                  <th>Spend</th>
                  <th>Leads</th>
                  <th>QL</th>
                  <th>QL rate</th>
                  <th>CPL ·diag</th>
                  <th className="text-accent">CPQL ★</th>
                  <th>Visits</th>
                  <th>Bookings</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_CAMPAIGNS.map((c) => {
                  const qlRate = c.leads > 0 ? (c.qualifiedLeads / c.leads) * 100 : 0;
                  return (
                    <tr key={c.campaignId}>
                      <td className="font-medium text-text-primary max-w-[180px] truncate">{c.campaignName}</td>
                      <td>
                        <StatusPill
                          variant={c.platform === "Meta" ? "blue" : c.platform === "Google Ads" ? "green" : "neutral"}
                          dot={false}
                        >
                          {c.platform}
                        </StatusPill>
                      </td>
                      <td>{c.spend > 0 ? formatINR(c.spend, true) : "—"}</td>
                      <td>{c.leads}</td>
                      <td>{c.qualifiedLeads}</td>
                      <td className={`font-medium ${qlRate >= 25 ? "text-rag-green" : qlRate >= 15 ? "text-rag-amber" : "text-rag-red"}`}>
                        {qlRate.toFixed(1)}%
                      </td>
                      <td className="text-text-tertiary">{c.spend > 0 ? formatINR(c.cpl, true) : "—"}</td>
                      <td className={`font-semibold ${
                        c.spend > 0
                          ? c.cpql < 12000 ? "text-rag-green" : c.cpql < 20000 ? "text-rag-amber" : "text-rag-red"
                          : "text-text-tertiary"
                      }`}>
                        {c.spend > 0 ? formatINR(c.cpql, true) : "—"}
                      </td>
                      <td>{c.siteVisits}</td>
                      <td className="font-semibold text-text-primary">{c.bookings}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-2xs text-text-tertiary mt-3">
            CPL is diagnostic only. CPQL is the primary marketing KPI. Source: ZCRM + Meta (mock).
          </p>
        </Panel>
      </section>

      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* WhatsApp funnel */}
          <Panel title="WhatsApp funnel" subtitle="Opt-ins → conversations → replied → handed to sales · M-14">
            <div className="space-y-2">
              {MOCK_WHATSAPP_FUNNEL.map((step, i) => {
                const max = MOCK_WHATSAPP_FUNNEL[0].count;
                const pct = (step.count / max) * 100;
                return (
                  <div key={step.stage} className="flex items-center gap-3">
                    <span className="w-32 text-xs text-text-secondary flex-shrink-0">{step.stage}</span>
                    <div className="flex-1 bg-surface-muted rounded overflow-hidden h-6">
                      <div className="h-full bg-accent rounded flex items-center pl-2.5"
                        style={{ width: `${pct}%` }}>
                        <span className="text-xs font-semibold text-white">{step.count}</span>
                      </div>
                    </div>
                    {i > 0 && (
                      <span className="text-xs text-text-tertiary w-10 text-right flex-shrink-0">
                        {((step.count / MOCK_WHATSAPP_FUNNEL[i - 1].count) * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-surface-divider flex items-center gap-1.5 text-2xs text-text-tertiary">
              <span className="w-1.5 h-1.5 rounded-full bg-rag-amber flex-shrink-0" />
              WABA connector pending access confirmation
            </div>
          </Panel>

          {/* Attribution quality */}
          <Panel title="Attribution quality" subtitle="Unattributed leads · M-15 · target &lt;10%">
            <div className="flex items-start gap-6">
              {/* Ring */}
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#B91C1C" strokeWidth="3"
                    strokeDasharray="14.2 85.8" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-base font-semibold text-rag-red leading-none">14.2%</span>
                  <span className="text-2xs text-text-tertiary mt-0.5">unattrib.</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div>
                  <p className="text-xs font-medium text-rag-red">Above target</p>
                  <p className="text-xs text-text-tertiary mt-0.5">Target is &lt;10% · currently 14.2%</p>
                </div>
                {[
                  { label: "Attributed", pct: 85.8, color: "bg-accent" },
                  { label: "Unattributed", pct: 14.2, color: "bg-rag-red" },
                ].map(({ label, pct, color }) => (
                  <div key={label} className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-sm flex-shrink-0 ${color}`} />
                    <span className="text-xs text-text-secondary">{label}</span>
                    <span className="text-xs font-medium text-text-primary ml-auto">{pct}%</span>
                  </div>
                ))}
                <p className="text-2xs text-text-tertiary">
                  Missing attribution shows as &quot;Unattributed&quot; — never guessed
                </p>
              </div>
            </div>
          </Panel>
        </div>
      </section>
    </div>
  );
}
