"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { MapPin, Plus, TreePine, ShieldCheck } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useInquiry } from "@/lib/context/InquiryContext";

interface CampsiteCardProps {
  id: string;
  slug: string;
  name: string;
  region: string;
  environmentType: string;
  image: string;
  tags: string[];
  guideAvailable?: boolean;
}

export function CampsiteCard({ id, slug, name, region, environmentType, image, tags, guideAvailable = true }: CampsiteCardProps) {
  const { addItem } = useInquiry();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id, type: "campsite", name, image });
  };

  return (
    <div className="group flex h-full flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-card-hover">
      <Link href={`/campsites/${slug}`} className="relative block aspect-[5/4] overflow-hidden rounded-2xl bg-soft-sage">
        <SafeImage
          src={image}
          alt={name}
          fallbackName={name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-surface-light/95 px-3 py-1 text-[11px] font-semibold text-text-dark">
              {tag}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <Link href={`/campsites/${slug}`}>
          <h3 className="font-serif text-2xl text-text-dark transition-colors group-hover:text-jungle-green">{name}</h3>
        </Link>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-text">
          <MapPin className="h-4 w-4 text-outline" aria-hidden="true" />
          {region}
        </p>
        <ul className="mt-3 flex flex-1 flex-wrap items-start gap-x-4 gap-y-1 text-sm text-text-dark">
          {guideAvailable && (
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-moss-green" aria-hidden="true" /> Guide available
            </li>
          )}
          <li className="flex items-center gap-1.5">
            <TreePine className="h-4 w-4 text-moss-green" aria-hidden="true" /> {environmentType}
          </li>
        </ul>
        <div className="mt-5 flex gap-2">
          <WhatsAppButton
            text="Ask"
            message={`Hello Sucre Bushworks, I would like to ask about this campsite: ${name}.`}
            variant="primary"
            className="h-10 flex-1 px-4 text-sm"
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
