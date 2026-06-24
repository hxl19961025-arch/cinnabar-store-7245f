"use client";

import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { GalleryCarousel } from "@/components/home/GalleryCarousel";

export default function HomePage() {
  const featured = products
    .filter((p) => p.pricing.usdDomestic !== null)
    .slice(0, 4);

  const categories = [
    { key: "手串", en: "Bracelets", desc: "Wearable mantras of protection and fortune", icon: "\u25CE" },
    { key: "吊坠", en: "Pendants", desc: "Symbols of faith carved in cinnabar stone", icon: "\u25C6" },
    { key: "手镯", en: "Bangles", desc: "Engraved with ancient wisdom, worn with grace", icon: "\u25CB" },
    { key: "项链", en: "Necklaces", desc: "Elegance that rests close to the heart", icon: "\u25C7" },
  ];

  const materials = [
    {
      name: "Imperial Sand",

      color: "#A0524A",
      description:
        "The rarest variety \u2014 deep vermilion hue with an almost metallic luster. Prized since the Tang Dynasty for imperial tributes.",
      features: "Vibrant color \u00B7 Crystal purity \u00B7 Highest grade",
    },
    {
      name: "Red Sand",
      color: "#B87068",
      description:
        "Classic cinnabar with a velvety matte finish. Fine-grained texture without mineral flash \u2014 the most traditional form.",
      features: "Matte finish \u00B7 Fine texture \u00B7 Traditional",
    },
    {
      name: "Purple-Gold Sand",
      color: "#6B4E6B",
      description:
        "Distinguished by natural mineral sparkles like a starry sky. A purple-red hue caused by trace elements \u2014 unique and mesmerizing.",
      features: "Mineral sparkle \u00B7 Star-like effect \u00B7 Distinctive hue",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] md:h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero-cinnabar.png"
            alt="Cinnabar necklace"
            fill
            className="object-cover object-[center_35%] sm:object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent md:via-ink/40" />
        </div>

        <div className="relative z-10 w-full pb-10 md:pb-24 px-4 md:px-16 max-w-7xl mx-auto">
          <div className="max-w-xl space-y-4 md:space-y-6 animate-fade-up">
            <p className="text-gold-light/60 font-serif-sc tracking-[0.35em] text-[10px] md:text-sm uppercase">
              Cinnabar &amp; Soul
            </p>
            <h1 className="font-serif-sc font-light text-3xl md:text-6xl leading-tight tracking-wide text-cream">
              Timeless in Stone
              <br />
              <span className="text-gold-light/80 italic font-normal text-xl md:text-5xl">
                Earth&apos;s oldest vermilion
              </span>
            </h1>
            <p className="text-cream/50 text-xs md:text-base leading-relaxed max-w-xs md:max-w-md">
              Handcrafted cinnabar jewelry from Tongren, Guizhou
              &mdash; where earth&apos;s oldest vermilion meets quiet elegance.
            </p>
            <div className="flex gap-3 md:gap-4 pt-1 md:pt-2">
              <Button href="/products" variant="primary">Explore</Button>
              <Button href="#story" variant="outline">Our Story</Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 right-6 md:right-16 z-10 flex flex-col items-center gap-2 opacity-40">
          <span className="text-cream/30 text-[10px] tracking-[0.3em]">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/30 to-transparent" />
        </div>
      </section>

      {/* Brand Story */}
      <section id="story" className="py-16 md:py-32 px-4 md:px-6 bg-ink-light">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-24 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden order-2 md:order-1">
            <Image
              src="/brand-visual.jpg"
              alt="Cinnabar & Soul brand visual"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
          </div>

          <div className="space-y-5 md:space-y-8 order-1 md:order-2">
            <div>
              <p className="text-gold/60 font-serif-sc tracking-[0.3em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
                Brand Story
              </p>
              <h2 className="font-serif-sc font-bold text-2xl md:text-4xl text-cream leading-tight">
                Born from the Earth
                <br />
                <span className="text-gold-light/70 italic font-normal text-lg md:text-3xl">
                  Shaped by tradition
                </span>
              </h2>
            </div>

            <div className="space-y-3 md:space-y-5 text-stone text-xs md:text-sm leading-relaxed">
              <p>
                Cinnabar &amp; Soul was born in Tongren, Guizhou &mdash; China&apos;s
                legendary cinnabar capital, where vermilion veins run through mountains
                that have yielded the world&apos;s finest cinnabar for over two millennia.
              </p>
              <p>
                We believe jewelry should carry meaning beyond adornment. Every piece
                we create is forged from stone that has absorbed centuries of earth&apos;s
                memory, shaped by artisans who understand that true beauty lies in
                restraint &mdash; the quiet elegance of natural material, the weight of
                tradition worn lightly.
              </p>
              <p>
                Our collection bridges ancient Chinese craftsmanship with modern
                sensibility. No excess. No noise. Just the deep, warm vermilion of
                cinnabar, set against skin &mdash; a talisman of protection, a whisper
                of fortune, a piece of the earth made personal.
              </p>
            </div>

            <div className="flex items-center gap-4 md:gap-6 pt-1 md:pt-2">
              <div className="text-center">
                <p className="text-xl md:text-2xl font-bold text-gold font-mono">2000+</p>
                <p className="text-[10px] md:text-xs text-stone/50 mt-1">Years of Heritage</p>
              </div>
              <div className="w-px h-8 md:h-10 bg-gold/10" />
              <div className="text-center">
                <p className="text-xl md:text-2xl font-bold text-gold font-mono">18</p>
                <p className="text-[10px] md:text-xs text-stone/50 mt-1">Curated Pieces</p>
              </div>
              <div className="w-px h-8 md:h-10 bg-gold/10" />
              <div className="text-center">
                <p className="text-xl md:text-2xl font-bold text-gold font-mono">3</p>
                <p className="text-[10px] md:text-xs text-stone/50 mt-1">Cinnabar Grades</p>
              </div>
            </div>

            <Button href="/about" variant="gold">Read Full Story</Button>
          </div>
        </div>
      </section>

      {/* Gallery Carousel */}
      <GalleryCarousel />

      {/* Categories */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            label="Categories"
            title="Find Your Piece"
            subtitle="Every creation is rooted in Chinese tradition, crafted for the modern world."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-10 md:mt-16">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.key).length;
              return (
                <Link
                  key={cat.key}
                  href={`/products?category=${cat.key}`}
                  className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/20 transition-all duration-500 overflow-hidden"
                  data-cursor-hover
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cinnabar/5 via-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 space-y-4">
                    <span className="text-4xl opacity-50 group-hover:opacity-100 transition-opacity">
                      {cat.icon}
                    </span>
                    <h3 className="font-serif-sc text-xl font-bold text-cream group-hover:text-gold transition-colors">
                      {cat.en}
                    </h3>
                    <p className="text-stone text-sm leading-relaxed">{cat.desc}</p>
                    <p className="text-xs text-stone/50">{count} piece{count > 1 ? "s" : ""}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            label="Featured"
            title="Signature Pieces"
            subtitle="Our most sought-after creations, each with a story to tell."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-10 md:mt-16">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/products" variant="outline">View All Collections</Button>
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            label="Materials"
            title="Three Grades of Cinnabar"
            subtitle="Understanding the differences between our cinnabar varieties."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-10 md:mt-16">
            {materials.map((mat) => (
              <div
                key={mat.name}
                className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-cinnabar/20 transition-all duration-500"
                data-cursor-hover
              >
                <div
                  className="w-16 h-16 rounded-full mb-6 opacity-80 flex items-center justify-center text-white font-serif-sc text-lg"
                  style={{ backgroundColor: mat.color }}
                >
                  {mat.name.charAt(0)}
                </div>
                <h3 className="font-serif-sc text-xl font-bold text-cream mb-1">{mat.name}</h3>
                <p className="text-stone text-sm leading-relaxed mb-4">{mat.description}</p>
                <p className="text-xs text-stone/60 font-mono tracking-wide">{mat.features}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="space-y-8">
            <SectionTitle
              label="Origin"
              title="The Legendary Mines of Tongren"
              subtitle="Guizhou \u2014 The Cinnabar Capital"
              centered={false}
            />
            <div className="space-y-4 text-stone leading-relaxed">
              <p>
                Tongren, Guizhou &mdash; China&apos;s most renowned cinnabar mining
                region with over 2,000 years of documented history. The mines here
                produce cinnabar of exceptional quality: vibrant color, massive crystal
                structures, and remarkable purity.
              </p>
              <p>
                Every piece of Cinnabar &amp; Soul jewelry begins its journey in these
                ancient mountains, where master craftspeople transform raw mineral into
                wearable art infused with meaning.
              </p>
            </div>
            <Button href="/about" variant="gold">Discover Our Story</Button>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-cinnabar-dark via-cinnabar to-gold-dark flex items-center justify-center">
            <div className="absolute inset-0 bg-black/30" />
            <div className="relative text-center text-cream space-y-6 p-12">
              <span className="text-9xl opacity-40">{"\u26F0"}</span>
              <p className="font-serif-sc text-4xl font-black">Tongren</p>
              <p className="text-cream/50 text-sm tracking-widest">GUIZHOU &middot; CHINA</p>
              <div className="gold-divider w-16 mx-auto" />
              <p className="text-cream/60 text-sm">Home of the world&apos;s finest cinnabar for over two millennia</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-4 md:px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cinnabar-dark/20 via-transparent to-gold-dark/20" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-5 md:space-y-8">
          <h2 className="font-serif-sc font-black text-2xl md:text-5xl text-cream leading-tight">
            Carry a Piece of{" "}
            <span className="text-gradient-gold">Ancient China</span>
          </h2>
          <p className="text-stone text-sm md:text-lg leading-relaxed">
            Each piece is a bridge between past and present &mdash; protection,
            fortune, and beauty forged in cinnabar stone.
          </p>
          <Button href="/products" variant="primary">Shop the Collection</Button>
        </div>
      </section>
    </>
  );
}
