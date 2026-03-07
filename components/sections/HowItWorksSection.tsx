"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

interface Step {
  number: string;
  title: string;
  description: string;
}

interface HowItWorksData {
  badge: string;
  title: string;
  subtitle: string;
  steps: Step[];
}

export default function HowItWorksSection({ data }: { data: HowItWorksData }) {
  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(196,106,43,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-sacred opacity-20 pointer-events-none" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={data.badge}
          title={data.title}
          subtitle={data.subtitle}
          light
          className="mb-16"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-saffron/30 via-gold/50 to-saffron/30 pointer-events-none" />

          {data.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Step Number Circle */}
              <div className="relative mb-6">
                <div className="w-[100px] h-[100px] rounded-full bg-white/5 border border-saffron/25 flex items-center justify-center relative z-10">
                  <span className="font-playfair text-3xl font-bold text-saffron">
                    {step.number}
                  </span>
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-full bg-saffron/10 blur-xl" />
              </div>

              <h3 className="font-playfair text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom helpline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/6 border border-white/12 rounded-2xl px-8 py-5">
            <div className="text-3xl">📞</div>
            <div className="text-left">
              <p className="text-white/60 text-sm">To report an unclaimed body, call our 24/7 helpline</p>
              <a href="tel:+919876543210" className="font-playfair text-2xl font-bold text-gold hover:text-saffron transition-colors">
                +91 98765 43210
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
