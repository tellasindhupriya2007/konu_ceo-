import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  noPadding?: boolean;
}

export default function Panel({ children, className, title, subtitle, action, noPadding }: Props) {
  return (
    <div className={cn("panel", className)}>
      {(title || action) && (
        <div className={cn(
          "flex items-start justify-between gap-3",
          noPadding ? "px-4 pt-4 pb-3" : "px-4 pt-4 pb-0",
          subtitle ? "mb-0.5" : "mb-3",
        )}>
          <div>
            {title && <h3 className="text-sm font-semibold text-text-primary">{title}</h3>}
            {subtitle && <p className="text-xs text-text-tertiary mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      <div className={noPadding ? "" : cn("px-4 pb-4", title ? "pt-3" : "pt-4")}>
        {children}
      </div>
    </div>
  );
}
