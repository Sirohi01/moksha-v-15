"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import ImpactCounter from "@/components/ui/ImpactCounter";
import { CheckCircle, ArrowRight, Heart, Users, Flame, Leaf } from "lucide-react";

// ─── IMPACT SECTION ─────────────────────────────────────────────────────────

interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

interface ImpactData {
  badge: string;
  title: string;
  subtitle: string;
  stats: ImpactStat[];
}

export function ImpactSection({ data }: { data: ImpactData }) {
  return (
    <section className="section-padding bg-warm-bg">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={data.badge}
          title={data.title}
          subtitle={data.subtitle}
          className="mb-14"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.stats.map((stat, i) => (
            <ImpactCounter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              delay={i * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY SECTION ─────────────────────────────────────────────────────────

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

interface GalleryData {
  badge: string;
  title: string;
  subtitle: string;
  images: GalleryImage[];
}

export function GalleryPreviewSection({ data }: { data: GalleryData }) {
  const preview = data.images.slice(0, 6);

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={data.badge}
          title={data.title}
          subtitle={data.subtitle}
          className="mb-12"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group ${
                i === 0 ? "md:col-span-1 md:row-span-2 h-72 md:h-full" : "h-44"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/10 transition-colors" />
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Link href="/gallery" className="btn-outline">
            View Full Gallery <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

interface Testimonial {
  text: string;
  name: string;
  location: string;
  avatar: string;
}

interface TestimonialsData {
  badge: string;
  title: string;
  items: Testimonial[];
}

export function TestimonialsSection({ data }: { data: TestimonialsData }) {
  return (
    <section className="section-padding bg-warm-bg bg-sacred">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader badge={data.badge} title={data.title} className="mb-12" />
        <div className="grid md:grid-cols-3 gap-6">
          {data.items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white rounded-2xl p-7 border border-warm-mid shadow-sm hover:shadow-lg hover:border-saffron/20 transition-all"
            >
              <div className="text-3xl mb-4 opacity-50">&ldquo;</div>
              <p className="text-text-mid text-sm leading-relaxed mb-6 font-crimson text-[15px] italic">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-text-light text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── VOLUNTEER CTA SECTION ────────────────────────────────────────────────────

interface VolunteerData {
  badge: string;
  title: string;
  description: string;
  benefits: string[];
  cta: { label: string; href: string };
  image: string;
}

export function VolunteerSection({ data }: { data: VolunteerData }) {
  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_0%_50%,rgba(196,106,43,0.15)_0%,transparent_70%)] pointer-events-none" />
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              badge={data.badge}
              title={data.title}
              align="left"
              light
              className="mb-6"
            />
            <p className="text-white/65 text-base leading-relaxed mb-8">
              {data.description}
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {data.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-saffron flex-shrink-0 mt-0.5" />
                  <span className="text-white/75 text-sm">{b}</span>
                </li>
              ))}
            </ul>
            <Link href={data.cta.href} className="btn-primary">
              <Users size={16} />
              {data.cta.label}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative h-[420px] rounded-3xl overflow-hidden"
          >
            <Image
              src={data.image}
              alt="Moksha Seva volunteers"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── DONATION SECTION ─────────────────────────────────────────────────────────

interface DonateTier {
  amount: number;
  label: string;
  desc: string;
}

interface DonateData {
  badge: string;
  title: string;
  description: string;
  tiers: DonateTier[];
  cta: { label: string; href: string };
  taxInfo: string;
}

// export function DonateSection({ data }: { data: DonateData }) {
//   return (
//     <section className="section-padding bg-gradient-to-br from-saffron-dark via-saffron to-[#A85C25] relative overflow-hidden">
//       <div className="absolute inset-0 bg-sacred opacity-20" />
//       <div className="max-w-container mx-auto px-6 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white text-[11px] font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full mb-6">
//               <span className="w-1.5 h-1.5 rounded-full bg-white" />
//               {data.badge}
//             </div>
//             <h2 className="font-playfair text-4xl md:text-5xl text-white font-semibold mb-5 leading-tight">
//               {data.title}
//             </h2>
//             <p className="text-white/80 text-base leading-relaxed mb-8">{data.description}</p>
//             <Link href={data.cta.href} className="inline-flex items-center gap-2 bg-white text-saffron-dark font-bold px-7 py-3.5 rounded-lg hover:bg-gold transition-all text-sm">
//               <Heart size={16} />
//               {data.cta.label}
//             </Link>
//             <p className="text-white/60 text-xs mt-4">{data.taxInfo}</p>
//           </motion.div>

//           <div className="grid gap-4">
//             {data.tiers.map((tier, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, x: 30 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//                 className="bg-white/12 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-5 hover:bg-white/20 transition-all cursor-pointer group"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <span className="font-playfair text-2xl font-bold text-white">
//                       ₹{tier.amount.toLocaleString("en-IN")}
//                     </span>
//                     <span className="text-white/70 text-sm ml-2">— {tier.label}</span>
//                     <p className="text-white/55 text-xs mt-1">{tier.desc}</p>
//                   </div>
//                   <ArrowRight size={18} className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
export function DonateSection({ data }: { data: DonateData }) {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-amber-800 via-amber-700 to-orange-700 relative overflow-hidden">
      {/* Sacred Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Sacred Symbols */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white/5 text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              {i % 3 === 0 ? "🪔" : i % 3 === 1 ? "🕊️" : "🪷"}
            </motion.div>
          ))}
        </div>

        {/* Sacred Geometry Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sacred-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="20" fill="none" stroke="white" strokeWidth="0.5" />
                <circle cx="40" cy="40" r="12" fill="none" stroke="white" strokeWidth="0.5" />
                <path d="M40,10 L40,70 M10,40 L70,40" stroke="white" strokeWidth="0.3" />
                <text x="35" y="45" fontSize="12" fill="white">ॐ</text>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sacred-pattern)" />
          </svg>
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_30%,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_70%_70%,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
      </div>

      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content - Mission & Impact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Sacred Badge with Diya */}
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-amber-300"
              />
              {data.badge}
              <span className="text-lg ml-1">🪔</span>
            </div>

            {/* Title with Sanskrit Touch */}
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4 leading-tight">
              {data.title}
              <span className="block text-lg text-amber-200 font-normal mt-1 tracking-widest">दानम परम धर्म</span>
            </h2>

            {/* Description with Sacred Quote */}
            <div className="mb-6 p-4 bg-white/5 rounded-lg border-l-4 border-amber-400">
              <p className="text-white/90 text-sm italic mb-1">
                &ldquo;न हि कल्याणकृत् कश्चिद् दुर्गतिं तात गच्छति&rdquo;
              </p>
              <p className="text-white/60 text-xs">— One who does good never meets with misfortune</p>
            </div>

            <p className="text-white/80 text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {data.description}
            </p>

            {/* Quick Impact Stats */}
            <div className="grid grid-cols-3 gap-3 mb-8 max-w-md mx-auto lg:mx-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">🪔</div>
                <div className="text-white font-bold text-sm">10k+</div>
                <div className="text-white/60 text-[10px]">Cremations</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">🙏</div>
                <div className="text-white font-bold text-sm">5k+</div>
                <div className="text-white/60 text-[10px]">Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">🕊️</div>
                <div className="text-white font-bold text-sm">24/7</div>
                <div className="text-white/60 text-[10px]">Service</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start mb-4">
              <Link 
                href={data.cta.href} 
                className="group relative overflow-hidden bg-white text-amber-800 font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-white/30 transition-all"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Heart size={18} className="text-amber-600" />
                  {data.cta.label}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-amber-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              
            </div>

            {/* Tax Info with Trust Badge */}
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <span className="bg-white/10 p-1.5 rounded-full">
                <CheckCircle size={12} className="text-amber-300" />
              </span>
              <p className="text-white/70 text-xs">{data.taxInfo}</p>
              <span className="text-white/30 mx-2">|</span>
              <span className="text-white/70 text-xs flex items-center gap-1">
                <span className="text-amber-300">80G</span> Certified
              </span>
            </div>
          </motion.div>

          {/* Right Side - Donation Tiers with Sacred Design */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Decorative Corner Elements */}
            <div className="absolute -top-4 -left-4 w-12 h-12">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-xl" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-2 left-2 text-white/20 text-xl"
              >
                ॐ
              </motion.div>
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-xl" />
            </div>

            {/* Title for Tiers */}
            <div className="text-center mb-4">
              <span className="text-white/60 text-xs tracking-widest">SELECT YOUR DONATION</span>
              <div className="flex justify-center gap-1 mt-1">
                <div className="w-8 h-0.5 bg-white/20" />
                <div className="w-2 h-0.5 bg-white/40" />
                <div className="w-8 h-0.5 bg-white/20" />
              </div>
            </div>

            {/* Donation Tiers */}
            <div className="grid gap-3">
              {data.tiers.map((tier, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:bg-white/20 transition-all cursor-pointer overflow-hidden"
                >
                  {/* Background Pattern on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                    <div className="absolute top-0 right-0 text-4xl">🪔</div>
                  </div>

                  {/* Tier Content */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-playfair text-2xl font-bold text-white">
                          ₹{tier.amount.toLocaleString("en-IN")}
                        </span>
                        <span className="bg-white/20 text-white/90 text-[10px] px-2 py-1 rounded-full">
                          {tier.label}
                        </span>
                      </div>
                      <ArrowRight size={18} className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                    
                    <p className="text-white/70 text-xs mb-2">{tier.desc}</p>
                    
                    {/* Impact Preview */}
                    <div className="flex items-center gap-3 text-white/50 text-[10px]">
                      <span className="flex items-center gap-1">
                        <Flame size={10} />
                        {tier.amount >= 5000 ? 'Complete cremation' : 'Partial support'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Leaf size={10} />
                        Sacred rituals
                      </span>
                    </div>

                    {/* Progress Bar for Higher Tiers */}
                    {i === 0 && (
                      <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "75%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-amber-400 to-amber-300 rounded-full"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Custom Amount Link */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center mt-4"
            >
              <Link 
                href="/donate/custom" 
                className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors group"
              >
                <span className="w-4 h-px bg-white/30 group-hover:w-6 transition-all" />
                Choose your own amount
                <span className="w-4 h-px bg-white/30 group-hover:w-6 transition-all" />
              </Link>
            </motion.div>

            {/* Recent Donation Ticker */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-center text-white/40 text-[10px] flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>Someone just donated ₹2,500 from Mumbai</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Sacred Line */}
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-12 h-px bg-white/20" />
          <span className="text-white/30 text-xs">ॐ नमः शिवाय ॐ</span>
          <div className="w-12 h-px bg-white/20" />
        </div>
      </div>
    </section>
  );
}