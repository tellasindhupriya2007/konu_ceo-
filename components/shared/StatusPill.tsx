import { cn } from "@/lib/utils";

type Variant = "green" | "amber" | "red" | "neutral" | "blue" | "pending";

const VARIANTS: Record<Variant, string> = {
  green:   "bg-rag-greenBg text-rag-green border-rag-greenBdr",
  amber:   "bg-rag-amberBg text-rag-amber border-rag-amberBdr",
  red:     "bg-rag-redBg text-rag-red border-rag-redBdr",
  neutral: "bg-rag-neutralBg text-rag-neutral border-surface-border",
  blue:    "bg-accent-light text-accent border-blue-200",
  pending: "bg-surface-muted text-text-tertiary border-surface-border",
};

interface Props {
  variant: Variant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

export default function StatusPill({ variant, children, dot = true, className }: Props) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-2xs font-medium",
      VARIANTS[variant],
      className,
    )}>
      {dot && <span className={cn(
        "w-1.5 h-1.5 rounded-full flex-shrink-0",
        variant === "green"   ? "bg-rag-green"   :
        variant === "amber"   ? "bg-rag-amber"   :
        variant === "red"     ? "bg-rag-red"     :
        variant === "blue"    ? "bg-accent"      :
        variant === "pending" ? "bg-text-disabled" : "bg-rag-neutral",
      )} />}
      {children}
    </span>
  );
}
