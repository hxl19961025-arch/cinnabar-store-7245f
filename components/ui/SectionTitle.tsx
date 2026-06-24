export function SectionTitle({
  label,
  title,
  subtitle,
  centered = true,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={`space-y-4 ${centered ? "text-center" : ""}`}>
      {label && (
        <p className="text-gold font-serif-sc tracking-[0.3em] text-xs md:text-sm uppercase">
          {label}
        </p>
      )}
      <h2 className="font-serif-sc font-black text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
        {title}
      </h2>
      <div className={`gold-divider w-24 ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className="text-stone text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
