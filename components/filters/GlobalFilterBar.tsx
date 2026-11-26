"use client";
import { useFilterStore } from "@/lib/filters/filterStore";
import type { DatePreset } from "@/types";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const DATE_PRESETS: { label: string; value: DatePreset }[] = [
  { label: "Today",     value: "today"    },
  { label: "Yesterday", value: "yesterday"},
  { label: "7d",        value: "last7d"   },
  { label: "30d",       value: "last30d"  },
  { label: "90d",       value: "last90d"  },
  { label: "MTD",       value: "mtd"      },
  { label: "QTD",       value: "qtd"      },
  { label: "YTD",       value: "ytd"      },
];

const OWNERS   = ["Ravi K.", "Priya S.", "Arjun M.", "Deepa R.", "Kiran B."];
const SOURCES  = ["Meta Ads", "Google Ads", "Organic", "WhatsApp", "Referral", "Direct"];
const SERVICES = ["MySecure", "K-Report", "Verified Listing", "Advisory", "Home Loan"];
const MARKETS  = ["Kokapet", "Neopolis", "Financial District", "Narsingi", "Manchirevula"];

export default function GlobalFilterBar() {
  const {
    datePreset, setDatePreset,
    owners, setOwners,
    sources, setSources,
    microMarkets, setMicroMarkets,
    serviceInterests, setServiceInterests,
    resetFilters,
  } = useFilterStore();

  const hasFilters = owners.length > 0 || sources.length > 0 ||
    microMarkets.length > 0 || serviceInterests.length > 0;

  return (
    <div className="h-11 bg-surface border-b border-surface-border flex items-center px-5 gap-4 overflow-x-auto flex-shrink-0">
      {/* Date presets */}
      <div className="flex items-center gap-px flex-shrink-0">
        {DATE_PRESETS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setDatePreset(value)}
            className={cn(
              "px-2.5 py-1 rounded text-xs transition-colors",
              datePreset === value
                ? "bg-brand text-white font-medium"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-muted",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="w-px h-5 bg-surface-border flex-shrink-0" />

      {/* Dimension filters */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <FilterDropdown label="Owner"   options={OWNERS}   selected={owners}          onChange={setOwners}          />
        <FilterDropdown label="Source"  options={SOURCES}  selected={sources}         onChange={setSources}         />
        <FilterDropdown label="Market"  options={MARKETS}  selected={microMarkets}    onChange={setMicroMarkets}    />
        <FilterDropdown label="Service" options={SERVICES} selected={serviceInterests} onChange={setServiceInterests} />
      </div>

      {hasFilters && (
        <>
          <div className="w-px h-5 bg-surface-border flex-shrink-0" />
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs text-text-tertiary hover:text-rag-red transition-colors flex-shrink-0"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        </>
      )}

      <span className="ml-auto text-2xs text-text-tertiary flex-shrink-0 hidden xl:block">
        Asia/Kolkata (IST)
      </span>
    </div>
  );
}

function FilterDropdown({
  label, options, selected, onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = selected.length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggle = (opt: string) =>
    onChange(selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs transition-colors",
          count > 0
            ? "bg-accent-light border-blue-200 text-accent font-medium"
            : "bg-surface border-surface-border text-text-secondary hover:border-text-disabled",
        )}
      >
        {label}
        {count > 0 && (
          <span className="bg-accent text-white text-2xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">
            {count}
          </span>
        )}
        <ChevronDown className={cn("w-3 h-3 transition-transform", open ? "rotate-180" : "")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 bg-surface border border-surface-border rounded-lg shadow-float z-30 w-44 py-1 animate-fade-in">
          {options.map((opt) => {
            const checked = selected.includes(opt);
            return (
              <button
                key={opt}
                onClick={() => toggle(opt)}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-left hover:bg-surface-subtle transition-colors"
              >
                <span className={cn(
                  "w-3.5 h-3.5 rounded border flex-shrink-0 flex items-center justify-center transition-colors",
                  checked ? "bg-accent border-accent" : "border-surface-border",
                )}>
                  {checked && (
                    <svg className="w-2 h-2 text-white" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4L3 5.5L6.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className={cn("text-xs", checked ? "text-text-primary font-medium" : "text-text-secondary")}>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
