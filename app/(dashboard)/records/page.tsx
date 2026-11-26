"use client";
import { useState } from "react";
import { MOCK_LEADS, MOCK_DEALS } from "@/mocks/data";
import { MOCK_SESSION, can } from "@/lib/auth/rbac";
import { formatINR, formatRelativeTime } from "@/lib/utils";
import { Shield, EyeOff, AlertTriangle } from "lucide-react";
import StatusPill from "@/components/shared/StatusPill";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import type { Lead, Deal } from "@/types";

export default function RecordsPage() {
  const [tab, setTab] = useState<"leads" | "deals">("leads");
  const [search, setSearch]   = useState("");
  const [ownerFilter, setOwner] = useState("");
  const { user } = MOCK_SESSION;
  const canSeePII = can(user.role, "canViewLeadPII");

  const filteredLeads = MOCK_LEADS.filter((l) => {
    if (ownerFilter && l.owner !== ownerFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return l.id.toLowerCase().includes(q) || l.source.toLowerCase().includes(q) ||
        l.serviceInterest.toLowerCase().includes(q) || l.microMarket.toLowerCase().includes(q);
    }
    return true;
  }).slice(0, 50);

  const filteredDeals = MOCK_DEALS.filter((d) => {
    if (search) {
      const q = search.toLowerCase();
      return d.id.toLowerCase().includes(q) || d.name.toLowerCase().includes(q);
    }
    return true;
  }).slice(0, 50);

  const owners = Array.from(new Set(MOCK_LEADS.map((l) => l.owner)));

  return (
    <div className="max-w-screen-xl space-y-5">
      <PageHeader
        title="Records"
        subtitle="Source-level lead and deal drill-down"
        actions={
          <div className="flex items-center gap-2 text-xs text-text-secondary bg-surface border border-surface-border rounded px-3 py-1.5">
            <Shield className="w-3.5 h-3.5 text-accent" />
            <span className="font-medium">{user.role}</span>
            <span className="text-surface-border">·</span>
            <span className={canSeePII ? "text-rag-green" : "text-rag-red"}>
              {canSeePII ? "PII visible" : "PII restricted"}
            </span>
          </div>
        }
      />

      {!canSeePII && (
        <div className="flex items-center gap-2.5 bg-surface border border-surface-border rounded px-4 py-3 text-xs text-text-secondary">
          <EyeOff className="w-4 h-4 text-text-tertiary flex-shrink-0" />
          Phone, email and message content are hidden for your role.
          Authorised drill-downs require CEO or approved access.
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="flex gap-px bg-surface-muted border border-surface-border rounded p-0.5">
          {(["leads", "deals"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded text-sm capitalize transition-colors ${
                tab === t ? "bg-surface shadow-card text-text-primary font-medium" : "text-text-tertiary hover:text-text-secondary"
              }`}>
              {t}&nbsp;
              <span className="text-text-tertiary text-xs font-normal">
                ({t === "leads" ? MOCK_LEADS.length : MOCK_DEALS.length})
              </span>
            </button>
          ))}
        </div>

        <input type="text" placeholder={`Search ${tab}…`} value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-1.5 text-sm border border-surface-border rounded bg-surface focus:outline-none focus:ring-1 focus:ring-accent/40 placeholder:text-text-tertiary"
        />

        {tab === "leads" && (
          <select value={ownerFilter} onChange={(e) => setOwner(e.target.value)}
            className="px-3 py-1.5 text-sm border border-surface-border rounded bg-surface focus:outline-none focus:ring-1 focus:ring-accent/40 text-text-secondary">
            <option value="">All owners</option>
            {owners.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        )}
      </div>

      {/* Tables */}
      {tab === "leads" && (
        <Panel noPadding>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Lead ID</th><th>Created</th><th>Owner</th><th>Source</th>
                  <th>Service</th><th>Market</th><th>Status</th><th>Qualified</th>
                  {canSeePII && <><th className="text-accent">Name</th><th className="text-accent">Phone</th></>}
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((l) => <LeadRow key={l.id} lead={l} canSeePII={canSeePII} />)}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-surface-divider text-2xs text-text-tertiary">
            {filteredLeads.length} of {MOCK_LEADS.length} leads · Source: ZCRM (mock)
          </div>
        </Panel>
      )}

      {tab === "deals" && (
        <Panel noPadding>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Deal ID</th><th>Name</th><th>Stage</th><th>Amount</th>
                  <th>Owner</th><th>Service</th><th>Market</th>
                  <th>Days in stage</th><th>Probability</th><th>Lost reason</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeals.map((d) => <DealRow key={d.id} deal={d} />)}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-surface-divider text-2xs text-text-tertiary">
            {filteredDeals.length} of {MOCK_DEALS.length} deals · Booking ≠ cash received · Source: ZCRM (mock)
          </div>
        </Panel>
      )}
    </div>
  );
}

function LeadRow({ lead, canSeePII }: { lead: Lead; canSeePII: boolean }) {
  type PillVariant = "green" | "amber" | "red" | "neutral" | "blue" | "pending";
  const statusVariant: Record<string, PillVariant> = {
    "Qualified":              "green",
    "Site Visit Completed":   "green",
    "Closed Won":             "green",
    "Contacted":              "blue",
    "Site Visit Scheduled":   "blue",
    "Negotiation":            "amber",
    "Closed Lost":            "red",
    "New":                    "neutral",
    "Junk":                   "pending",
    "Duplicate":              "pending",
  };
  return (
    <tr>
      <td className="font-mono text-text-tertiary">{lead.id}</td>
      <td className="text-text-tertiary">{formatRelativeTime(lead.createdAt)}</td>
      <td className="font-medium text-text-primary">{lead.owner}</td>
      <td>{lead.source}</td>
      <td>{lead.serviceInterest}</td>
      <td>{lead.microMarket}</td>
      <td>
        <StatusPill variant={statusVariant[lead.status] ?? "neutral"} dot={false}>
          {lead.status}
        </StatusPill>
      </td>
      <td>
        {lead.qualifiedFlag
          ? <span className="text-rag-green font-medium text-xs">Yes</span>
          : <span className="text-text-tertiary text-xs">—</span>}
      </td>
      {canSeePII && (
        <>
          <td className="text-text-primary">{lead._pii?.name}</td>
          <td className="font-mono text-text-secondary text-xs">{lead._pii?.phone}</td>
        </>
      )}
    </tr>
  );
}

function DealRow({ deal }: { deal: Deal }) {
  type PillVariant = "green" | "amber" | "red" | "neutral" | "blue" | "pending";
  const stageVariant: Record<string, PillVariant> = {
    "Prospect":    "neutral",
    "Qualified":   "blue",
    "Site Visit":  "blue",
    "Negotiation": "amber",
    "Closed Won":  "green",
    "Closed Lost": "red",
  };
  return (
    <tr>
      <td className="font-mono text-text-tertiary">{deal.id}</td>
      <td className="font-medium text-text-primary max-w-[180px] truncate">{deal.name}</td>
      <td>
        <StatusPill variant={stageVariant[deal.stage] ?? "neutral"} dot={false}>
          {deal.stage}
        </StatusPill>
      </td>
      <td className="font-semibold text-text-primary">{formatINR(deal.amount, true)}</td>
      <td>{deal.owner}</td>
      <td>{deal.serviceLine}</td>
      <td>{deal.microMarket}</td>
      <td className={`font-medium ${deal.daysInStage > 30 ? "text-rag-red" : deal.daysInStage > 14 ? "text-rag-amber" : "text-rag-green"}`}>
        <span className="flex items-center gap-1">
          {deal.daysInStage > 30 && <AlertTriangle className="w-3 h-3" />}
          {deal.daysInStage}d
        </span>
      </td>
      <td className="text-text-secondary">{deal.probability}%</td>
      <td className="text-text-tertiary">{deal.lostReason ?? "—"}</td>
    </tr>
  );
}
