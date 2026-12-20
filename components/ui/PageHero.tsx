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
    <div
      className={cn(
        "relative -mt-[76px] flex min-h-[380px] w-full items-end overflow-hidden bg-forest-black px-4 pb-14 pt-36 md:min-h-[440px]",
        className
      )}
    >
      {backgroundImage && (
        <SafeImage
          src={backgroundImage}
          alt=""
          fallbackName={title}
          fill
          className="object-cover opacity-70"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-forest-black via-forest-black/50 to-forest-black/20" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <h1 className="display text-5xl text-surface-light md:text-7xl">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-base text-surface-light/80 md:text-lg">{description}</p>}
      </div>
    </div>
  );
}
