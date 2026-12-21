import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";

interface PageHeroProps {
  title: string;
  description?: string;
  backgroundImage?: string;
  className?: string;
}

export function PageHero({ title, description, backgroundImage, className }: PageHeroProps) {
  return (
    <div className={cn("relative flex min-h-[320px] w-full items-end overflow-hidden bg-forest-black md:min-h-[400px]", className)}>
      {backgroundImage && (
        <SafeImage src={backgroundImage} alt="" fallbackName={title} fill sizes="100vw" className="object-cover" priority />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-black/90 via-forest-black/55 to-forest-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-black/60 to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 md:px-8 md:pb-16">
        <h1 className="display max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] text-surface-light">{title}</h1>
        {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-surface-light/85">{description}</p>}
      </div>
    </div>
  );
}
