"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

interface MissionData {
  badge: string;
  title: string;
  description: string;
  quote: string;
  image: string;
  values: { icon: string; title: string; desc: string }[];
}

export default function MissionSection({ data }: { data: MissionData }) {
  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      {/* Background ornament */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-saffron/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={data.image}
                alt="Moksha Seva volunteers performing seva"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
              {/* Quote overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/12 backdrop-blur-sm border border-white/20 rounded-2xl p-5">
                <p className="text-white font-crimson text-[15px] italic leading-relaxed">
                  {data.quote}
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-saffron text-white rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-playfair text-2xl font-bold">14+</div>
              <div className="text-white/80 text-xs font-medium">Years of Seva</div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <SectionHeader
              badge={data.badge}
              title={data.title}
              align="left"
              className="mb-6"
            />

            {data.description.split("\n\n").map((para, i) => (
              <p key={i} className="text-text-mid leading-relaxed mb-5 text-base">
                {para}
              </p>
            ))}

            {/* Values */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {data.values.map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex flex-col items-center text-center p-4 rounded-xl bg-warm-mid/60 border border-warm-mid hover:border-saffron/20 hover:bg-white transition-all"
                >
                  <span className="text-2xl mb-2">{val.icon}</span>
                  <span className="font-semibold text-charcoal text-sm mb-1">{val.title}</span>
                  <span className="text-text-light text-xs leading-tight">{val.desc}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
