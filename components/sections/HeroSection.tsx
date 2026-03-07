"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Heart, Flame, Leaf, Sun, Moon, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { HomeData } from "@/types/home";

interface HeroProps {
  data: HomeData["hero"];
}

export default function HeroSection({ data }: HeroProps) {
  const containerRef = useRef(null);
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });
  
  useEffect(() => {
    // Set window size on client side only
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Sacred Background with Moksha Theme */}
      <div className="absolute inset-0">
        {/* Gradient Sky - represents transition from life to moksha */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-100 via-amber-50 to-stone-100" />
        
        {/* Divine Light Rays */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-0 left-1/2 w-0.5 h-0 bg-gradient-to-b from-amber-300/30 to-transparent"
              style={{
                left: `${30 + i * 5}%`,
                transform: `rotate(${i * 15 - 90}deg)`,
                transformOrigin: "top",
              }}
              animate={{
                height: ["0%", "100%", "0%"],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 8,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Floating Sacred Symbols - Representing the journey */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Rising Souls (Butterflies) */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-amber-300/20"
              initial={{ 
                x: Math.random() * windowSize.width,
                y: windowSize.height + 100,
                rotate: 0
              }}
              animate={{ 
                y: -200,
                rotate: 360,
                x: (Math.random() - 0.5) * 200
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                delay: i * 2,
                ease: "linear"
              }}
            >
              {i % 2 === 0 ? "🦋" : "🕊️"}
            </motion.div>
          ))}

          {/* Floating Diyas (Lamps) - Symbol of eternal light */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`diya-${i}`}
              className="absolute text-amber-400/30 text-4xl"
              style={{
                left: `${10 + i * 20}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              🪔
            </motion.div>
          ))}
        </div>

        {/* Sacred Geometry - Represents the cycle of life */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sacred-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#C2410C" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="#B45309" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="40" fill="none" stroke="#92400E" strokeWidth="0.5" />
                <path d="M100,20 L100,180 M20,100 L180,100" stroke="#C2410C" strokeWidth="0.3" />
                <path d="M50,50 L150,150 M150,50 L50,150" stroke="#B45309" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sacred-pattern)" />
          </svg>
        </div>

        {/* Moksha (Liberation) Calligraphy Style Element */}
        <div className="absolute top-1/4 right-[10%] opacity-5 text-stone-800 text-9xl font-light rotate-12">
          ॐ
        </div>
      </div>

      {/* Content Container with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-128px)]">
          
          {/* Left Content */}
          <div className="flex flex-col">
            {/* Sacred Badge with Moksha Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-amber-200/50"
                />
                <span className="text-amber-700 text-2xl relative z-10">🕉️</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-amber-600 font-medium tracking-wider">मोक्ष सेवा</span>
                <div className="flex items-center gap-2 bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                  Free Cremation Assistance
                </div>
              </div>
            </motion.div>

            {/* Main Headline with Sanskrit Touch */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl text-stone-800 leading-tight mb-4"
            >
              <span className="block text-lg text-amber-600 font-normal tracking-widest mb-2">अन्तिम संस्कार सेवा</span>
              {data.headline}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-700 relative">
                {data.headlineAccent}
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </span>
            </motion.h1>

            {/* Sanskrit Shloka about Moksha */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 p-4 bg-amber-50/50 rounded-lg border-l-4 border-amber-500"
            >
              <p className="text-stone-700 text-sm italic font-medium">
                &ldquo;यथा नद्यः स्यन्दमानाः समुद्रेऽस्तं गच्छन्ति नामरूपे विहाय । 
                तथा विद्वान् नामरूपाद्विमुक्तः परात्परं पुरुषमुपैति दिव्यम् ॥&rdquo;
              </p>
              <p className="text-stone-500 text-xs mt-1">
                — As rivers flow into the ocean, losing their name and form, 
                so the wise, freed from name and form, attain the Divine.
              </p>
            </motion.div>

            {/* Description with Moksha Mission */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-stone-600 text-lg leading-relaxed mb-8 max-w-lg"
            >
              {data.subtext}
            </motion.p>

            {/* Core Mission Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-4 gap-3 mb-8"
            >
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 bg-amber-100 rounded-full flex items-center justify-center">
                  <Heart size={18} className="text-amber-600" />
                </div>
                <div className="font-bold text-stone-800 text-sm">Free Service</div>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 bg-amber-100 rounded-full flex items-center justify-center">
                  <Flame size={18} className="text-amber-600" />
                </div>
                <div className="font-bold text-stone-800 text-sm">24/7 Support</div>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 bg-amber-100 rounded-full flex items-center justify-center">
                  <Leaf size={18} className="text-amber-600" />
                </div>
                <div className="font-bold text-stone-800 text-sm">Sacred Rituals</div>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 bg-amber-100 rounded-full flex items-center justify-center">
                  <Star size={18} className="text-amber-600" />
                </div>
                <div className="font-bold text-stone-800 text-sm">Moksha</div>
              </div>
            </motion.div>

            {/* CTA Buttons with Mission Context */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              
            </motion.div>

            {/* Impact Stats with Moksha Theme */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 relative bg-white/60 p-6 rounded-2xl backdrop-blur-sm border border-amber-200"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 bg-amber-100 text-amber-700 text-xs py-1 rounded-full">
                मोक्ष प्राप्त आत्माएँ
              </div>
              {data.stats.map((stat, i) => (
                <div key={i} className="flex flex-col text-center">
                  <span className="font-playfair text-3xl font-bold text-amber-800">
                    {stat.value}
                  </span>
                  <span className="text-stone-500 text-xs mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Moksha Seva Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-amber-200 overflow-hidden">
                {/* Animated Background Gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-amber-100/50 via-transparent to-orange-100/50"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                
                {/* Sacred Corner Decorations */}
                <div className="absolute top-0 left-0 w-20 h-20">
                  <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-amber-400 rounded-tl-3xl" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-2 left-2 text-amber-300/30 text-2xl"
                  >
                    ॐ
                  </motion.div>
                </div>
                <div className="absolute top-0 right-0 w-20 h-20">
                  <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-amber-400 rounded-tr-3xl" />
                </div>
                <div className="absolute bottom-0 left-0 w-20 h-20">
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-amber-400 rounded-bl-3xl" />
                </div>
                <div className="absolute bottom-0 right-0 w-20 h-20">
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-amber-400 rounded-br-3xl" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 text-center">
                  {/* Main Image/Symbol */}
                  <motion.div
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-xl"
                  >
                    <span className="text-6xl">🪔</span>
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-playfair text-3xl text-stone-800 font-bold mb-3">
                    अन्तिम संस्कार सेवा
                  </h3>
                  <p className="text-stone-600 text-base leading-relaxed mb-6">
                    Providing dignified last rites to every soul, regardless of their ability to pay. 
                    Because everyone deserves a sacred farewell.
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-amber-50 rounded-xl p-4">
                      <div className="text-3xl mb-2">🕊️</div>
                      <div className="font-semibold text-stone-800 text-sm">Peaceful Journey</div>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4">
                      <div className="text-3xl mb-2">🌿</div>
                      <div className="font-semibold text-stone-800 text-sm">Sacred Rituals</div>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-4">
                      <div className="text-3xl mb-2">🙏</div>
                      <div className="font-semibold text-stone-800 text-sm">Family Support</div>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4">
                      <div className="text-3xl mb-2">✨</div>
                      <div className="font-semibold text-stone-800 text-sm">Moksha</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Trust Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-amber-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🏛️</span>
                  <div>
                    <p className="text-stone-800 font-bold">80G Certified</p>
                    <p className="text-stone-500 text-xs">Tax Exempted</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Support Badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 border border-amber-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🤝</span>
                  <div>
                    <p className="text-stone-800 font-bold">10,000+ Families</p>
                    <p className="text-stone-500 text-xs">Served with dignity</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Sacred Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-stone-400 text-xs tracking-widest mb-2">ॐ</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={20} className="text-amber-500" />
          </motion.div>
          <span className="text-stone-400 text-xs tracking-widest mt-2">SCROLL</span>
        </motion.div>
      </motion.div>
    </section>
  );
}