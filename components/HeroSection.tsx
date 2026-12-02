"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/app/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full font-sans">
      <div className="fixed inset-0 w-full h-dvh z-0 pointer-events-none">
        <Image
          src="/hero.jpg"
          alt="Experiência Athenas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_25%] md:object-center opacity-95 md:opacity-100 transition-all duration-700"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-[#160B08] via-[#160B08]/40 to-transparent md:hidden" />
        <div className="hidden md:block absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-[#160B08] via-[#160B08]/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full flex flex-col justify-end min-h-dvh">
        <div className="h-[82dvh] md:h-[65dvh] w-full pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-0 md:px-6 lg:px-8 pb-0 md:pb-12 flex justify-center md:justify-start">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:max-w-2xl pt-6 pb-16 px-5 md:p-12 
                       rounded-t-[2.5rem] md:rounded-[2.5rem] 
                       backdrop-blur-2xl bg-[#160B08]/80 md:bg-[#160B08]/60 
                       border-t md:border border-athenas-dark/40 shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.8)] md:shadow-2xl 
                       flex flex-col items-center md:items-start text-center md:text-left"
          >
            <div className="w-12 h-1.5 bg-athenas-accent/60 rounded-full mb-6 md:hidden" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6 rounded-full bg-athenas-dark/60 border border-athenas-dark/40 text-athenas-light text-[0.7rem] md:text-sm font-medium tracking-wide uppercase shadow-[0_0_15px_rgba(185,74,48,0.2)]"
            >
              <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5 text-athenas-accent" />
              <span>{t.hero.badge}</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#FFF3EE] mb-3 md:mb-6 font-serif drop-shadow-lg leading-tight md:leading-tight">
              {t.hero.titleLight} <br className="hidden md:block" />
              <span className="italic font-semibold text-transparent bg-clip-text bg-linear-to-r from-athenas-accent to-athenas-base block mt-1 md:inline md:mt-0">
                {t.hero.titleBold}
              </span>
            </h1>

            <p className="text-base md:text-xl text-athenas-light/70 font-light max-w-xl mb-8 md:mb-10 leading-relaxed md:leading-relaxed tracking-wide drop-shadow-md">
              {t.hero.description}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="w-full md:w-auto"
            >
              <WhatsAppButton 
                buttonLocation="hero_section" 
                label={t.hero.cta}
                className="w-full md:w-auto bg-athenas-base hover:bg-athenas-dark shadow-[0_0_30px_-5px_rgba(185,74,48,0.6)] text-[#FFF3EE] px-6 md:px-10 py-4 md:py-5 text-base md:text-lg border border-athenas-dark/50 transition-colors"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}