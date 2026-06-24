"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-gold font-serif-sc tracking-[0.3em] text-sm uppercase mb-4">Get in Touch</p>
        <h1 className="font-serif-sc font-black text-4xl text-cream mb-4">Contact Us</h1>
        <p className="text-stone text-lg mb-12 max-w-lg">
          Questions about our jewelry, wholesale inquiries, or just want to say hello? We&apos;d love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {sent ? (
            <div className="md:col-span-2 p-12 rounded-2xl bg-white/[0.02] border border-white/5 text-center space-y-4">
              <span className="text-5xl">◇</span>
              <h2 className="font-serif-sc font-bold text-2xl text-cream">Thank You</h2>
              <p className="text-stone">Your message has been sent. We&apos;ll respond within 24 hours.</p>
              <Button variant="outline" onClick={() => setSent(false)} className="mt-4">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-cream mb-1.5">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-cream mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-cream focus:border-gold/40 focus:outline-none transition-colors resize-none"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">Send Message</Button>
            </form>
          )}

          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif-sc font-bold text-cream mb-3">Email</h3>
              <p className="text-stone">support@cinnabarandsoul.com</p>
              <p className="text-stone text-sm">wholesale@cinnabarandsoul.com</p>
            </div>
            <div>
              <h3 className="font-serif-sc font-bold text-cream mb-3">Location</h3>
              <p className="text-stone">Tongren, Guizhou Province</p>
              <p className="text-stone text-sm">People&apos;s Republic of China</p>
            </div>
            <div>
              <h3 className="font-serif-sc font-bold text-cream mb-3">Business Hours</h3>
              <p className="text-stone">Monday – Friday: 9:00 AM – 6:00 PM (CST)</p>
              <p className="text-stone text-sm">We respond to all inquiries within 24 hours.</p>
            </div>
            <div>
              <h3 className="font-serif-sc font-bold text-cream mb-3">Wholesale</h3>
              <p className="text-stone text-sm leading-relaxed">
                Interested in carrying Cinnabar &amp; Soul in your store? We offer wholesale
                pricing for qualified retailers. Please contact us at wholesale@cinnabarandsoul.com
                with your business information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
