"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ImpactCounterProps {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  description?: string;
  light?: boolean;
  delay?: number;
}

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

export default function ImpactCounter({
  value,
  suffix,
  label,
  icon,
  description,
  light = false,
  delay = 0,
}: ImpactCounterProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2000, hasStarted);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setHasStarted(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      className={`flex flex-col items-center text-center p-8 rounded-2xl border transition-all duration-300 group hover:-translate-y-1 ${
        light
          ? "bg-white/6 border-white/12 hover:bg-white/10"
          : "bg-white border-warm-mid/60 hover:shadow-lg hover:border-saffron/20"
      }`}
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className={`font-playfair text-4xl md:text-5xl font-bold mb-2 ${
        light ? "text-white" : "gradient-text"
      }`}>
        {count.toLocaleString("en-IN")}{suffix}
      </div>
      <div className={`font-semibold text-sm tracking-wide uppercase mb-2 ${
        light ? "text-gold" : "text-saffron"
      }`}>
        {label}
      </div>
      {description && (
        <p className={`text-sm leading-relaxed ${light ? "text-white/50" : "text-text-light"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
