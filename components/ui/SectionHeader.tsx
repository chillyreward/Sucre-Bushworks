import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeader({ title, description, className, center = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", { "text-center": center }, className)}>
      <span
        className={cn("mb-4 block h-1 w-14 rounded-full bg-campfire-gold", { "mx-auto": center })}
        aria-hidden="true"
      />
      <h2 className="mb-3 text-5xl text-text-dark md:text-7xl">{title}</h2>
      {description && (
        <p className={cn("max-w-2xl text-lg text-muted-text", { "mx-auto": center })}>{description}</p>
      )}
    </div>
  );
}
