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
    <div className="group flex h-full flex-col rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-card-hover">
      <Link href={`/shop/${slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-soft-sage">
        <SafeImage
          src={image}
          alt={name}
          fallbackName={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-surface-light/95 px-3 py-1 text-xs font-semibold text-text-dark">
          {category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
        <Link href={`/shop/${slug}`}>
          <h3 className="line-clamp-1 font-serif text-2xl text-text-dark transition-colors group-hover:text-jungle-green">{name}</h3>
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-[15px] leading-relaxed text-muted-text">{summary}</p>
        <div className="mt-6 flex gap-3">
          <WhatsAppButton
            text="Ask"
            message={`Hello Sucre Bushworks, I would like to ask about this camping gear: ${name}`}
            variant="primary"
            className="h-11 flex-1 px-4 text-[15px]"
          />
          <button
            onClick={handleAdd}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-jungle-green/30 px-4 text-sm font-semibold text-jungle-green transition-colors hover:bg-jungle-green hover:text-surface-light"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Basket
          </button>
        </div>
      </div>
    </div>
  );
}
