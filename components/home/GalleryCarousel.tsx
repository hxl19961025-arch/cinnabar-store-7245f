"use client";

import Image from "next/image";

const galleryImages = [
  "/gallery/DM_20260212092139_001.jpg",
  "/gallery/DM_20260212092152_001.jpg",
  "/gallery/DM_20260212092155_001.jpg",
  "/gallery/DM_20260212092159_001.jpg",
  "/gallery/DM_20260212092211_001.jpg",
  "/gallery/DM_20260212093131_001.webp",
  "/gallery/大珠子帝王砂.jpg",
  "/gallery/红砂黄财神.jpg",
  "/gallery/让人惊艳的中国红.jpg",
  "/gallery/让人惊艳的中国红1.jpg",
  "/gallery/gallery-01.jpg",
  "/gallery/gallery-02.jpg",
  "/gallery/gallery-03.jpg",
  "/gallery/gallery-04.jpg",
  "/gallery/gallery-05.jpg",
  "/gallery/gallery-06.jpg",
];

export function GalleryCarousel() {
  return (
    <section className="py-16 md:py-32 px-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-8 md:mb-12">
        <p className="text-gold/60 font-serif-sc tracking-[0.3em] text-[10px] md:text-xs uppercase mb-3 md:mb-4">
          In The Making
        </p>
        <h2 className="font-serif-sc font-bold text-2xl md:text-4xl text-cream leading-tight">
          Craft in Detail
        </h2>
        <p className="text-stone text-xs md:text-sm mt-2 md:mt-3 max-w-lg">
          Every piece is hand-selected and photographed in natural light.
          No filters, no retouching &mdash; just the raw beauty of cinnabar.
        </p>
      </div>

      {/* Scrolling track */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-ink to-transparent pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-ink to-transparent pointer-events-none" />

        {/* Row 1 - forward */}
        <div className="flex gap-2 md:gap-4 mb-2 md:mb-4 animate-scroll">
          {[...galleryImages, ...galleryImages].map((src, i) => (
            <div
              key={`r1-${i}`}
              className="relative flex-shrink-0 h-32 md:h-64 w-32 md:w-64 rounded-lg md:rounded-xl overflow-hidden"
            >
              <Image
                src={src}
                alt={`Cinnabar craft detail ${(i % galleryImages.length) + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 192px, 256px"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Row 2 - reverse */}
        <div className="flex gap-2 md:gap-4 animate-scroll-reverse">
          {[...galleryImages].reverse().map((src, i) => (
            <div
              key={`r2-${i}`}
              className="relative flex-shrink-0 h-24 md:h-52 w-24 md:w-52 rounded-lg md:rounded-xl overflow-hidden"
            >
              <Image
                src={src}
                alt={`Cinnabar craft detail ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 144px, 208px"
                loading="lazy"
              />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {[...galleryImages].reverse().map((src, i) => (
            <div
              key={`r2b-${i}`}
              className="relative flex-shrink-0 h-24 md:h-52 w-24 md:w-52 rounded-lg md:rounded-xl overflow-hidden"
            >
              <Image
                src={src}
                alt={`Cinnabar craft detail ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 144px, 208px"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
