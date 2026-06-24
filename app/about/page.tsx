"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      {/* Hero */}
      <section className="px-6 mb-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold font-serif-sc tracking-[0.3em] text-sm uppercase mb-4">
            Our Heritage
          </p>
          <h1 className="font-serif-sc font-black text-4xl md:text-6xl text-cream leading-tight">
            Born from the{" "}
            <span className="text-gradient-gold">Red Mountains</span> of Guizhou
          </h1>
          <div className="gold-divider w-24 mx-auto mt-8 mb-8" />
          <p className="text-stone text-lg leading-relaxed max-w-2xl mx-auto">
            For over two thousand years, the mountains of Tongren have yielded the
            world&apos;s finest cinnabar. We bring this ancient treasure to the modern world.
          </p>
        </div>
      </section>

      {/* Brand story */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto space-y-24">
          {/* Story 1 */}
          <div className="grid md:grid-cols-2 gap-12 items-center" id="origin">
            <div>
              <p className="text-gold font-serif-sc tracking-[0.2em] text-xs uppercase mb-3">Chapter I</p>
              <h2 className="font-serif-sc font-black text-2xl md:text-3xl text-cream mb-6">
                The Cinnabar Capital of the World
              </h2>
              <div className="space-y-4 text-stone leading-relaxed">
                <p>
                  Tongren, located in northeastern Guizhou Province, is recognized as
                  China&apos;s most famous and historically largest cinnabar producing region.
                  The cinnabar here is celebrated for its vibrant color, massive and
                  complete crystal structures, pure mineral composition, and minimal
                  impurities.
                </p>
                <p>
                  For over 2,000 years — from the Qin and Han dynasties through the Tang,
                  Song, Ming, and Qing — the mines of Tongren supplied cinnabar to emperors,
                  alchemists, and artisans. The legendary &quot;Cinnabar Road&quot; carried this
                  precious mineral across the Silk Road to Persia, India, and beyond.
                </p>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-cinnabar-dark via-cinnabar to-gold flex items-center justify-center">
              <div className="text-center text-cream space-y-4">
                <span className="text-8xl opacity-50">⛰️</span>
                <p className="font-serif-sc text-2xl font-bold">贵州铜仁</p>
                <p className="text-cream/50 text-xs tracking-widest">GUIZHOU · TONGREN</p>
              </div>
            </div>
          </div>

          {/* Story 2 */}
          <div className="grid md:grid-cols-2 gap-12 items-center" id="craft">
            <div className="order-2 md:order-1 aspect-square rounded-2xl bg-gradient-to-bl from-cinnabar-dark via-ink-light to-gold-dark flex items-center justify-center">
              <div className="text-center text-cream space-y-4">
                <span className="text-8xl opacity-50">⚒</span>
                <p className="font-serif-sc text-2xl font-bold">匠心工艺</p>
                <p className="text-cream/50 text-xs tracking-widest">MASTER CRAFTSMANSHIP</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-gold font-serif-sc tracking-[0.2em] text-xs uppercase mb-3">Chapter II</p>
              <h2 className="font-serif-sc font-black text-2xl md:text-3xl text-cream mb-6">
                From Raw Stone to Wearable Art
              </h2>
              <div className="space-y-4 text-stone leading-relaxed">
                <p>
                  Each piece of Cinnabar &amp; Soul jewelry undergoes a meticulous process:
                  raw cinnabar ore is carefully selected, crushed, purified, and
                  reconstituted using traditional techniques passed down through
                  generations.
                </p>
                <p>
                  Master artisans then carve, polish, and finish each piece by hand — a
                  single bracelet can take days to complete. The result is jewelry that
                  carries not just the beauty of cinnabar, but the soul of its maker.
                </p>
              </div>
            </div>
          </div>

          {/* Story 3 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-serif-sc tracking-[0.2em] text-xs uppercase mb-3">Chapter III</p>
              <h2 className="font-serif-sc font-black text-2xl md:text-3xl text-cream mb-6">
                More Than Jewelry — A Spiritual Companion
              </h2>
              <div className="space-y-4 text-stone leading-relaxed">
                <p>
                  In Chinese culture, cinnabar is revered as the &quot;ultimate yang
                  substance&quot; — a material of pure positive energy. For millennia, it has
                  been used to ward off negative influences, bring good fortune, and
                  protect the wearer.
                </p>
                <p>
                  Every design in our collection carries specific cultural meanings: the
                  Six-Character Mantra for spiritual protection, the Bagua for cosmic
                  balance, the Heart Sutra for inner peace. When you wear Cinnabar &amp;
                  Soul, you carry centuries of wisdom with you.
                </p>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-tr from-ink-light via-cinnabar/30 to-gold-dark flex items-center justify-center">
              <div className="text-center text-cream space-y-4">
                <span className="text-8xl opacity-50">☸</span>
                <p className="font-serif-sc text-2xl font-bold">祈福平安</p>
                <p className="text-cream/50 text-xs tracking-widest">PROTECTION & PEACE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-6">
          <h2 className="font-serif-sc font-black text-3xl text-cream">
            Experience the Legacy
          </h2>
          <p className="text-stone leading-relaxed">
            Each piece in our collection carries the story of Tongren&apos;s ancient mines
            and the hands that shaped it.
          </p>
          <Button href="/products" variant="primary">
            Explore the Collection
          </Button>
        </div>
      </section>
    </div>
  );
}
