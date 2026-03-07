"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  color: string;
}

interface ServicesData {
  badge: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

const colorMap: Record<string, string> = {
  saffron: "border-saffron/20 hover:border-saffron/50 hover:shadow-saffron/10",
  gold: "border-gold/20 hover:border-gold/50 hover:shadow-gold/10",
  charcoal: "border-charcoal/10 hover:border-charcoal/30 hover:shadow-charcoal/5",
};

const iconBgMap: Record<string, string> = {
  saffron: "bg-saffron/10 text-saffron",
  gold: "bg-gold/10 text-gold-dark",
  charcoal: "bg-charcoal/8 text-charcoal",
};

export default function ServicesSection({ data }: { data: ServicesData }) {
  return (
    <section className="section-padding bg-warm-bg bg-sacred">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={data.badge}
          title={data.title}
          subtitle={data.subtitle}
          className="mb-14"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white rounded-2xl p-7 border shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer ${colorMap[item.color] || colorMap.saffron}`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300 ${iconBgMap[item.color] || iconBgMap.saffron}`}>
                {item.icon}
              </div>
              <h3 className="font-playfair text-lg font-semibold text-charcoal mb-3 group-hover:text-saffron transition-colors">
                {item.title}
              </h3>
              <p className="text-text-mid text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-10"
        >
          <Link href="/services" className="btn-outline">
            View All Services <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
