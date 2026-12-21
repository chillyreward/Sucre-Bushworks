import { PageHero } from "@/components/ui/PageHero";
import { CampsiteCard } from "@/components/cards/CampsiteCard";
import { campsites } from "@/lib/data/campsites";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterPills } from "@/components/ui/FilterPills";
import Link from "next/link";
import { Suspense } from "react";

// Server Component
export const dynamic = "force-dynamic";

export default async function CampsitesPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; query?: string }>;
}) {
  try {
    const resolvedSearchParams = (await searchParams) || {};
    const activeRegion = resolvedSearchParams.region;
    const searchQuery = resolvedSearchParams.query?.toString().toLowerCase();
    
    const regions = campsites ? Array.from(new Set(campsites.map(c => c.region || "Other"))) : [];

    let filteredCampsites = activeRegion && activeRegion !== "All Regions"
      ? campsites.filter(c => c.region === activeRegion)
      : campsites;

    if (searchQuery) {
      filteredCampsites = filteredCampsites.filter(
        (c) => 
          c.name.toLowerCase().includes(searchQuery) || 
          c.summary.toLowerCase().includes(searchQuery) ||
          c.overview.toLowerCase().includes(searchQuery) ||
          c.region.toLowerCase().includes(searchQuery)
      );
    }

    return (
      <div className="flex flex-col w-full bg-surface-light min-h-screen pb-24">
        <PageHero 
          title="Campsites across Kenya" 
          description="From the shores of Naivasha to the slopes of Mt. Kenya, find your perfect spot."
          backgroundImage="/images/hero/campsites.jpg"
        />
        
        <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-10 space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <Suspense fallback={<div className="h-12 w-full animate-pulse rounded-2xl bg-white md:max-w-md" />}>
                <SearchBar placeholder="Search campsites" className="w-full md:max-w-md" />
              </Suspense>
              <p className="text-base text-muted-text">
                {filteredCampsites.length} {filteredCampsites.length === 1 ? "campsite" : "campsites"}
              </p>
            </div>
            <FilterPills
              label="Regions"
              items={[
                { label: "All regions", href: "/campsites", active: !activeRegion || activeRegion === "All Regions" },
                ...regions.map((r) => ({ label: r, href: `/campsites?region=${encodeURIComponent(r)}`, active: activeRegion === r })),
              ]}
            />
          </div>

          {filteredCampsites.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
              {filteredCampsites.map((campsite) => (
                <CampsiteCard key={campsite.id} {...campsite} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-soft-sage bg-white p-12 text-center">
              <h3 className="mb-4 font-serif text-3xl text-text-dark">No campsites found</h3>
              <p className="mb-8 text-lg text-muted-text">Try a different search or region.</p>
              <Link href="/campsites" className="inline-flex h-12 items-center rounded-full bg-jungle-green px-8 font-semibold text-surface-light">Show all campsites</Link>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error in CampsitesPage:", error);
    // In production, this will be caught by the error.tsx boundary
    // But we throw it here to ensure the boundary is triggered
    throw error;
  }
}
