// ─── MOCK DATA ────────────────────────────────────────────────────────────────
// All data below is entirely synthetic. No real KONU business figures.
// Clearly labelled MOCK in every KPIValue. Replace via MSW handlers when
// real API endpoints are ready.

import type {
  Lead, Deal, CampaignSpend, FunnelCohort, KPIValue, DataSource, TrendPoint
} from "@/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function trend30(base: number, variance = 0.15): TrendPoint[] {
  return Array.from({ length: 30 }, (_, i) => ({
    date: daysAgo(29 - i),
    value: Math.round(base * (1 + (Math.random() - 0.5) * variance)),
  }));
}

// ─── Data Sources ─────────────────────────────────────────────────────────────
export const MOCK_DATA_SOURCES: DataSource[] = [
  { code: "ZCRM",  name: "Zoho CRM",         status: "mock",    lastSync: daysAgo(0), feedClass: "A1", wave: 1 },
  { code: "META",  name: "Meta Ads",          status: "pending", lastSync: null,       feedClass: "A2", wave: 2 },
  { code: "GADS",  name: "Google Ads",        status: "pending", lastSync: null,       feedClass: "A2", wave: 2 },
  { code: "GA4",   name: "Google Analytics 4",status: "pending", lastSync: null,       feedClass: "A2", wave: 2 },
  { code: "WABA",  name: "WhatsApp Business", status: "pending", lastSync: null,       feedClass: "A2", wave: 2 },
  { code: "SHEET", name: "Google Sheets",     status: "mock",    lastSync: daysAgo(1), feedClass: "S",  wave: 1 },
  { code: "BOOKS", name: "Zoho Books",        status: "pending", lastSync: null,       feedClass: "A2", wave: 2 },
];

