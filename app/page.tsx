import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/cards/ProductCard";
import { HeroSearch } from "@/components/ui/HeroSearch";

import { campsites } from "@/lib/data/campsites";
import { gear, GEAR_CATEGORIES } from "@/lib/data/gear";
import { trips } from "@/lib/data/trips";
import { blogPosts } from "@/lib/data/blog";

const wrap = "mx-auto w-full max-w-7xl px-4 md:px-8";
const slugOf = (name: string) => name.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");

const categoryImages: Record<string, string> = {
  "Tents & Shelter": "/images/categories/tents-shelter.jpg",
  "Sleeping Gear": "/images/categories/sleeping-gear.jpg",
  "Cooking Gear": "/images/categories/cooking-gear.jpg",
  "Lighting & Power": "/images/categories/lighting-power.jpg",
  "Bags & Storage": "/images/categories/bags-storage.jpg",
  "Safety & Survival": "/images/categories/safety-survival.jpg",
  "Camp Furniture": "/images/categories/camp-furniture.jpg",
  "Water & Hydration": "/images/categories/water-hydration.jpg",
};

const linkCls = "font-semibold text-jungle-green underline decoration-campfire-gold decoration-2 underline-offset-[6px] hover:text-moss-green";

export default function Home() {
  const regions = Array.from(new Set(campsites.map((c) => c.region || "Other")));
  const [featuredCamp, ...otherCamps] = campsites.slice(0, 4);
  const nextTrip = trips[0];
  const [featuredPost, ...otherPosts] = blogPosts.slice(0, 3);
  const categories = GEAR_CATEGORIES.filter((c) => categoryImages[c]);

  return (
    <div className="flex w-full flex-col">
      {/* Hero */}
      <section className="bg-surface-light">
        <div className={`${wrap} grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-20`}>
          <div>
            <p className="mb-5 text-lg font-semibold text-ember">Camping in Kenya, planned with you</p>
            <h1 className="display text-[clamp(3.5rem,9vw,7.5rem)] text-forest-black">
              Fun in the <em className="text-ember">wild</em>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-text md:text-xl">
              Camping gear, campsites from the Rift Valley to Mount Kenya, and guided trips. Tell us what you have in mind on WhatsApp and we will plan it together.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/campsites" size="lg">Find a campsite</Button>
              <Button href="/shop" size="lg" variant="outline">Browse gear</Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-soft-sage sm:aspect-[5/5] lg:aspect-[4/5]">
              <SafeImage
                src="/images/hero/fun-in-the-wild.jpg"
                alt="A canvas tent glowing at golden hour on the Kenyan plains"
                fallbackName="Sucre Bushworks"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <Link
              href={`/trips/${nextTrip.slug}`}
              className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-jungle-green p-5 text-surface-light shadow-card-hover transition-colors hover:bg-forest-black sm:left-auto sm:right-8 sm:max-w-xs md:p-6"
            >
              <span className="text-sm font-medium text-surface-light/70">Guided trip</span>
              <span className="mt-1 block font-serif text-2xl leading-tight">{nextTrip.title}</span>
              <span className="mt-2 block text-[15px] text-surface-light/80">{nextTrip.durationLabel} · {nextTrip.difficulty}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Search band */}
      <section className="mt-10 bg-forest-black py-10 md:mt-16 md:py-14" aria-label="Find a trip">
        <div className={`${wrap} grid items-center gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12`}>
          <h2 className="display text-3xl text-surface-light md:text-4xl">Where to next?</h2>
          <HeroSearch regions={regions} />
        </div>
      </section>

      {/* Three ways in */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionHeader title="Start with what you need" description="Most people begin with a place to sleep. Pick a way in and we will take it from there." />
          <div className="grid gap-6 lg:grid-cols-12 lg:grid-rows-2">
            {[
              { href: "/campsites", title: "Campsites", text: `${campsites.length} places across Kenya, with notes on who each one suits.`, img: "/images/hero/campsites.jpg", cls: "lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[640px]" },
              { href: "/shop", title: "Camping gear", text: "Tents, sleeping bags, cooking kits and the small things you forget.", img: "/images/hero/shop-gear.jpg", cls: "lg:col-span-5 min-h-[300px]" },
              { href: "/trips", title: "Guided trips", text: "Planned routes with someone who knows the ground.", img: "/images/hero/guided-trips.jpg", cls: "lg:col-span-5 min-h-[300px]" },
            ].map((p) => (
              <Link key={p.href} href={p.href} className={`group relative flex overflow-hidden rounded-[2rem] bg-forest-black ${p.cls}`}>
                <SafeImage src={p.img} alt="" fallbackName={p.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-black/85 via-forest-black/20 to-transparent" />
                <div className="relative mt-auto p-7 md:p-10">
                  <h3 className="font-serif text-3xl text-surface-light md:text-4xl">{p.title}</h3>
                  <p className="mt-2 max-w-sm text-base leading-relaxed text-surface-light/85">{p.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gear by need + featured */}
      <section className="bg-warm-sand py-20 md:py-28">
        <div className={wrap}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <SectionHeader title="Gear for a night out" description="Start from the job you need done, not a catalogue." className="md:mb-8" />
              <Link href="/shop" className={linkCls}>See all gear</Link>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {categories.map((name) => (
                <li key={name}>
                  <Link href={`/shop?category=${slugOf(name)}`} className="group flex min-h-20 items-center gap-4 border-b border-black/10 py-3">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-soft-sage">
                      <SafeImage src={categoryImages[name]} alt="" fallbackName={name} fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="font-serif text-xl text-text-dark group-hover:text-jungle-green group-hover:underline group-hover:decoration-campfire-gold group-hover:decoration-2 group-hover:underline-offset-4">{name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20 md:mt-28">
            <h3 className="display mb-10 text-3xl md:text-4xl">Picked for Kenyan conditions</h3>
            <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-8 [&::-webkit-scrollbar]:hidden [&>*]:w-[72%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
              {gear.slice(0, 3).map((item) => (
                <ProductCard key={item.id} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campsites */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionHeader title="Campsites worth the drive" description="From the Rift Valley to Mount Kenya." />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Link href={`/campsites/${featuredCamp.slug}`} className="group lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-soft-sage">
                <SafeImage src={featuredCamp.image} alt={featuredCamp.name} fallbackName={featuredCamp.name} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <h3 className="mt-6 font-serif text-3xl text-text-dark group-hover:text-jungle-green md:text-4xl">{featuredCamp.name}</h3>
              <p className="mt-1 text-base font-semibold text-ember">{featuredCamp.region} · {featuredCamp.environmentType}</p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-text">{featuredCamp.summary}</p>
            </Link>
            <div className="flex flex-col lg:col-span-5">
              {otherCamps.map((c) => (
                <Link key={c.id} href={`/campsites/${c.slug}`} className="group grid grid-cols-[112px_1fr] gap-5 border-b border-black/10 py-6 first:pt-0 sm:grid-cols-[140px_1fr]">
                  <span className="relative aspect-square overflow-hidden rounded-2xl bg-soft-sage">
                    <SafeImage src={c.image} alt="" fallbackName={c.name} fill sizes="140px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight text-text-dark group-hover:text-jungle-green">{c.name}</span>
                    <span className="mt-1 block text-[15px] font-semibold text-ember">{c.region}</span>
                    <span className="mt-2 line-clamp-2 block text-[15px] leading-relaxed text-muted-text">{c.summary}</span>
                  </span>
                </Link>
              ))}
              <Link href="/campsites" className={`${linkCls} mt-8 self-start`}>See all {campsites.length} campsites</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guided trips */}
      <section className="bg-forest-black py-20 text-surface-light md:py-28">
        <div className={wrap}>
          <SectionHeader invert title="Go with a guide" description="Planned routes, led by people who know the ground." />
          <ul>
            {trips.slice(0, 4).map((t) => (
              <li key={t.id}>
                <Link href={`/trips/${t.slug}`} className="group grid items-center gap-5 border-t border-white/15 py-7 sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr_auto] md:gap-10">
                  <span className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-jungle-green">
                    <SafeImage src={t.image} alt="" fallbackName={t.title} fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span>
                    <span className="block font-serif text-2xl text-surface-light group-hover:text-campfire-gold md:text-3xl">{t.title}</span>
                    <span className="mt-2 line-clamp-2 block max-w-xl text-base leading-relaxed text-surface-light/70">{t.summary}</span>
                  </span>
                  <span className="text-base font-semibold text-surface-light/85 md:text-right">
                    {t.durationLabel}
                    <span className="block font-normal text-surface-light/60">{t.difficulty}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/trips" className="mt-6 inline-block font-semibold text-campfire-gold underline decoration-2 underline-offset-[6px] hover:text-surface-light">See all guided trips</Link>
        </div>
      </section>

      {/* Journal */}
      <section className="py-20 md:py-28">
        <div className={wrap}>
          <SectionHeader title="From the journal" description="Read up before your next trip." />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Link href={`/blog/${featuredPost.slug}`} className="group lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-soft-sage">
                <SafeImage src={featuredPost.image} alt="" fallbackName={featuredPost.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-6 text-base font-semibold text-ember">{featuredPost.category} · {featuredPost.readTime}</p>
              <h3 className="mt-1 font-serif text-3xl text-text-dark group-hover:text-jungle-green md:text-4xl">{featuredPost.title}</h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-text">{featuredPost.excerpt}</p>
            </Link>
            <div className="flex flex-col lg:col-span-5">
              {otherPosts.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group border-b border-black/10 py-7 first:pt-0">
                  <p className="text-base font-semibold text-ember">{p.category} · {p.readTime}</p>
                  <h3 className="mt-1 font-serif text-2xl text-text-dark group-hover:text-jungle-green md:text-3xl">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted-text">{p.excerpt}</p>
                </Link>
              ))}
              <Link href="/blog" className={`${linkCls} mt-8 self-start`}>Read the journal</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-warm-sand py-20 md:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
          <SectionHeader title="How planning works" description="No checkout, no card details on this site. You send us a message and we sort the rest out together." className="md:mb-0" />
          <dl className="divide-y divide-black/10 border-y border-black/10">
            {[
              ["Look around.", "Browse campsites, guided trips and gear."],
              ["Fill your basket.", "Add whatever you like. Nothing is charged."],
              ["Send it on WhatsApp.", "Your list goes to us as one message."],
              ["We plan it with you.", "We confirm availability, details and costs, then you go camping."],
            ].map(([lead, rest]) => (
              <div key={lead} className="grid gap-1 py-6 sm:grid-cols-[220px_1fr] sm:gap-8">
                <dt className="font-serif text-2xl text-text-dark">{lead}</dt>
                <dd className="text-lg leading-relaxed text-muted-text">{rest}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-jungle-green px-6 py-16 text-center text-surface-light md:py-24">
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">Ready for your next wild escape?</h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-surface-light/80">Tell us where you are thinking of and how many of you are going.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton text="Chat on WhatsApp" message="Hello Sucre Bushworks, I'm ready to plan my escape!" size="lg" className="h-14 text-lg" />
            <Button size="lg" variant="outline" className="border-surface-light/60 text-surface-light hover:bg-surface-light/10" href="/shop">Browse gear</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
