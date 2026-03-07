import type { Metadata } from "next";
import faqData from "@/content/faq.json";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description: "Find answers to questions about Moksha Seva's funeral services, volunteering, and donations.",
};

export default function FaqPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(212,175,55,0.12)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {faqData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">{faqData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">{faqData.hero.subtitle}</p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-3xl mx-auto px-6">
          {faqData.categories.map((cat, ci) => (
            <div key={ci} className="mb-12">
              <h2 className="font-playfair text-2xl font-semibold text-charcoal mb-6 pb-3 border-b border-warm-mid">
                {cat.label}
              </h2>
              <FaqAccordion faqs={cat.faqs} />
            </div>
          ))}

          {/* Still have questions */}
          <div className="mt-12 bg-white rounded-3xl border border-warm-mid p-8 text-center shadow-sm">
            <div className="text-4xl mb-4">🤔</div>
            <h3 className="font-playfair text-2xl text-charcoal mb-3">Still have questions?</h3>
            <p className="text-text-mid text-sm mb-6">Our team is happy to help. Reach out to us directly.</p>
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
