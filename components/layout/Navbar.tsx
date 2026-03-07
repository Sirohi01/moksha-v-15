"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import siteData from "@/content/site.json";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const isTransparent = !scrolled && isHome;

  // Split nav items
  const mainNavItems = siteData.nav.slice(0, 5);
  const secondaryNavItems = siteData.nav.slice(5);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent 
            ? "bg-gradient-to-b from-stone-900/80 to-transparent backdrop-blur-[2px]" 
            : "bg-white shadow-lg border-b border-amber-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-[140px]">
              <div className="relative">
                <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-lg sm:text-xl transition-all duration-300 ${
                  isTransparent
                    ? "bg-amber-600 shadow-lg shadow-amber-600/30" 
                    : "bg-gradient-to-br from-amber-600 to-orange-600 shadow-md"
                }`}>
                  <span className="text-white">🪔</span>
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className={`font-playfair text-base sm:text-lg font-bold leading-tight transition-colors duration-300 ${
                  isTransparent ? "text-white drop-shadow-lg" : "text-stone-800"
                }`}>
                  Moksha Seva
                </span>
                <span className={`text-[8px] sm:text-[9px] tracking-[2px] uppercase font-medium transition-colors duration-300 ${
                  isTransparent ? "text-amber-300 drop-shadow" : "text-amber-600"
                }`}>
                  ANTIM SANSKAR
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center flex-1 justify-end gap-1 xl:gap-2">
              {/* Main Navigation */}
              <div className="flex items-center">
                {mainNavItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-2 xl:px-3 py-2 text-xs xl:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                        isTransparent
                          ? isActive
                            ? "text-amber-300 bg-white/20 backdrop-blur-sm"
                            : "text-white/90 hover:text-white hover:bg-white/20 hover:backdrop-blur-sm"
                          : isActive
                            ? "text-amber-700 bg-amber-50"
                            : "text-stone-600 hover:text-amber-700 hover:bg-amber-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Secondary Navigation */}
              <div className={`flex items-center pl-2 ml-1 ${
                isTransparent ? "border-l border-white/20" : "border-l border-amber-200/30"
              }`}>
                {secondaryNavItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-2 xl:px-3 py-2 text-xs xl:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                        isTransparent
                          ? isActive
                            ? "text-amber-300 bg-white/20 backdrop-blur-sm"
                            : "text-white/90 hover:text-white hover:bg-white/20 hover:backdrop-blur-sm"
                          : isActive
                            ? "text-amber-700 bg-amber-50"
                            : "text-stone-600 hover:text-amber-700 hover:bg-amber-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Helpline */}
              <a
                href={`tel:${siteData.contact.phone}`}
                className={`flex items-center gap-1.5 px-2 py-2 rounded-lg transition-all duration-200 ml-1 ${
                  isTransparent
                    ? "text-white/90 hover:text-white hover:bg-white/20 hover:backdrop-blur-sm"
                    : "text-stone-600 hover:text-amber-700 hover:bg-amber-50"
                }`}
                title="24/7 Helpline"
              >
                <Phone size={14} />
                <span className="text-xs font-medium hidden xl:inline">24/7</span>
              </a>

              {/* Donate Button - Now Visible in Transparent State */}
              <Link
                href="/donate"
                className={`px-4 py-2 rounded-lg font-semibold text-xs xl:text-sm transition-all duration-200 whitespace-nowrap ml-1 ${
                  isTransparent
                    ? "bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-600/30 border border-white/20"
                    : "bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:shadow-lg hover:shadow-amber-600/30"
                }`}
              >
                Donate Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-all duration-200 ${
                isTransparent
                  ? "text-white bg-white/20 backdrop-blur-sm hover:bg-white/30"
                  : "text-stone-600 hover:bg-amber-50"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="fixed top-20 left-0 right-0 z-40 lg:hidden"
            >
              <div className="bg-white/95 backdrop-blur-md mx-4 rounded-2xl shadow-xl border border-amber-100 overflow-hidden max-h-[calc(100vh-100px)] overflow-y-auto">
                <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
                <div className="p-4">
                  <div className="space-y-1">
                    {siteData.nav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                          pathname === item.href
                            ? "text-amber-700 bg-amber-50"
                            : "text-stone-600 hover:text-amber-700 hover:bg-amber-50"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="border-t border-amber-100 my-3" />
                  
                  <div className="space-y-2">
                    <a
                      href={`tel:${siteData.contact.phone}`}
                      className="flex items-center gap-3 px-4 py-3 text-stone-600 hover:text-amber-700 hover:bg-amber-50 rounded-xl transition-all"
                    >
                      <Phone size={18} />
                      <div>
                        <span className="text-sm font-medium block">{siteData.contact.phone}</span>
                        <span className="text-xs text-stone-400">24/7 Helpline</span>
                      </div>
                    </a>
                    
                    <Link
                      href="/donate"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold py-4 px-4 rounded-xl text-center mt-3"
                    >
                      Donate Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}