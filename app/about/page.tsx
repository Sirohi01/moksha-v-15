import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import aboutData from "@/content/about.json";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Moksha Seva's mission, story, and the team behind India's leading Antim Sanskar NGO.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {aboutData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 max-w-3xl mx-auto">
            {aboutData.hero.title}
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            {aboutData.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeader badge="Our Story" title="How Moksha Seva Began" align="left" className="mb-8" />
              {aboutData.story.paragraphs.map((para, i) => (
                <p key={i} className="text-text-mid leading-relaxed mb-5">
                  {para}
                </p>
              ))}
              {/* Registrations */}
              <div className="mt-8 p-6 bg-warm-mid rounded-2xl border border-warm-mid">
                <h4 className="font-playfair text-lg font-semibold text-charcoal mb-4">Registrations & Certifications</h4>
                <ul className="flex flex-col gap-2.5">
                  {aboutData.registrations.map((reg, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-text-mid text-sm">
                      <CheckCircle size={16} className="text-saffron flex-shrink-0" />
                      {reg}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Founder */}
            <div className="sticky top-24">
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-warm-mid">
                <div className="relative h-72">
                  <Image
                    src={aboutData.founder.image}
                    alt={aboutData.founder.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-1">{aboutData.founder.name}</h3>
                  <p className="text-saffron text-sm font-semibold tracking-wide mb-4">{aboutData.founder.title}</p>
                  <p className="text-text-mid text-sm leading-relaxed">{aboutData.founder.bio}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Our Values" title="What Guides Us" subtitle="The principles that shape every decision and action at Moksha Seva." className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.values.map((val, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-warm-mid hover:border-saffron/30 hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="font-playfair text-lg font-semibold text-charcoal mb-3">{val.title}</h3>
                <p className="text-text-mid text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 bg-cream">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Our Team" title="The People Behind Moksha Seva" className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-warm-mid hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="relative h-52">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-5 text-center">
                  <h4 className="font-playfair text-lg font-semibold text-charcoal">{member.name}</h4>
                  <p className="text-saffron text-xs font-semibold tracking-wider uppercase mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
