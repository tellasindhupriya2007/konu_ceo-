"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrendingUp, Megaphone,
  GitBranch, List, Database, Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/overview",   label: "Overview",        icon: LayoutDashboard },
  { href: "/sales",      label: "Sales",           icon: TrendingUp      },
  { href: "/marketing",  label: "Marketing",       icon: Megaphone       },
  { href: "/funnel",     label: "Funnel",          icon: GitBranch       },
  { href: "/records",    label: "Records",         icon: List            },
];

const BOTTOM_ITEMS = [
  { href: "/data-trust", label: "Data Trust",      icon: Database  },
  { href: "/settings",   label: "Security",        icon: Shield    },
];

export default function Sidebar() {
  const path = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-56 bg-brand min-h-screen flex-shrink-0">
      {/* Logo */}
      <div className="px-5 h-14 flex items-center border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-accent flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm leading-none">K</span>
          </div>
          <div className="leading-none">
            <div className="text-white font-semibold text-sm">KONU</div>
            <div className="text-white/40 text-2xs mt-0.5">CEO 360°</div>
          </div>
        </div>
      </div>

      {/* Release indicator */}
      <div className="mx-4 mt-4 px-3 py-2 rounded bg-white/[0.04] border border-white/[0.08]">
        <p className="text-2xs text-amber-400 font-medium">Release 1A · Mock data</p>
        <p className="text-2xs text-white/30 mt-0.5">Sales & Marketing</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-4 space-y-px">
        <p className="text-2xs text-white/25 font-semibold uppercase tracking-widest px-2 mb-2">
          Dashboards
        </p>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = path === href || path.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded text-sm transition-colors",
                active
                  ? "bg-white/[0.1] text-white"
                  : "text-white/50 hover:text-white/80 hover:bg-white/[0.05]",
              )}
            >
              <Icon className={cn("w-4 h-4 flex-shrink-0", active ? "text-white" : "text-white/40")} />
              <span className={cn("font-medium", active ? "text-white" : "")}>{label}</span>
              {active && (
                <span className="ml-auto w-1 h-4 rounded-full bg-accent flex-shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-px border-t border-white/[0.08] pt-3">
        {BOTTOM_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded text-sm transition-colors",
                active
                  ? "bg-white/[0.1] text-white"
                  : "text-white/40 hover:text-white/60 hover:bg-white/[0.05]",
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}

        {/* User chip */}
        <div className="flex items-center gap-2 px-2.5 py-2 mt-2">
          <div className="w-6 h-6 rounded-full bg-accent/80 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-2xs font-semibold">SC</span>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-white/70 font-medium truncate">Sai Chaitanya</p>
            <p className="text-2xs text-white/30 truncate">CEO</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
