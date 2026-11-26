import Panel from "@/components/shared/Panel";
import PageHeader from "@/components/shared/PageHeader";
import SectionLabel from "@/components/shared/SectionLabel";
import StatusPill from "@/components/shared/StatusPill";

const ROLES = [
  { role: "CEO",    pii: true,  export: true,  drillThrough: true,  pages: "All screens",         note: "Sai Chaitanya" },
  { role: "SAL",    pii: false, export: false, drillThrough: true,  pages: "Sales, Funnel, Records", note: "Shruthi · own team"  },
  { role: "MKT",    pii: false, export: false, drillThrough: false, pages: "Marketing, Overview", note: "Preeti"              },
  { role: "ADMIN",  pii: false, export: true,  drillThrough: false, pages: "All screens",          note: "Vishal / Maharshi"   },
  { role: "VIEWER", pii: false, export: false, drillThrough: false, pages: "Overview only",        note: "Aggregate view"      },
];

const SECURITY_ITEMS = [
  "SSO/MFA required for CEO login (NextAuth · Google Workspace or Entra)",
  "RBAC with field/row-level security enforced server-side",
  "Least privilege API scopes · short-lived credentials",
  "Secrets in vault — never in code, chat or logs",
  "Audit log: exports, restricted access, metric definition changes, AI requests",
  "Data minimisation and DPDP compliance review before go-live",
  "Encrypt data in transit and at rest",
  "Separate production and test credentials",
];

const RESTRICTED_ITEMS = [
  "Employee salary / compensation — CEO + Finance only",
  "Customer phone numbers and email — CEO drill-down only",
  "Message body content (WhatsApp / email) — excluded from BI by default",
  "Legal document attachments — excluded",
  "Banking transaction detail — Finance only",
  "Contract economic terms — restricted",
  "Individual-level performance data — not shown",
];

export default function SettingsPage() {
  return (
    <div className="max-w-screen-xl space-y-6">
      <PageHeader title="Access & Security" subtitle="Role-based access control · BRD SEC-01–04 · backend enforcement required" />

      <Panel title="Role permission map">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Role</th><th>Lead PII</th><th>Export</th>
                <th>Drill-through</th><th>Screens</th><th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.role}>
                  <td className="font-semibold text-text-primary">{r.role}</td>
                  <td><StatusPill variant={r.pii ? "green" : "neutral"} dot={false}>{r.pii ? "Visible" : "Hidden"}</StatusPill></td>
                  <td><StatusPill variant={r.export ? "green" : "neutral"} dot={false}>{r.export ? "Allowed" : "Blocked"}</StatusPill></td>
                  <td><StatusPill variant={r.drillThrough ? "green" : "neutral"} dot={false}>{r.drillThrough ? "Yes" : "No"}</StatusPill></td>
                  <td className="text-text-secondary">{r.pages}</td>
                  <td className="text-text-tertiary">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-2xs text-text-tertiary mt-3">
          Frontend RBAC is a UX convenience only. The backend API layer must enforce the same rules independently.
        </p>
      </Panel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Panel title="Security requirements">
          <ul className="space-y-2">
            {SECURITY_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Restricted data">
          <ul className="space-y-2">
            {RESTRICTED_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="w-1 h-1 rounded-full bg-rag-red mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
