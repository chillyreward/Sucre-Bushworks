"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useInquiry } from "@/lib/context/InquiryContext";
import { Plus } from "lucide-react";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  image: string;
  category: string;
  summary: string;
}

export function ProductCard({ id, slug, name, image, category, summary }: ProductCardProps) {
  const { addItem } = useInquiry();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id, type: "gear", name, image, quantity: 1 });
  };

  return (
    <div className="group flex h-full flex-col rounded-2xl bg-white p-2 shadow-sm sm:rounded-3xl sm:p-4 ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-card-hover">
      <Link href={`/shop/${slug}`} className="relative block aspect-square overflow-hidden rounded-xl bg-soft-sage sm:aspect-[4/3] sm:rounded-2xl">
        <SafeImage
          src={image}
          alt={name}
          fallbackName={name}
          fill
          sizes="(min-width: 1280px) 30vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 hidden rounded-full bg-surface-light/95 px-3 py-1 text-xs font-semibold text-text-dark sm:left-3 sm:top-3 sm:inline-block">
          {category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-3 sm:px-2 sm:pb-2 sm:pt-6">
        <Link href={`/shop/${slug}`}>
          <h3 className="line-clamp-2 font-serif text-lg leading-tight text-text-dark sm:line-clamp-1 sm:text-2xl transition-colors group-hover:text-jungle-green">{name}</h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-text sm:mt-2 sm:text-[15px]">{summary}</p>
        <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row sm:gap-3 sm:pt-6">
          <WhatsAppButton
            text="Ask"
            message={`Hello Sucre Bushworks, I would like to ask about this camping gear: ${name}`}
            variant="primary"
            className="h-11 w-full px-4 text-[15px] sm:flex-1"
          />
          <button
            onClick={handleAdd}
            aria-label={`Add ${name} to the basket`}
            className="inline-flex h-11 w-full items-center sm:flex-1 justify-center gap-1.5 rounded-full border border-jungle-green/30 px-4 text-sm font-semibold text-jungle-green transition-colors hover:bg-jungle-green hover:text-surface-light"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Basket
          </button>
        </div>
      </div>
    </div>
  );
}
