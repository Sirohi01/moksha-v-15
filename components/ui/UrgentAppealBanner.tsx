"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle, Heart } from "lucide-react";
import Link from "next/link";

export default function UrgentAppealBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white shadow-2xl"
        >
          <div className="max-w-full mx-auto px-2 sm:px-3 py-1 sm:py-1.5">
            <div className="flex items-center justify-between gap-4">
              {/* Left Content */}
              <div className="flex items-center gap-1.5 md:gap-2 flex-1 min-w-0">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="hidden sm:flex w-6 h-6 md:w-7 md:h-7 bg-white/20 rounded-full items-center justify-center flex-shrink-0"
                >
                  <AlertCircle size={14} className="md:w-4 md:h-4" />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs md:text-sm font-semibold truncate leading-tight">
                    🙏 Help 15 souls
                    <span className="hidden sm:inline"> - Donate for last rites</span>
                    <span className="hidden lg:inline"> ceremony</span>
                  </p>
                </div>
              </div>

              {/* CTA Button - No Close Button */}
              <div className="flex-shrink-0">
                <Link
                  href="/donate"
                  className="group flex items-center gap-1 md:gap-1.5 bg-white text-amber-700 hover:bg-amber-50 font-bold px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 rounded-md md:rounded-lg transition-all duration-300 text-[10px] sm:text-xs md:text-sm shadow-lg hover:shadow-xl whitespace-nowrap"
                >
                  <Heart size={12} className="sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
                  <span>Donate</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <motion.div
            className="h-0.5 bg-white/20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          >
            <motion.div
              className="h-full bg-white"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 0.65 }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
