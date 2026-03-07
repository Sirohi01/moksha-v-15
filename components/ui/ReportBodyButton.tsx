"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import EmergencyReportModal from "./EmergencyReportModal";

export default function ReportBodyButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-40 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative">
          {/* Main Button */}
          <div className="bg-gradient-to-br from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white rounded-r-2xl shadow-2xl hover:shadow-red-600/50 transition-all duration-300 overflow-hidden">
            <div className="flex items-center">
              {/* Icon Section */}
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center relative">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <AlertTriangle size={22} className="fill-white" />
                </motion.div>
              </div>

              {/* Text Section - Expands on hover */}
              <div className="max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-300 pr-0 group-hover:pr-4">
                <p className="text-xs font-bold whitespace-nowrap">Report a Body</p>
                <p className="text-[10px] opacity-90 whitespace-nowrap">Emergency Service</p>
              </div>
            </div>

            {/* Animated Border */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-white"
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          {/* Pulse Effect */}
          <span className="absolute inset-0 rounded-r-2xl bg-red-600 animate-ping opacity-20" />

          {/* Badge */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-2 -right-2 bg-white text-red-600 text-[10px] font-bold px-2 py-1 rounded-full shadow-lg"
          >
            24/7
          </motion.div>
        </div>

        {/* Tooltip for Desktop */}
        <div className="hidden lg:block absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-charcoal text-white text-xs px-4 py-3 rounded-lg shadow-xl whitespace-nowrap">
            <p className="font-semibold mb-1">🚨 Emergency Reporting</p>
            <p className="text-white/70">Click to report an unclaimed body</p>
          </div>
        </div>
      </motion.button>

      {/* Emergency Report Modal */}
      <EmergencyReportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
