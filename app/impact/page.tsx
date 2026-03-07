import type { Metadata } from "next";
import impactData from "@/content/impact.json";
import SectionHeader from "@/components/ui/SectionHeader";
import ImpactCounter from "@/components/ui/ImpactCounter";
import { Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "See the measurable impact of Moksha Seva — 5200+ funerals, 800+ volunteers, 24+ cities served.",
};

export default function ImpactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(196,106,43,0.15)_0%,transparent_70%)]" />
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/12 border border-gold/25 text-gold text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            {impactData.hero.badge}
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">{impactData.hero.title}</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">{impactData.hero.subtitle}</p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactData.stats.map((stat, i) => (
              <ImpactCounter
                key={i}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                icon={stat.icon}
                description={stat.description}
                delay={i * 120}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Growth Chart — simple visual */}
      <section className="py-20 bg-cream">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Growth" title="Year-over-Year Seva Growth" subtitle="Our reach has grown steadily since our founding in 2010." className="mb-12" />
          <div className="bg-white rounded-3xl border border-warm-mid p-8 shadow-sm">
            <div className="flex items-end gap-4 h-52 justify-between">
              {impactData.yearlyData.map((d) => {
                const maxVal = Math.max(...impactData.yearlyData.map(x => x.funerals));
                const heightPct = (d.funerals / maxVal) * 100;
                return (
                  <div key={d.year} className="flex flex-col items-center gap-2 flex-1">
                    <span className="text-xs text-text-light font-medium">{d.funerals}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-saffron-dark to-saffron-light transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-xs text-text-light">{d.year}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-warm-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Stories" title="Behind the Numbers" subtitle="Every statistic represents a real person whose soul we helped find peace." className="mb-12" />
          <div className="grid md:grid-cols-3 gap-6">
            {impactData.stories.map((story, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-warm-mid hover:shadow-lg hover:border-saffron/20 transition-all">
                <span className="inline-block bg-saffron/10 text-saffron text-xs font-semibold px-3 py-1 rounded-full mb-4">{story.year}</span>
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-3">{story.title}</h3>
                <p className="text-text-mid text-sm leading-relaxed">{story.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Report */}
      {impactData.annualReport.available && (
        <section className="py-14 bg-saffron">
          <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-playfair text-2xl font-semibold text-white">{impactData.annualReport.title}</h3>
              <p className="text-white/75 text-sm mt-1">Download our complete annual impact report with financial details</p>
            </div>
            <a href={impactData.annualReport.downloadLink} className="inline-flex items-center gap-2 bg-white text-saffron-dark font-bold px-7 py-3.5 rounded-lg hover:bg-gold transition-all text-sm flex-shrink-0">
              <Download size={16} />
              Download Report
            </a>
          </div>
        </section>
      )}
    </>
  );
}
