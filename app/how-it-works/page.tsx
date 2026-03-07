import type { Metadata } from "next";
import homeData from "@/content/home.json";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Learn the step-by-step process Moksha Seva follows to ensure dignified Antim Sanskar for every unclaimed soul.",
};

const detailedSteps = [
  {
    number: "01",
    title: "Body Reported",
    description: "An unclaimed or abandoned body is reported to Moksha Seva by police, hospital authorities, community members, or via our 24/7 helpline.",
    details: [
      "Police and hospitals have our direct contact",
      "Community members can call our helpline",
      "We respond to all reports within 2 hours",
      "Our team assesses the situation remotely first",
    ],
  },
  {
    number: "02",
    title: "Identification Attempt",
    description: "Before any rites are performed, we make every possible effort to identify the deceased and connect with their family.",
    details: [
      "Coordination with police investigation",
      "Cross-referencing missing persons databases",
      "Social media posts for wider reach",
      "DNA sample documentation if required",
    ],
  },
  {
    number: "03",
    title: "Ritual Preparation",
    description: "Once it's confirmed the person is unclaimed, our team begins arranging everything required for a complete Antim Sanskar ceremony.",
    details: [
      "Priest coordination and scheduling",
      "Ritual materials procurement",
      "Cremation ground arrangement",
      "Documentation for records",
    ],
  },
  {
    number: "04",
    title: "Respectful Cremation",
    description: "The full Antim Sanskar ceremony is performed with complete traditional rites, followed by post-cremation rituals.",
    details: [
      "Full Vedic Antyesti ceremony",
      "Pind Daan performed",
      "Asthi Visarjan coordinated",
      "Records maintained for future family claims",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Our Process
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-5">How We Serve Every Soul</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">A compassionate, efficient, and dignified process from start to finish.</p>
        </div>
      </section>

      {/* Overview */}
      <HowItWorksSection data={homeData.howItWorks} />

      {/* Detailed Steps */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="In Detail" title="Every Step, Explained" subtitle="Transparency is central to our mission." className="mb-14" />
          <div className="grid md:grid-cols-2 gap-6">
            {detailedSteps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-warm-mid hover:shadow-lg hover:border-saffron/20 transition-all">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-saffron/10 border border-saffron/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-playfair text-xl font-bold text-saffron">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-charcoal mb-2">{step.title}</h3>
                    <p className="text-text-mid text-sm leading-relaxed mb-4">{step.description}</p>
                    <ul className="flex flex-col gap-1.5">
                      {step.details.map((d, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-text-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-saffron/60 flex-shrink-0" />
                          {d}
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
    </>
  );
}
