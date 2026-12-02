"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/app/context/LanguageContext";

export function TeamCTA() {
  const { t } = useLanguage();

  return (
    <section id="especialistas" className="relative w-full py-24 bg-[#160B08] overflow-hidden flex items-center justify-center font-sans">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-athenas-accent/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative p-8 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-[#1A0D0A]/90 to-[#160B08]/90 backdrop-blur-xl border border-athenas-dark/40 shadow-[0_0_50px_-15px_rgba(185,74,48,0.3)] flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden group"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-athenas-accent/20 blur-[100px] rounded-full pointer-events-none"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-athenas-accent/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none" />

          <div className="flex-1 text-center md:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-athenas-dark/50 border border-athenas-base/30 text-athenas-light text-xs font-medium uppercase tracking-wider mb-6 shadow-[0_0_15px_rgba(185,74,48,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-athenas-accent" />
              <span>{t.teamCta.badge}</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#FFF3EE] tracking-wide mb-4">
              {t.teamCta.title}
            </h2>
            
            <p className="text-athenas-light/70 text-lg font-light leading-relaxed max-w-xl">
              {t.teamCta.description}
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto relative z-10">
            <WhatsAppButton 
              buttonLocation="cta_ouro_ver_terapeutas" 
              label={t.teamCta.cta} 
              className="w-full md:w-auto px-10 py-5 text-lg !bg-athenas-base hover:!bg-athenas-dark !shadow-[0_0_40px_-5px_rgba(185,74,48,0.5)] !text-[#FFF3EE] transition-all"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}