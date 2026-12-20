import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeader({ title, description, eyebrow, className, center = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 md:mb-12", { "text-center": center }, className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-warm-gold">{eyebrow}</p>
      )}
      <h2 className="display text-4xl text-text-dark md:text-5xl lg:text-6xl">{title}</h2>
      {description && (
        <p className={cn("mt-4 max-w-xl text-base text-muted-text md:text-lg", { "mx-auto": center })}>
          {description}
        </p>
      )}
    </div>
  );
}
