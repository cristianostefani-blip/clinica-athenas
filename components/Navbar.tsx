"use client";

import { useState, useEffect } from "react";
import Image from "next/image"; 
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/app/context/LanguageContext";
import { Language } from "@/app/translations";

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const LanguageSelector = () => (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A0D0A]/80 border border-athenas-dark/50 backdrop-blur-md">
      <Globe className="w-3.5 h-3.5 text-athenas-accent mr-0.5" />
      {LANGUAGES.map((lang, index) => (
        <div key={lang.code} className="flex items-center">
          <button
            onClick={() => setLanguage(lang.code)}
            className={`text-xs tracking-wider px-1 transition-colors cursor-pointer ${
              language === lang.code
                ? "text-[#FFF3EE] font-semibold"
                : "text-athenas-light/50 hover:text-athenas-accent"
            }`}
          >
            {lang.label}
          </button>
          {index < LANGUAGES.length - 1 && (
            <span className="text-athenas-dark/80 text-[10px] select-none">|</span>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 font-sans ${
          isScrolled 
            ? "bg-[#160B08]/90 backdrop-blur-xl py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          <div className="flex items-center z-50">
            <Image 
              src="/logo-athenas.png" 
              alt="Clínica Athenas" 
              width={240}
              height={64}
              className="h-14 md:h-[4.5rem] w-auto object-contain drop-shadow-[0_0_15px_rgba(185,74,48,0.5)] transition-all duration-300"
            />
          </div>

          <div className="flex md:hidden items-center gap-3 z-50">
            <LanguageSelector />
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={t.navbar.openMenu}
              className="p-2 text-athenas-light hover:text-athenas-accent transition-colors focus:outline-none"
            >
              <Menu className="w-8 h-8" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4 z-50">
            <LanguageSelector />
            <WhatsAppButton
              buttonLocation="navbar_btn_agendar"
              label={t.navbar.bookSession}
              className="py-2.5 px-6 text-sm !bg-athenas-base hover:!bg-athenas-dark !text-[#FFF3EE] transition-colors"
            />
          </div>
          
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[999] bg-[#160B08]/95 backdrop-blur-3xl flex flex-col items-center justify-center font-sans"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label={t.navbar.closeMenu}
              className="absolute top-8 right-6 p-2 text-athenas-light/60 hover:text-athenas-accent transition-colors"
            >
              <X className="w-10 h-10" />
            </button>

            <div className="flex flex-col items-center gap-12">
              <Image 
                src="/logo-athenas.png" 
                alt="Clínica Athenas" 
                width={240}
                height={64}
                className="h-20 w-auto drop-shadow-[0_0_20px_rgba(185,74,48,0.6)]" 
              />
              
              <div className="flex flex-col items-center gap-6 text-xl font-light text-athenas-light/80">
                <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-athenas-accent transition-colors">{t.navbar.clinic}</a>
                <a href="#experiencias" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-athenas-accent transition-colors">{t.navbar.experiences}</a>
                <a href="#especialistas" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-athenas-accent transition-colors">{t.navbar.specialists}</a>
              </div>

              <WhatsAppButton
                buttonLocation="mobile_menu_agendar"
                label={t.navbar.bookNow}
                className="mt-8 px-10 py-4 !bg-athenas-base !text-[#FFF3EE] text-lg hover:!bg-athenas-dark transition-all"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}