import { MOCK_DATA_SOURCES } from "@/mocks/data";
import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import StatusPill from "@/components/shared/StatusPill";

export default function DataTrustPage() {
  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader title="Data Trust Center" subtitle="Source health, sync status and feed class · BRD Appendix E" />

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Active sources",  value: "2",  sub: "connected or mock", accent: false },
          { label: "Pending sources", value: "5",  sub: "access to confirm", accent: true  },
          { label: "A1 parameters",   value: "25", sub: "Zoho CRM — ready",  accent: false },
        ].map(({ label, value, sub, accent }) => (
          <div key={label} className="panel px-4 py-3.5">
            <p className="text-xs text-text-tertiary mb-1">{label}</p>
            <p className={`text-2xl font-semibold ${accent ? "text-rag-amber" : "text-text-primary"}`}>{value}</p>
            <p className="text-2xs text-text-tertiary mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <Panel title="Source register" subtitle="One system of record per parameter · Appendix E rule">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Code</th><th>System</th><th>Status</th>
                <th>Feed class</th><th>Wave</th><th>Last sync</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_DATA_SOURCES.map((s) => (
                <tr key={s.code}>
                  <td className="font-mono text-text-tertiary">{s.code}</td>
                  <td className="font-medium text-text-primary">{s.name}</td>
                  <td>
                    <StatusPill variant={s.status === "mock" ? "amber" : s.status === "connected" ? "green" : "pending"}>
                      {s.status}
                    </StatusPill>
                  </td>
                  <td>
                    <StatusPill
                      variant={s.feedClass === "A1" ? "green" : s.feedClass === "A2" ? "blue" : s.feedClass === "S" ? "amber" : "neutral"}
                      dot={false}
                    >
                      {s.feedClass}
                    </StatusPill>
                  </td>
                  <td className="text-text-secondary">Wave {s.wave}</td>
                  <td className="text-text-tertiary">{s.lastSync ? "Just now" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="KPI certification status">
        <div className="bg-rag-amberBg border border-rag-amberBdr rounded px-4 py-3 text-sm text-rag-amber">
          <p className="font-medium mb-1">No KPIs certified yet</p>
          <p className="text-xs text-text-secondary">
            Per BRD Appendix C, a metric is production-ready only when it has an approved definition,
            an accountable steward, mapped source fields, stable entity grain, automated tests,
            a validated sample calculation, known freshness, access controls, a functioning drill-down
            or documented exception, and a current reconciliation sign-off.
          </p>
        </div>
      </Panel>
    </div>
  );
}
