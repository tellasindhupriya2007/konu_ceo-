import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  description?: string;
}

export default function SectionLabel({ children, className, description }: Props) {
  return (
    <div className={cn("mb-3", className)}>
      <p className="section-label">{children}</p>
      {description && <p className="text-xs text-text-tertiary mt-0.5">{description}</p>}
    </div>
  );
}