// ─── KPI Values ───────────────────────────────────────────────────────────────
export const MOCK_KPI_VALUES: Record<string, KPIValue> = {
  "S-01": {
    parameterId: "S-01", value: 847, previousValue: 712,
    trend: trend30(28),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-02": {
    parameterId: "S-02", value: 8.4, previousValue: 11.2,
    trend: trend30(10, 0.3),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "S-03": {
    parameterId: "S-03", value: 72.3, previousValue: 68.1,
    trend: trend30(72, 0.08),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-04": {
    parameterId: "S-04", value: 214, previousValue: 189,
    trend: trend30(7),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "S-05": {
    parameterId: "S-05", value: 34.9, previousValue: 31.2,
    trend: trend30(34, 0.1),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-06": {
    parameterId: "S-06", value: 128, previousValue: 110,
    trend: trend30(4),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-07": {
    parameterId: "S-07", value: 94, previousValue: 86,
    trend: trend30(3),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "S-08": {
    parameterId: "S-08", value: 18500000, previousValue: 15200000,
    trend: trend30(600000, 0.3),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-09": {
    parameterId: "S-09", value: 142000000, previousValue: 128000000,
    trend: trend30(4700000, 0.2),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-10": {
    parameterId: "S-10", value: 68400000, previousValue: 61000000,
    trend: trend30(2200000, 0.2),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "S-12": {
    parameterId: "S-12", value: 24.7, previousValue: 21.4,
    trend: trend30(23, 0.1),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "S-15": {
    parameterId: "S-15", value: 43, previousValue: 38,
    trend: trend30(40, 0.2),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "M-01": {
    parameterId: "M-01", value: 2850000, previousValue: 2400000,
    trend: trend30(95000, 0.3),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "M-02": {
    parameterId: "M-02", value: 94.2, previousValue: 88.5,
    trend: trend30(94, 0.05),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "M-04": {
    parameterId: "M-04", value: 3364, previousValue: 3370,
    trend: trend30(3300, 0.1),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "M-05": {
    parameterId: "M-05", value: 13318, previousValue: 12698,
    trend: trend30(13000, 0.12),
    ragStatus: "amber", asOf: daysAgo(0), isMockData: true,
  },
  "M-06": {
    parameterId: "M-06", value: 30319, previousValue: 27907,
    trend: trend30(29000, 0.15),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "M-07": {
    parameterId: "M-07", value: 158333, previousValue: 171000,
    trend: trend30(160000, 0.1),
    ragStatus: "green", asOf: daysAgo(0), isMockData: true,
  },
  "M-15": {
    parameterId: "M-15", value: 14.2, previousValue: 18.7,
    trend: trend30(16, 0.2),
    ragStatus: "red", asOf: daysAgo(0), isMockData: true,
  },
};

// ─── Campaign Spend ───────────────────────────────────────────────────────────
export const MOCK_CAMPAIGNS: CampaignSpend[] = [
  { campaignId: "c001", campaignName: "MySecure — Kokapet Launch", platform: "Meta",       spend: 680000,  leads: 198, qualifiedLeads: 54, siteVisits: 38, bookings: 7, cpl: 3434, cpql: 12593, date: daysAgo(1) },
  { campaignId: "c002", campaignName: "K-Report — Neopolis Aware",  platform: "Meta",       spend: 420000,  leads: 143, qualifiedLeads: 31, siteVisits: 22, bookings: 4, cpl: 2937, cpql: 13548, date: daysAgo(1) },
  { campaignId: "c003", campaignName: "Property Search — Brand",    platform: "Google Ads", spend: 540000,  leads: 174, qualifiedLeads: 62, siteVisits: 44, bookings: 9, cpl: 3103, cpql: 8710,  date: daysAgo(1) },
  { campaignId: "c004", campaignName: "Fin Dist Homes — Retarget",  platform: "Google Ads", spend: 310000,  leads: 89,  qualifiedLeads: 29, siteVisits: 21, bookings: 5, cpl: 3483, cpql: 10690, date: daysAgo(1) },
  { campaignId: "c005", campaignName: "Narsingi — New Launches",    platform: "Meta",       spend: 480000,  leads: 112, qualifiedLeads: 18, siteVisits: 10, bookings: 2, cpl: 4286, cpql: 26667, date: daysAgo(1) },
  { campaignId: "c006", campaignName: "Organic / SEO",              platform: "Organic",    spend: 0,       leads: 131, qualifiedLeads: 20, siteVisits: 15, bookings: 3, cpl: 0,    cpql: 0,     date: daysAgo(1) },
];

// ─── Funnel Cohorts ───────────────────────────────────────────────────────────
export const MOCK_FUNNEL: FunnelCohort[] = [
  {
    cohortLabel: "Last 30 days",
    stages: [
      { stage: "Leads Created",          count: 847, conversionFromPrev: null, avgDaysInStage: 0,   dropOffReasons: {} },
      { stage: "Contacted",              count: 612, conversionFromPrev: 72.3, avgDaysInStage: 0.3, dropOffReasons: { "No answer": 112, "Invalid number": 68, "Not responsive": 55 } },
      { stage: "Qualified",              count: 214, conversionFromPrev: 34.9, avgDaysInStage: 1.2, dropOffReasons: { "Budget mismatch": 142, "Wrong micro-market": 98, "No intent": 158 } },
      { stage: "Site Visit Scheduled",   count: 128, conversionFromPrev: 59.8, avgDaysInStage: 2.1, dropOffReasons: { "Rescheduled": 34, "Cancelled": 52 } },
      { stage: "Site Visit Completed",   count: 94,  conversionFromPrev: 73.4, avgDaysInStage: 1.4, dropOffReasons: { "No show": 22, "Post-visit cold": 12 } },
      { stage: "Booking",                count: 11,  conversionFromPrev: 11.7, avgDaysInStage: 4.8, dropOffReasons: { "Price negotiation": 28, "Competitor": 19, "On hold": 36 } },
    ],
  },
  {
    cohortLabel: "Previous 30 days",
    stages: [
      { stage: "Leads Created",          count: 712, conversionFromPrev: null, avgDaysInStage: 0,   dropOffReasons: {} },
      { stage: "Contacted",              count: 485, conversionFromPrev: 68.1, avgDaysInStage: 0.4, dropOffReasons: {} },
      { stage: "Qualified",              count: 189, conversionFromPrev: 39.0, avgDaysInStage: 1.4, dropOffReasons: {} },
      { stage: "Site Visit Scheduled",   count: 110, conversionFromPrev: 58.2, avgDaysInStage: 2.3, dropOffReasons: {} },
      { stage: "Site Visit Completed",   count: 86,  conversionFromPrev: 78.2, avgDaysInStage: 1.6, dropOffReasons: {} },
      { stage: "Booking",                count: 9,   conversionFromPrev: 10.5, avgDaysInStage: 5.1, dropOffReasons: {} },
    ],
  },
];

// ─── Leads (mock, no real PII) ────────────────────────────────────────────────
const OWNERS = ["Ravi K.", "Priya S.", "Arjun M.", "Deepa R.", "Kiran B."];
const SOURCES = ["Meta Ads", "Google Ads", "Organic", "WhatsApp", "Referral", "Direct"];
const SERVICE = ["MySecure", "K-Report", "Verified Listing", "Advisory", "Home Loan"];
const MARKETS = ["Kokapet", "Neopolis", "Financial District", "Narsingi", "Manchirevula"];
const STATUSES = ["New","Contacted","Qualified","Site Visit Scheduled","Site Visit Completed","Negotiation","Closed Won","Closed Lost"] as const;
const BUDGETS = ["< 50L", "50L–1Cr", "1–1.5Cr", "1.5–2.5Cr", "> 2.5Cr"];

export const MOCK_LEADS: Lead[] = Array.from({ length: 120 }, (_, i) => {
  const statusIdx = Math.floor(Math.random() * STATUSES.length);
  const status = STATUSES[statusIdx];
  const qualified = statusIdx >= 2;
  return {
    id: `lead-${String(i + 1).padStart(4, "0")}`,
    createdAt: daysAgo(Math.floor(Math.random() * 30)),
    owner: OWNERS[i % OWNERS.length],
    source: SOURCES[i % SOURCES.length],
    campaign: i % 3 === 0 ? `cmp-${(i % 6) + 1}` : null,
    utmSource: i % 4 === 0 ? null : SOURCES[i % SOURCES.length].toLowerCase().replace(/ /g, "_"),
    utmMedium: i % 4 === 0 ? null : "cpc",
    utmCampaign: i % 4 === 0 ? null : `camp_${(i % 6) + 1}`,
    serviceInterest: SERVICE[i % SERVICE.length],
    microMarket: MARKETS[i % MARKETS.length],
    budgetBand: BUDGETS[i % BUDGETS.length],
    status,
    qualifiedFlag: qualified,
    qualifiedDate: qualified ? daysAgo(Math.floor(Math.random() * 25)) : null,
    firstContactTime: statusIdx > 0 ? daysAgo(Math.floor(Math.random() * 29)) : null,
    _pii: {
      name: `Contact ${i + 1}`,
      phone: `+91 98${String(10000000 + i).slice(1)}`,
      email: `contact${i + 1}@example.com`,
    },
  };
});

// ─── Deals ────────────────────────────────────────────────────────────────────
const DEAL_STAGES = ["Prospect","Qualified","Site Visit","Negotiation","Closed Won","Closed Lost"] as const;
const LOSS_REASONS = ["Price too high", "Bought elsewhere", "On hold", "No response", "Budget insufficient"];

export const MOCK_DEALS: Deal[] = Array.from({ length: 60 }, (_, i) => {
  const stageIdx = Math.floor(Math.random() * DEAL_STAGES.length);
  const stage = DEAL_STAGES[stageIdx];
  const amount = (Math.floor(Math.random() * 200) + 50) * 100000;
  const daysInStage = Math.floor(Math.random() * 45);
  return {
    id: `deal-${String(i + 1).padStart(4, "0")}`,
    leadId: `lead-${String(i + 1).padStart(4, "0")}`,
    name: `${MARKETS[i % MARKETS.length]} ${SERVICE[i % SERVICE.length]} — Opp ${i + 1}`,
    stage,
    amount,
    currency: "INR",
    owner: OWNERS[i % OWNERS.length],
    serviceLine: SERVICE[i % SERVICE.length],
    microMarket: MARKETS[i % MARKETS.length],
    createdAt: daysAgo(Math.floor(Math.random() * 60)),
    closingDate: stage === "Closed Won" || stage === "Closed Lost" ? daysAgo(Math.floor(Math.random() * 15)) : null,
    bookingDate: stage === "Closed Won" ? daysAgo(Math.floor(Math.random() * 15)) : null,
    lostReason: stage === "Closed Lost" ? LOSS_REASONS[i % LOSS_REASONS.length] : null,
    stageEnteredAt: daysAgo(daysInStage),
    daysInStage,
    probability: [10, 30, 50, 70, 100, 0][stageIdx],
    lastActivityAt: daysAgo(Math.floor(Math.random() * 10)),
  };
});

// ─── Owner summary ────────────────────────────────────────────────────────────
export const MOCK_OWNER_SUMMARY = OWNERS.map((owner) => {
  const ownerLeads = MOCK_LEADS.filter((l) => l.owner === owner);
  return {
    owner,
    leads: ownerLeads.length,
    contacted: ownerLeads.filter((l) => l.firstContactTime).length,
    qualified: ownerLeads.filter((l) => l.qualifiedFlag).length,
    siteVisits: Math.floor(ownerLeads.length * 0.15),
    bookings: Math.floor(ownerLeads.length * 0.025),
    overdue: Math.floor(Math.random() * 12),
  };
});

// ─── Pipeline Ageing ─────────────────────────────────────────────────────────
export const MOCK_PIPELINE_AGEING = [
  { label: "0–7 days",  value: 38, amount: 28500000 },
  { label: "8–30 days", value: 52, amount: 46200000 },
  { label: "31–60 days",value: 29, amount: 38100000 },
  { label: "60+ days",  value: 14, amount: 29200000 },
];

// ─── Loss Reasons ─────────────────────────────────────────────────────────────
export const MOCK_LOSS_REASONS = [
  { reason: "Price too high",        count: 24, value: 18200000 },
  { reason: "Bought elsewhere",      count: 18, value: 14800000 },
  { reason: "On hold",               count: 15, value: 11200000 },
  { reason: "No response",           count: 12, value: 8400000  },
  { reason: "Budget insufficient",   count: 8,  value: 5100000  },
  { reason: "Missing reason",        count: 6,  value: 4200000  },
];

// ─── Spend by platform ────────────────────────────────────────────────────────
export const MOCK_SPEND_BY_PLATFORM = [
  { platform: "Meta",       spend: 1580000, leads: 453, ql: 103 },
  { platform: "Google Ads", spend: 850000,  leads: 263, ql: 91  },
  { platform: "LinkedIn",   spend: 420000,  leads: 71,  ql: 20  },
  { platform: "Organic",    spend: 0,       leads: 131, ql: 20  },
  { platform: "Direct",     spend: 0,       leads: 60,  ql: 14  },
];

// ─── WhatsApp funnel ──────────────────────────────────────────────────────────
export const MOCK_WHATSAPP_FUNNEL = [
  { stage: "Opt-ins",       count: 312 },
  { stage: "Conversations", count: 248 },
  { stage: "Replied",       count: 186 },
  { stage: "Handed to Sales",count: 94 },
];

// ─── Spend trend (daily, 30 days) ─────────────────────────────────────────────
export const MOCK_SPEND_TREND: TrendPoint[] = trend30(95000, 0.3);

// ─── CPQL trend ───────────────────────────────────────────────────────────────
export const MOCK_CPQL_TREND: TrendPoint[] = trend30(13000, 0.15);
