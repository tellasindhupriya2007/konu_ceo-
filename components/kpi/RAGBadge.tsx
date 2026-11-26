import { cn } from "@/lib/utils";
import type { RAGStatus } from "@/types";

const CONFIG: Record<RAGStatus, { label: string; dot: string; text: string; bg: string; border: string }> = {
  green:    { label: "On track",  dot: "bg-rag-green",   text: "text-rag-green",   bg: "bg-rag-greenBg",   border: "border-rag-greenBdr" },
  amber:    { label: "At risk",   dot: "bg-rag-amber",   text: "text-rag-amber",   bg: "bg-rag-amberBg",   border: "border-rag-amberBdr" },
  red:      { label: "Off track", dot: "bg-rag-red",     text: "text-rag-red",     bg: "bg-rag-redBg",     border: "border-rag-redBdr"   },
  "no-data":{ label: "No data",   dot: "bg-text-disabled",text:"text-text-tertiary",bg: "bg-surface-muted", border: "border-surface-border"},
  stale:    { label: "Stale",     dot: "bg-rag-amber",   text: "text-rag-amber",   bg: "bg-rag-amberBg",   border: "border-rag-amberBdr" },
};

interface Props { status: RAGStatus; className?: string }

export default function RAGBadge({ status, className }: Props) {
  const c = CONFIG[status];
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-1.5 py-px rounded border text-2xs font-medium",
      c.text, c.bg, c.border, className,
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", c.dot)} />
      {c.label}
    </span>
  );
}
