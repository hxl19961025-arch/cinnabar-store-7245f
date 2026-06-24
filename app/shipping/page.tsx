export default function ShippingPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-gold font-serif-sc tracking-[0.3em] text-sm uppercase mb-4">Policies</p>
        <h1 className="font-serif-sc font-black text-4xl text-cream mb-8">Shipping & Returns</h1>
        <div className="gold-divider mb-12" />

        <div className="space-y-16">
          {/* Shipping */}
          <section>
            <h2 className="font-serif-sc font-bold text-2xl text-cream mb-6">Shipping</h2>
            <div className="space-y-6 text-stone leading-relaxed">
              <div>
                <h3 className="text-cream font-medium mb-2">Processing Time</h3>
                <p>
                  All orders are processed within 1-3 business days. Each piece is
                  handcrafted and carefully inspected before shipping.
                </p>
              </div>
              <div>
                <h3 className="text-cream font-medium mb-2">International Shipping</h3>
                <p>
                  We ship worldwide from our studio in Guizhou, China. Delivery times vary
                  by destination:
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    { region: "Asia Pacific", time: "5-10 business days", cost: "$15" },
                    { region: "North America", time: "7-14 business days", cost: "$20" },
                    { region: "Europe", time: "7-14 business days", cost: "$20" },
                    { region: "Australia & NZ", time: "10-16 business days", cost: "$22" },
                    { region: "Rest of World", time: "14-21 business days", cost: "$25" },
                  ].map((s) => (
                    <li key={s.region} className="flex justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <span>{s.region}</span>
                      <span className="text-cream/50 text-sm">{s.time} · {s.cost}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-cream font-medium mb-2">Free Shipping</h3>
                <p>Enjoy free worldwide shipping on all orders over $200.</p>
              </div>
            </div>
          </section>

          {/* Returns */}
          <section>
            <h2 className="font-serif-sc font-bold text-2xl text-cream mb-6">Returns & Exchanges</h2>
            <div className="space-y-6 text-stone leading-relaxed">
              <div>
                <h3 className="text-cream font-medium mb-2">Return Window</h3>
                <p>
                  We accept returns within 30 days of delivery. Items must be unworn, in
                  original condition with all packaging.
                </p>
              </div>
              <div>
                <h3 className="text-cream font-medium mb-2">How to Return</h3>
                <ol className="list-decimal list-inside space-y-2">
                  <li>Contact us at support@cinnabarandsoul.com with your order number</li>
                  <li>We will provide a return authorization and shipping address</li>
                  <li>Ship the item back using a tracked service</li>
                  <li>Refunds are processed within 5-7 business days of receiving the return</li>
                </ol>
              </div>
              <div>
                <h3 className="text-cream font-medium mb-2">Non-Returnable Items</h3>
                <p>Custom or personalized orders cannot be returned unless defective.</p>
              </div>
            </div>
          </section>

          {/* Care */}
          <section>
            <h2 className="font-serif-sc font-bold text-2xl text-cream mb-6">Jewelry Care</h2>
            <div className="space-y-4 text-stone leading-relaxed">
              <p>Cinnabar is a natural mineral. To preserve its beauty:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Avoid contact with water, perfumes, and chemicals</li>
                <li>Store in a soft pouch away from direct sunlight</li>
                <li>Clean gently with a dry, soft cloth</li>
                <li>Remove before swimming, bathing, or exercising</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
