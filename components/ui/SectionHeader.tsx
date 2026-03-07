"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeaderProps) {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("flex flex-col", alignClass, className)}
    >
      {badge && (
        <div className="flex items-center gap-2 mb-4">
          <span className="h-px w-8 bg-saffron/60" />
          <span
            className={cn(
              "text-[11px] font-semibold tracking-[3px] uppercase",
              light ? "text-gold" : "text-saffron"
            )}
          >
            {badge}
          </span>
          <span className="h-px w-8 bg-saffron/60" />
        </div>
      )}

      <h2
        className={cn(
          "font-playfair text-3xl md:text-4xl lg:text-[44px] leading-tight",
          light ? "text-white" : "text-charcoal"
        )}
      >
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className="gradient-text">{titleAccent}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg leading-relaxed",
            align === "center" ? "max-w-2xl" : "max-w-xl",
            light ? "text-white/65" : "text-text-mid"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
