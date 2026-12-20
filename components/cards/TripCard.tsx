"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { Clock, Map, Plus } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useInquiry } from "@/lib/context/InquiryContext";

interface TripCardProps {
  id: string;
  slug: string;
  name: string;
  duration: string;
  difficulty: string;
  image: string;
  destinationType: string;
}

export function TripCard({ id, slug, name, duration, difficulty, image, destinationType }: TripCardProps) {
  const { addItem } = useInquiry();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id, type: "trip", name, image });
  };

  return (
    <div className="group flex h-full flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-card-hover">
      <Link href={`/trips/${slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-soft-sage">
        <SafeImage
          src={image}
          alt={name}
          fallbackName={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-surface-light/95 px-3 py-1 text-[11px] font-semibold text-text-dark">
          {difficulty}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <Link href={`/trips/${slug}`}>
          <h3 className="font-serif text-2xl text-text-dark transition-colors group-hover:text-jungle-green">{name}</h3>
        </Link>
        <ul className="mt-3 flex flex-1 flex-wrap items-start gap-x-4 gap-y-1 text-sm text-muted-text">
          <li className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-outline" aria-hidden="true" /> {duration}
          </li>
          <li className="flex items-center gap-1.5">
            <Map className="h-4 w-4 text-outline" aria-hidden="true" /> {destinationType}
          </li>
        </ul>
        <div className="mt-5 flex gap-2">
          <WhatsAppButton
            text="Book"
            message={`Hello Sucre Bushworks, I would like to ask about this guided experience: ${name}.`}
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
