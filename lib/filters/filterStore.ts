"use client";
import { create } from "zustand";
import type { FilterState, DatePreset } from "@/types";
import { startOfMonth, startOfQuarter, startOfYear, subDays, startOfDay, endOfDay } from "date-fns";

function resolveDateRange(preset: DatePreset): { from: Date; to: Date } {
  const now = new Date();
  switch (preset) {
    case "today":     return { from: startOfDay(now), to: endOfDay(now) };
    case "yesterday": return { from: startOfDay(subDays(now, 1)), to: endOfDay(subDays(now, 1)) };
    case "last7d":    return { from: subDays(now, 7), to: now };
    case "last30d":   return { from: subDays(now, 30), to: now };
    case "last90d":   return { from: subDays(now, 90), to: now };
    case "mtd":       return { from: startOfMonth(now), to: now };
    case "qtd":       return { from: startOfQuarter(now), to: now };
    case "ytd":       return { from: startOfYear(now), to: now };
    default:          return { from: subDays(now, 30), to: now };
  }
}

interface FilterStore extends FilterState {
  setDatePreset: (preset: DatePreset) => void;
  setOwners: (owners: string[]) => void;
  setSources: (sources: string[]) => void;
  setCampaigns: (campaigns: string[]) => void;
  setServiceInterests: (services: string[]) => void;
  setMicroMarkets: (markets: string[]) => void;
  resetFilters: () => void;
}

const DEFAULT_STATE: FilterState = {
  datePreset: "last30d",
  dateRange: resolveDateRange("last30d"),
  owners: [],
  sources: [],
  campaigns: [],
  serviceInterests: [],
  microMarkets: [],
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...DEFAULT_STATE,
  setDatePreset: (preset) =>
    set({ datePreset: preset, dateRange: resolveDateRange(preset) }),
  setOwners: (owners) => set({ owners }),
  setSources: (sources) => set({ sources }),
  setCampaigns: (campaigns) => set({ campaigns }),
  setServiceInterests: (services) => set({ serviceInterests: services }),
  setMicroMarkets: (markets) => set({ microMarkets: markets }),
  resetFilters: () => set(DEFAULT_STATE),
}));
