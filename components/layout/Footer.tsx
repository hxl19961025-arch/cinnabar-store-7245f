import Link from "next/link";

const footerLinks = {
  shop: [
    { href: "/products?category=手串", label: "Bracelets" },
    { href: "/products?category=吊坠", label: "Pendants" },
    { href: "/products?category=手镯", label: "Bangles" },
    { href: "/products?category=项链", label: "Necklaces" },
    { href: "/products", label: "All Collections" },
  ],
  about: [
    { href: "/about", label: "Our Story" },
    { href: "/about#origin", label: "Tongren Origin" },
    { href: "/about#craft", label: "Craftsmanship" },
    { href: "/contact", label: "Contact Us" },
  ],
  support: [
    { href: "/shipping", label: "Shipping & Returns" },
    { href: "/contact", label: "Customer Service" },
    { href: "/contact", label: "Wholesale Inquiry" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-light">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-cinnabar flex items-center justify-center text-cream text-xs font-bold">
                朱
              </div>
              <div>
                <p className="font-serif-sc text-sm tracking-[0.2em] text-cream">
                  CINNABAR
                </p>
                <p className="text-gold text-[10px] tracking-[0.3em]"> &amp; SOUL</p>
              </div>
            </Link>
            <p className="text-stone text-sm leading-relaxed max-w-xs">
              Handcrafted cinnabar jewelry from Tongren, Guizhou — China&apos;s legendary
              cinnabar capital. Each piece carries centuries of cultural heritage.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="text-cream font-medium mb-4 text-sm tracking-wider">SHOP</p>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-stone hover:text-gold transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <p className="text-cream font-medium mb-4 text-sm tracking-wider">ABOUT</p>
            <ul className="space-y-2.5">
              {footerLinks.about.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-stone hover:text-gold transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="text-cream font-medium mb-4 text-sm tracking-wider">SUPPORT</p>
            <ul className="space-y-2.5">
              {footerLinks.support.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-stone hover:text-gold transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone/50 text-xs">
            &copy; {new Date().getFullYear()} Cinnabar &amp; Soul. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-stone text-xs hover:text-gold cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-stone text-xs hover:text-gold cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
