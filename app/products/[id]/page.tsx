"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { notFound } from "next/navigation";

const categoryGradients: Record<string, string> = {
  "手串": "from-cinnabar/40 via-cinnabar/15 to-gold/25",
  "吊坠": "from-cinnabar-dark/35 via-cinnabar/20 to-gold/15",
  "手镯": "from-gold/25 via-cinnabar/15 to-cinnabar/30",
  "项链": "from-cinnabar/25 via-gold/15 to-cinnabar/30",
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  if (!product) notFound();

  const p = product;
  const gradient = categoryGradients[p.category] || "from-cinnabar/30 to-gold/15";

  const handleAddToCart = () => {
    addItem({
      productId: p.id,
      name: p.name,
      nameEn: p.nameEn,
      price: p.pricing.rmb,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      window.dispatchEvent(new CustomEvent("open-cart"));
    }, 400);
  };

  return (
    <div className="min-h-screen pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone mb-10">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="text-stone/30">/</span>
          <Link href={`/products?category=${p.category}`} className="hover:text-gold transition-colors">
            {p.category}
          </Link>
          <span className="text-stone/30">/</span>
          <span className="text-cream/70 truncate max-w-[200px]">{p.nameEn}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl relative overflow-hidden border border-white/5 bg-ink-muted">
              {p.images.length > 0 && p.images[0] ? (
                <Image
                  src={p.images[0]}
                  alt={p.nameEn}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-white/[0.03]" />
                    <div className="absolute w-32 h-32 rounded-full bg-white/[0.02]" />
                  </div>
                  <span className="relative text-[12rem] text-cream/10 select-none">
                    {p.category === "\u624B\u4E32" ? "\u25CE" : p.category === "\u540A\u5760" ? "\u25C6" : p.category === "\u624B\u956F" ? "\u25CB" : "\u25C7"}
                  </span>
                </div>
              )}
              {p.subCategory && (
                <span className="absolute top-6 left-6 px-4 py-2 rounded-full bg-ink/60 backdrop-blur-sm text-sm text-cream/70 border border-white/10">
                  {p.subCategory}
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <p className="text-gold font-serif-sc tracking-[0.2em] text-sm uppercase mb-3">
                {p.subCategory || p.category}
              </p>
              <h1 className="font-serif-sc font-black text-3xl md:text-4xl text-cream leading-tight">
                {p.nameEn}
              </h1>
              <p className="text-stone mt-3 text-base font-serif-sc">{p.name}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <Price rmb={p.pricing.rmb} size="lg" />
              <span className="text-stone/50 text-sm">
                {p.pricing.usdDomestic ? `≈ $${p.pricing.usdDomestic}` : ""}
              </span>
            </div>

            <div className="gold-divider" />

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4">
              {p.weight && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <p className="text-xs text-stone mb-1">Weight</p>
                  <p className="text-cream font-medium">{p.weight}</p>
                </div>
              )}
              {p.size && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <p className="text-xs text-stone mb-1">Size</p>
                  <p className="text-cream font-medium">{p.size}</p>
                </div>
              )}
              {p.material && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <p className="text-xs text-stone mb-1">Material</p>
                  <p className="text-cream font-medium">{p.material}</p>
                </div>
              )}
              {p.origin && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <p className="text-xs text-stone mb-1">Origin</p>
                  <p className="text-cream font-medium">{p.origin}</p>
                </div>
              )}
            </div>

            {/* Add to Cart */}
            <Button
              variant={added ? "gold" : "primary"}
              onClick={handleAddToCart}
              className="w-full py-4 text-base"
            >
              {added ? "Added! Opening Cart..." : "Add to Cart"}
            </Button>

            {/* Tags */}
            {p.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-cinnabar/10 text-cinnabar-light text-sm border border-cinnabar/10">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Material Details */}
        {p.materialDetail && (
          <div className="mt-16 p-8 rounded-2xl bg-white/[0.02] border border-white/5">
            <h2 className="font-serif-sc font-bold text-2xl text-cream mb-6">Material Quality</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <span className="px-3 py-1 rounded-full bg-cinnabar/20 text-cinnabar-light text-sm border border-cinnabar/20">
                  {p.materialDetail.type}
                </span>
                <ul className="space-y-2 mt-3">
                  {p.materialDetail.features.map((f, i) => (
                    <li key={i} className="text-stone flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              {p.materialDetail.alternativeType && (
                <div className="space-y-3">
                  <span className="px-3 py-1 rounded-full bg-ink-muted text-stone text-sm border border-white/10">
                    {p.materialDetail.alternativeType}
                  </span>
                  <ul className="space-y-2 mt-3">
                    {p.materialDetail.alternativeFeatures?.map((f, i) => (
                      <li key={i} className="text-stone flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone/40 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Description */}
        {p.description && (
          <div className="mt-8 p-8 rounded-2xl bg-white/[0.02] border border-white/5">
            <h2 className="font-serif-sc font-bold text-2xl text-cream mb-6">Story & Symbolism</h2>
            <div className="text-stone leading-relaxed space-y-3 text-sm md:text-base">
              {p.description.split("\n").map((line, i) =>
                line.trim() ? <p key={i}>{line}</p> : <br key={i} />
              )}
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-stone hover:text-gold transition-colors text-sm"
          >
            ← Back to Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
