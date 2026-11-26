// ─── Roles ────────────────────────────────────────────────────────────────────
export type UserRole = "CEO" | "SAL" | "MKT" | "ADMIN" | "VIEWER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// ─── KPI System ───────────────────────────────────────────────────────────────
export type RAGStatus = "green" | "amber" | "red" | "no-data" | "stale";
export type FeedClass = "A1" | "A2" | "S" | "M";
export type Direction = "higher-better" | "lower-better" | "on-pace";

export interface KPIDefinition {
  id: string;             // e.g. "S-01"
  label: string;
  formula: string;
  sourceSystem: string;   // e.g. "ZCRM"
  sourceField: string;    // e.g. "Leads: id, Created_Time, Lead_Status"
  feedClass: FeedClass;
  refreshCadence: string;
  owner: string;          // owner code e.g. "SAL"
  direction: Direction;
  unit: "count" | "INR" | "%" | "min" | "days" | "months" | "x";
  isTier1: boolean;
  isDiagnostic?: boolean;
  ragThresholds?: {
    green: string;
    amber: string;
    red: string;
  };
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface KPIValue {
  parameterId: string;
  value: number | null;
  previousValue?: number | null;
  trend: TrendPoint[];
  ragStatus: RAGStatus;
  asOf: string | null;      // ISO timestamp
  isMockData: boolean;
}

// ─── Filter State ─────────────────────────────────────────────────────────────
export type DatePreset =
  | "today" | "yesterday" | "last7d" | "last30d" | "last90d"
  | "mtd" | "qtd" | "ytd" | "custom";

export interface DateRange {
  from: Date;
  to: Date;
}

export interface FilterState {
  datePreset: DatePreset;
  dateRange: DateRange;
  owners: string[];
  sources: string[];
  campaigns: string[];
  serviceInterests: string[];
  microMarkets: string[];
}

// ─── Lead & Deal ──────────────────────────────────────────────────────────────
export type LeadStatus =
  | "New" | "Contacted" | "Qualified" | "Site Visit Scheduled"
  | "Site Visit Completed" | "Negotiation" | "Closed Won"
  | "Closed Lost" | "Junk" | "Duplicate";

export interface Lead {
  id: string;
  createdAt: string;
  owner: string;
  source: string;
  campaign: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  serviceInterest: string;
  microMarket: string;
  budgetBand: string;
  status: LeadStatus;
  qualifiedFlag: boolean;
  qualifiedDate: string | null;
  firstContactTime: string | null;
  // PII — only visible to CEO role
  _pii?: {
    name: string;
    phone: string;
    email: string;
  };
}

export type DealStage =
  | "Prospect" | "Qualified" | "Site Visit" | "Negotiation"
  | "Closed Won" | "Closed Lost";

export interface Deal {
  id: string;
  leadId: string;
  name: string;
  stage: DealStage;
  amount: number;
  currency: "INR";
  owner: string;
  serviceLine: string;
  microMarket: string;
  createdAt: string;
  closingDate: string | null;
  bookingDate: string | null;
  lostReason: string | null;
  stageEnteredAt: string;
  daysInStage: number;
  probability: number;
  lastActivityAt: string | null;
}

// ─── Campaign / Ad Spend ──────────────────────────────────────────────────────
export type AdPlatform = "Meta" | "Google Ads" | "LinkedIn" | "Organic" | "Direct" | "WhatsApp";

export interface CampaignSpend {
  campaignId: string;
  campaignName: string;
  platform: AdPlatform;
  spend: number;        // INR
  leads: number;
  qualifiedLeads: number;
  siteVisits: number;
  bookings: number;
  cpl: number;
  cpql: number;
  date: string;
}

// ─── Funnel ───────────────────────────────────────────────────────────────────
export interface FunnelStage {
  stage: string;
  count: number;
  conversionFromPrev: number | null;  // %
  dropOffReasons?: Record<string, number>;
  avgDaysInStage: number;
}

export interface FunnelCohort {
  cohortLabel: string;
  stages: FunnelStage[];
}

// ─── Source Connection Status ─────────────────────────────────────────────────
export type ConnectionStatus = "connected" | "pending" | "error" | "mock";

export interface DataSource {
  code: string;
  name: string;
  status: ConnectionStatus;
  lastSync: string | null;
  feedClass: FeedClass;
  wave: number;
}
