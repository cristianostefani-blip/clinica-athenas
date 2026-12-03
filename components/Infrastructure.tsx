"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

const galleryImages = [
  "/infra-1.jpg",
  "/infra-2.jpg",
  "/infra-3.jpg",
  "/infra-4.jpg",
  "/infra-5.jpg",
  "/infra-6.jpg",
];

export function Infrastructure() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { t } = useLanguage();

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="sobre" className="relative w-full py-24 bg-[#160B08] overflow-hidden font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-125 h-125 bg-athenas-accent/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-athenas-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
                {t.infrastructure.eyebrow}
              </h2>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#FFF3EE] leading-tight mb-6">
                {t.infrastructure.titlePrefix} <br className="hidden sm:block lg:hidden"/>
                <span className="italic font-semibold text-transparent bg-clip-text bg-linear-to-r from-athenas-accent to-athenas-base">
                  {t.infrastructure.titleHighlight}
                </span>
              </h3>
              
              <p className="text-athenas-light/70 text-base md:text-lg font-light leading-relaxed mb-10">
                {t.infrastructure.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldCheck className="w-5 h-5 text-athenas-accent" />
                    <h4 className="text-[#FFF3EE] font-medium text-sm tracking-wide">
                      {t.infrastructure.pillar1Title}
                    </h4>
                  </div>
                  <p className="text-athenas-light/50 text-sm font-light leading-relaxed">
                    {t.infrastructure.pillar1Desc}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5 text-athenas-accent" />
                    <h4 className="text-[#FFF3EE] font-medium text-sm tracking-wide">
                      {t.infrastructure.pillar2Title}
                    </h4>
                  </div>
                  <p className="text-athenas-light/50 text-sm font-light leading-relaxed">
                    {t.infrastructure.pillar2Desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative w-full mt-8 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-100 lg:max-w-120 group rounded-[2rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-athenas-dark/40 overflow-hidden bg-[#1A0D0A]">
              {canScrollLeft && (
                <button
                  onClick={() => scroll("left")}
                  aria-label={t.infrastructure.prevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 text-athenas-accent hover:text-athenas-light hover:scale-110 transition-all duration-300 drop-shadow-md outline-none"
                >
                  <ChevronLeft className="w-10 h-10 stroke-[1.5]" />
                </button>
              )}

              {canScrollRight && (
                <button
                  onClick={() => scroll("right")}
                  aria-label={t.infrastructure.nextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 text-athenas-accent hover:text-athenas-light hover:scale-110 transition-all duration-300 drop-shadow-md outline-none"
                >
                  <ChevronRight className="w-10 h-10 stroke-[1.5]" />
                </button>
              )}

              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar w-full"
              >
                {galleryImages.map((src, index) => (
                  <div key={index} className="relative w-full aspect-[4/5] shrink-0 snap-center">
                    <Image
                      src={src}
                      alt={`Ambiente Athenas ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160B08]/80 via-transparent to-transparent pointer-events-none" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}