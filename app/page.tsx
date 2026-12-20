import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CampsiteCard } from "@/components/cards/CampsiteCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { TripCard } from "@/components/cards/TripCard";
import { HowItWorksStepCard } from "@/components/cards/HowItWorksStepCard";
import { HeroSearch } from "@/components/ui/HeroSearch";
import { Map, ShieldCheck, Compass, MessageCircle, ArrowUpRight } from "lucide-react";

// Data imports
import { campsites } from "@/lib/data/campsites";
import { gear } from "@/lib/data/gear";
import { trips } from "@/lib/data/trips";
import { blogPosts } from "@/lib/data/blog";

const gearCategories = [
  { name: "Tents & Shelter", image: "/images/categories/tents-shelter.jpg", slug: "tents" },
  { name: "Sleeping Gear", image: "/images/categories/sleeping-gear.jpg", slug: "sleeping" },
  { name: "Cooking Gear", image: "/images/categories/cooking-gear.jpg", slug: "cooking" },
  { name: "Lighting & Power", image: "/images/categories/lighting-power.jpg", slug: "lighting" },
  { name: "Bags & Storage", image: "/images/categories/bags-storage.jpg", slug: "bags" },
  { name: "Safety & Survival", image: "/images/categories/safety-survival.jpg", slug: "safety" },
  { name: "Camp Furniture", image: "/images/categories/camp-furniture.jpg", slug: "furniture" },
  { name: "Water & Hydration", image: "/images/categories/water-hydration.jpg", slug: "hydration" },
];

const wrap = "mx-auto w-full max-w-7xl px-4 md:px-8";

function SectionRow({
  eyebrow,
  title,
  description,
  href,
  hrefLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  hrefLabel: string;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} className="mb-0 md:mb-0" />
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-jungle-green/25 px-5 py-2.5 text-sm font-semibold text-jungle-green transition-colors hover:bg-jungle-green hover:text-surface-light md:self-auto"
      >
        {hrefLabel}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function Home() {
  const regions = Array.from(new Set(campsites.map((c) => c.region || "Other")));

  return (
    <div className="flex w-full flex-col">
      {/* 1. Hero */}
      <section className="relative -mt-[76px] flex min-h-[min(900px,100svh)] w-full flex-col justify-end overflow-hidden bg-forest-black">
        <SafeImage
          src="/images/hero/fun-in-the-wild.jpg"
          alt="A tent glowing at golden hour in the Kenyan wilderness"
          fallbackName="Sucre Bushworks"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-black/90 via-forest-black/30 to-forest-black/30" />

        <div className={`${wrap} relative z-10 pb-10 pt-40 md:pb-14`}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-campfire-gold">
            Gear · Campsites · Guided trips · Kenya
          </p>
          <h1 className="display max-w-4xl text-[clamp(3.25rem,9vw,7rem)] text-surface-light">
            Fun in the <span className="text-campfire-gold">wild</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-surface-light/85 md:text-lg">
            Premium camping gear, scenic Kenyan campsites and guided outdoor experiences, planned with you on WhatsApp.
          </p>
          <div className="mt-8 md:mt-10">
            <HeroSearch regions={regions} />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-black/5 bg-surface-light">
        <ul className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4`}>
          {[
            { icon: Map, label: "Kenya-focused" },
            { icon: ShieldCheck, label: "Beginner friendly" },
            { icon: Compass, label: "Guided experiences" },
            { icon: MessageCircle, label: "WhatsApp planning" },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm font-semibold text-text-dark">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jungle-green text-campfire-gold">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Categories */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionRow
            eyebrow="Shop"
            title="Everything for a night out"
            description="Find the gear you need for a comfortable stay in the wild."
            href="/shop"
            hrefLabel="Shop all gear"
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {gearCategories.map((cat) => (
              <Link
                href={`/shop?category=${cat.slug}`}
                key={cat.slug}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-soft-sage"
              >
                <SafeImage
                  src={cat.image}
                  alt=""
                  fallbackName={cat.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 rounded-full bg-surface-light/95 px-4 py-2 text-sm font-semibold text-text-dark">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured gear */}
      <section className="bg-warm-sand py-20 md:py-28">
        <div className={wrap}>
          <SectionRow
            eyebrow="Featured gear"
            title="Picked for Kenyan conditions"
            description="Top-rated equipment, curated by people who camp here."
            href="/shop"
            hrefLabel="View all gear"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gear.slice(0, 4).map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Campsites */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionRow
            eyebrow="Campsites"
            title="Kenya's best campsites"
            description="Handpicked locations from the Rift Valley to Mount Kenya."
            href="/campsites"
            hrefLabel="View all campsites"
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {campsites.slice(0, 3).map((camp) => (
              <CampsiteCard key={camp.id} {...camp} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Guided trips (dark) */}
      <section className="bg-forest-black py-20 text-surface-light md:py-28">
        <div className={wrap}>
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-campfire-gold">Guided trips</p>
              <h2 className="display text-4xl md:text-5xl lg:text-6xl">Go with a guide</h2>
              <p className="mt-4 max-w-xl text-base text-surface-light/70 md:text-lg">
                Fully planned adventures led by people who know the ground.
              </p>
            </div>
            <Link
              href="/trips"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-surface-light hover:text-forest-black md:self-auto"
            >
              Browse all trips
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trips.slice(0, 4).map((trip) => (
              <TripCard key={trip.id} {...trip} name={trip.title} duration={trip.durationLabel} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Journal */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionRow
            eyebrow="Journal"
            title="Outdoor tips and guides"
            description="Read up before your next trip."
            href="/blog"
            hrefLabel="All articles"
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                key={post.id}
                className="group flex flex-col rounded-3xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-soft-sage">
                  <SafeImage
                    src={post.image}
                    alt=""
                    fallbackName={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-warm-gold">{post.category}</span>
                  <h3 className="mt-2 font-serif text-2xl text-text-dark transition-colors group-hover:text-jungle-green">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-text">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-jungle-green">
                    Read more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How it works */}
      <section className="bg-warm-sand py-20 md:py-28">
        <div className={wrap}>
          <SectionHeader eyebrow="How it works" title="Four steps to the bush" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <HowItWorksStepCard number="01" title="Explore" description="Browse curated campsites and guided trips across Kenya." />
            <HowItWorksStepCard number="02" title="Add to basket" description="Add the gear or experiences you like to your inquiry basket." />
            <HowItWorksStepCard number="03" title="Send inquiry" description="Send your selection to us directly on WhatsApp." />
            <HowItWorksStepCard number="04" title="Plan and enjoy" description="We finalise the details together, then you enjoy the wild." />
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="px-3 pb-3 pt-3 md:px-6 md:pb-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-forest-black px-6 py-20 text-center text-surface-light md:py-28">
          <div className="absolute inset-0 opacity-30">
            <SafeImage src="/images/hero/campsites.jpg" alt="" fallbackName="" fill className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-black via-forest-black/60 to-forest-black/40" />
          <div className="relative z-10">
            <h2 className="display text-4xl md:text-6xl">Ready for your next wild escape?</h2>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                text="Chat on WhatsApp"
                message="Hello Sucre Bushworks, I'm ready to plan my escape!"
                size="lg"
                className="h-12 text-base"
              />
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-surface-light/60 text-base text-surface-light hover:bg-surface-light/10"
                href="/shop"
              >
                Browse gear
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
