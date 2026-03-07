import type { Metadata } from "next";
import partnersData from "@/content/partners.json";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partners & Supporters",
  description: "Organizations and institutions that partner with Moksha Seva to serve unclaimed souls across India.",
};

const typeBadgeColors: Record<string, string> = {
  Government: "bg-blue-50 text-blue-700 border-blue-200",
  Healthcare: "bg-green-50 text-green-700 border-green-200",
  Corporate: "bg-purple-50 text-purple-700 border-purple-200",
  "Religious Organization": "bg-orange-50 text-orange-700 border-orange-200",
  "Donation Platform": "bg-pink-50 text-pink-700 border-pink-200",
};

export default function PartnersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {partnersData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">{partnersData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">{partnersData.hero.subtitle}</p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-saffron text-white cursor-pointer">All</span>
            {partnersData.partnerTypes.map((type) => (
              <span key={type} className="px-4 py-1.5 rounded-full text-sm font-medium bg-white border border-warm-mid text-text-mid hover:border-saffron/30 cursor-pointer transition-all">
                {type}
              </span>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {partnersData.partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-white rounded-2xl p-6 border border-warm-mid hover:shadow-lg hover:border-saffron/20 transition-all"
              >
                {/* Logo placeholder */}
                <div className="w-14 h-14 rounded-xl bg-warm-mid flex items-center justify-center text-2xl mb-4">
                  🏛️
                </div>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${typeBadgeColors[partner.type] || "bg-gray-50 text-gray-600 border-gray-200"}`}>
                  {partner.type}
                </span>
                <h3 className="font-playfair text-base font-semibold text-charcoal mt-3 mb-2">{partner.name}</h3>
                <p className="text-text-light text-xs leading-relaxed">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl text-white mb-4">{partnersData.becomePartner.title}</h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">{partnersData.becomePartner.description}</p>
          <Link href={partnersData.becomePartner.cta.href} className="btn-primary">
            {partnersData.becomePartner.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
