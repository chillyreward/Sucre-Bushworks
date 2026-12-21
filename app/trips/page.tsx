import { PageHero } from "@/components/ui/PageHero";
import { TripCard } from "@/components/cards/TripCard";
import { FilterPills } from "@/components/ui/FilterPills";
import { trips } from "@/lib/data/trips";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SearchBar } from "@/components/ui/SearchBar";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import Link from "next/link";
import { Suspense } from "react";

export default async function TripsPage({
  searchParams,
}: {
  searchParams: Promise<{ difficulty?: string; query?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const activeDifficulty = resolvedSearchParams.difficulty;
  const searchQuery = resolvedSearchParams.query?.toLowerCase();

  let filteredTrips = activeDifficulty && activeDifficulty !== "All"
    ? trips.filter(t => t.difficulty === activeDifficulty)
    : trips;

  if (searchQuery) {
    filteredTrips = filteredTrips.filter(
      (t) => 
        t.title.toLowerCase().includes(searchQuery) || 
        t.summary.toLowerCase().includes(searchQuery) ||
        t.destinationType.toLowerCase().includes(searchQuery)
    );
  }

  return (
    <div className="flex flex-col w-full bg-surface-light min-h-screen pb-24">
      <PageHero 
        title="Guided trips" 
        description="Planned routes into some of Kenya's best country, led by people who know it."
        backgroundImage="/images/hero/guided-trips.jpg"
      />
      
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="mb-10 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Suspense fallback={<div className="h-12 w-full animate-pulse rounded-2xl bg-white md:max-w-md" />}>
              <SearchBar placeholder="Search trips" className="w-full md:max-w-md" />
            </Suspense>
            <p className="text-base text-muted-text">{filteredTrips.length} {filteredTrips.length === 1 ? "trip" : "trips"}</p>
          </div>
          <FilterPills
            label="Difficulty"
            items={["All", "Easy", "Moderate", "Challenging"].map((d) => ({
              label: d === "All" ? "Any difficulty" : d,
              href: d === "All" ? "/trips" : `/trips?difficulty=${d}`,
              active: (!activeDifficulty && d === "All") || activeDifficulty === d,
            }))}
          />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {filteredTrips.map((trip) => (
            <TripCard key={trip.id} {...trip} name={trip.title} duration={trip.durationLabel} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-7xl px-4 md:px-8">
        <div className="bg-forest-black text-surface-light rounded-3xl p-10 md:p-16 text-center shadow-card-hover relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-jungle-green rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-campfire-gold rounded-full blur-3xl opacity-10 translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <SectionHeader
              invert
              title="Want a trip built around you?" 
              description="Tell us your dates, group size and what you enjoy, and we will plan around it."
              center
              className="mb-8"
            />
            <WhatsAppButton 
              text="Plan Custom Trip"
              message="Hello Sucre Bushworks, I would like to plan a custom guided camping trip."
              variant="outline"
              size="lg"
              className="border-surface-light text-surface-light hover:bg-surface-light/10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
