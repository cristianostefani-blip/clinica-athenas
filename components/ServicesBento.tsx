"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Droplets, Sparkles, Flame, Waves, HeartHandshake } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/app/context/LanguageContext";

const MENU_BASE = [
  { id: "athenas" as const, price: "R$ 240", duration: "60 min", icon: Sparkles, safeImage: "/athenas.jpg" },
  { id: "mix" as const, price: "R$ 180", duration: "60 min", icon: Waves, safeImage: "/mix.jpg" },
  { id: "dionisio" as const, price: "R$ 340", duration: "60 min", icon: Flame, safeImage: "/dionisio.jpg" },
  { id: "four-hands" as const, price: "R$ 480", duration: "60 min", icon: HeartHandshake, safeImage: "/four-hands.jpg" },
  { id: "artemis" as const, price: "R$ 280", duration: "60 min", icon: Droplets, safeImage: "/artemis.jpg" },
];

export function ServicesBento() {
  const { t } = useLanguage();

  return (
    <section id="experiencias" className="relative w-full py-24 bg-[#160B08] font-sans">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-athenas-accent/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-4xl font-serif text-[#FFF3EE] tracking-wide mb-4"
          >
            {t.services.titlePrefix} <span className="italic text-athenas-accent">{t.services.titleHighlight}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-athenas-light/60 text-lg font-light"
          >
            {t.services.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {MENU_BASE.map((item, index) => {
            const Icon = item.icon;
            const isFeatured = index === 0;
            const translatedItem = t.services.items[item.id];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-[2rem] border border-athenas-dark/40 shadow-2xl flex flex-col justify-end min-h-[450px] ${
                  isFeatured ? "md:col-span-12 lg:col-span-12" : "md:col-span-6 lg:col-span-6"
                }`}
              >
                <Image 
                  src={item.safeImage} 
                  alt={translatedItem.title}
                  fill
                  sizes={isFeatured ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out z-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#160B08] via-[#160B08]/80 to-transparent opacity-95 z-10" />

                <div className="relative z-20 p-8 flex flex-col h-full justify-end">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-athenas-dark/50 border border-athenas-base/30 backdrop-blur-md">
                      <Icon className="w-4 h-4 text-athenas-accent" />
                      <span className="text-xs font-medium text-athenas-light tracking-wider uppercase">
                        {item.duration}
                      </span>
                    </div>
                    <span className="text-xl md:text-2xl font-serif text-athenas-accent drop-shadow-md">
                      {item.price}
                    </span>
                  </div>

                  <h3 className={`font-serif text-[#FFF3EE] mb-3 drop-shadow-md ${isFeatured ? 'text-4xl md:text-5xl' : 'text-3xl'}`}>
                    {translatedItem.title}
                  </h3>
                  
                  <p className="text-athenas-light/70 font-light leading-relaxed mb-6 drop-shadow-sm max-w-xl">
                    {translatedItem.description}
                  </p>

                  <WhatsAppButton 
                    buttonLocation={`servico_${item.id}`} 
                    label={t.services.cta}
                    className="w-full sm:w-auto py-3.5 text-sm !bg-athenas-base hover:!bg-athenas-dark !text-[#FFF3EE] !shadow-[0_0_20px_-5px_rgba(185,74,48,0.5)] transition-all"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}