import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  className?: string;
  center?: boolean;
  invert?: boolean;
}

export function SectionHeader({ title, description, eyebrow, className, center = false, invert = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 md:mb-14", { "text-center": center }, className)}>
      {eyebrow && (
        <p className={cn("mb-3 text-base font-semibold", invert ? "text-campfire-gold" : "text-ember")}>{eyebrow}</p>
      )}
      <h2 className={cn("display text-4xl md:text-5xl lg:text-6xl", invert ? "text-surface-light" : "text-text-dark")}>{title}</h2>
      {description && (
        <p className={cn("mt-5 max-w-xl text-lg leading-relaxed", invert ? "text-surface-light/75" : "text-muted-text", { "mx-auto": center })}>
          {description}
        </p>
      )}
    </div>
  );
}
