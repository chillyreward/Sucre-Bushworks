import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/cards/ProductCard";
import { gear, GEAR_CATEGORIES } from "@/lib/data/gear";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterPills } from "@/components/ui/FilterPills";
import Link from "next/link";
import { Suspense } from "react";

// Server Component
export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; query?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const activeCategory = resolvedSearchParams.category;
  const searchQuery = resolvedSearchParams.query?.toLowerCase();
  
  let filteredGear = gear;

  if (activeCategory) {
    filteredGear = filteredGear.filter(
      (item) => item.category.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-") === activeCategory
    );
  }

  if (searchQuery) {
    filteredGear = filteredGear.filter(
      (item) => 
        item.name.toLowerCase().includes(searchQuery) || 
        item.summary.toLowerCase().includes(searchQuery) ||
        item.overview.toLowerCase().includes(searchQuery)
    );
  }

  return (
    <div className="flex flex-col w-full bg-surface-light min-h-screen pb-24">
      <PageHero 
        title="Gear for the Kenyan outdoors" 
        description="Tents, sleeping bags, cooking kits and packs, chosen for Kenyan conditions."
        backgroundImage="/images/hero/shop-gear.jpg"
      />
      
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="mb-10 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Suspense fallback={<div className="h-12 w-full animate-pulse rounded-2xl bg-white md:max-w-md" />}>
              <SearchBar placeholder="Search tents, bags, lanterns" className="w-full md:max-w-md" />
            </Suspense>
            <p className="text-base text-muted-text">{filteredGear.length} {filteredGear.length === 1 ? "item" : "items"}</p>
          </div>
          <FilterPills
            label="Categories"
            items={[
              { label: "All gear", href: "/shop", active: !activeCategory },
              ...GEAR_CATEGORIES.map((cat) => {
                const slug = cat.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");
                return { label: cat, href: `/shop?category=${slug}`, active: activeCategory === slug };
              }),
            ]}
          />
        </div>

        {filteredGear.length === 0 ? (
          <div className="rounded-3xl border border-soft-sage bg-white p-12 text-center">
            <h3 className="mb-4 font-serif text-3xl">No gear found</h3>
            <p className="text-lg text-muted-text">Try another search or category.</p>
            <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-jungle-green px-8 font-semibold text-surface-light">Show all gear</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 xl:grid-cols-3">
            {filteredGear.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
