export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-ink flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-2 border-cinnabar/20 animate-ping" />
          <div className="absolute inset-2 rounded-full border border-gold/30 animate-spin" style={{ animationDuration: "3s" }} />
          <div className="absolute inset-6 rounded-full bg-cinnabar/10 flex items-center justify-center">
            <span className="text-cream text-xs font-serif-sc">朱</span>
          </div>
        </div>
        <p className="text-cream/40 text-sm tracking-widest font-serif-sc">CINNABAR &amp; SOUL</p>
      </div>
    </div>
  );
}
