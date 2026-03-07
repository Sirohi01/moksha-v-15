import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Phone } from "lucide-react";
import servicesData from "@/content/services.json";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Funeral Services",
  description: "Complete Hindu Antim Sanskar services — from ritual preparation to authority coordination. Available 24/7 across 24+ cities.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {servicesData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">{servicesData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">{servicesData.hero.subtitle}</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-16">
            {servicesData.services.map((service, i) => (
              <div
                key={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={`relative h-[380px] rounded-3xl overflow-hidden shadow-xl ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                  <Image src={service.image} alt={service.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                  <div className="absolute top-5 left-5 bg-saffron text-white text-3xl w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                  <h2 className="font-playfair text-3xl font-semibold text-charcoal mb-4">{service.title}</h2>
                  <p className="text-text-mid leading-relaxed mb-6">{service.fullDesc}</p>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-3 tracking-wide">What&apos;s Included:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.includes.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-text-mid">
                          <CheckCircle size={14} className="text-saffron flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Helpline CTA */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl text-white mb-4">Need to Report a Case?</h2>
          <p className="text-white/60 mb-6">{servicesData.howToReport.title}</p>
          <a href={`tel:${servicesData.howToReport.helpline}`} className="btn-primary text-lg px-8 py-4">
            <Phone size={20} />
            {servicesData.howToReport.helpline}
          </a>
          <p className="text-white/40 text-sm mt-4">Available 24 hours, 7 days a week</p>
        </div>
      </section>
    </>
  );
}
