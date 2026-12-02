"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Clock, ChevronDown } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

type Schedule = {
  day: number;
  open: string | null;
  close: string | null;
};

const businessHours: Schedule[] = [
  { day: 0, open: null, close: null },
  { day: 1, open: "10:00", close: "22:00" },
  { day: 2, open: "10:00", close: "22:00" },
  { day: 3, open: "10:00", close: "22:00" },
  { day: 4, open: "10:00", close: "22:00" },
  { day: 5, open: "10:00", close: "22:00" },
  { day: 6, open: "10:00", close: "22:00" },
];

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [currentDayInfo, setCurrentDayInfo] = useState<Schedule>(businessHours[0]);
  const [showAllHours, setShowAllHours] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setMounted(true);
    
    const checkStatus = () => {
      const now = new Date();
      const currentDay = now.getDay();
      const todaySchedule = businessHours.find((h) => h.day === currentDay) || businessHours[0];
      
      setCurrentDayInfo(todaySchedule);

      if (!todaySchedule.open || !todaySchedule.close) {
        setIsOpen(false);
        return;
      }

      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const [openH, openM] = todaySchedule.open.split(":").map(Number);
      const [closeH, closeM] = todaySchedule.close.split(":").map(Number);
      
      const openMinutes = openH * 60 + openM;
      const closeMinutes = closeH * 60 + closeM;

      setIsOpen(currentMinutes >= openMinutes && currentMinutes < closeMinutes);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-20 bg-[#160B08] border-t border-athenas-dark/40 pt-16 pb-8 px-6 font-sans shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-30">
        
        <div className="mb-12 hover:scale-105 transition-all duration-300">
          <Image 
            src="/logo-athenas.png" 
            alt="Logo Clínica Athenas"
            width={240}
            height={64} 
            className="h-16 w-auto object-contain drop-shadow-[0_0_15px_rgba(185,74,48,0.5)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-5xl mb-16 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start space-y-3">
             <h3 className="text-[#FFF3EE] text-xl font-serif mb-2 tracking-wide">Clínica Athenas</h3>
             <p className="text-sm text-athenas-light/70 font-light leading-relaxed max-w-xs">
               {t.footer.about}
             </p>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-3">
            <h4 className="text-athenas-accent text-sm font-medium tracking-widest uppercase mb-1">
              {t.footer.locationTitle}
            </h4>
            <div className="flex items-start gap-3 text-athenas-light/70 font-light text-sm">
              <MapPin className="w-4 h-4 shrink-0 text-athenas-accent mt-1" />
              <span className="leading-relaxed">
                Rua Aurélia, 748 - Vila Romana (Lapa) <br/>
                São Paulo - SP
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-3">
            <h4 className="text-athenas-accent text-sm font-medium tracking-widest uppercase mb-1">
              {t.footer.hoursTitle}
            </h4>
            
            {mounted ? (
              <div className="flex flex-col items-center md:items-start w-full">
                <button 
                  onClick={() => setShowAllHours(!showAllHours)}
                  aria-expanded={showAllHours} 
                  className="flex items-start gap-3 group outline-none"
                >
                  <Clock className="w-4 h-4 shrink-0 text-athenas-accent mt-0.5" />
                  <div className="flex flex-col items-start text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-2 h-2 rounded-full ${isOpen ? "bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "bg-athenas-base shadow-[0_0_8px_rgba(107,31,31,0.8)]"}`} />
                      <span className={`text-xs font-medium uppercase tracking-wider ${isOpen ? "text-emerald-500" : "text-athenas-accent"}`}>
                        {isOpen ? t.footer.openNow : t.footer.closedNow}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-athenas-light/70 font-light text-sm group-hover:text-[#FFF3EE] transition-colors">
                      <span>
                        {t.footer.days[currentDayInfo.day]} • {!currentDayInfo.open || !currentDayInfo.close ? t.footer.closed : t.footer.fromTo(currentDayInfo.open, currentDayInfo.close)}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-athenas-accent/60 transition-transform duration-300 ${showAllHours ? "rotate-180" : ""}`} />
                    </div>
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-500 ease-in-out w-full ${showAllHours ? "max-h-75 mt-4 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="flex flex-col gap-2 p-4 bg-[#1A0D0A]/80 backdrop-blur-md rounded-xl border border-athenas-dark/40 text-xs text-athenas-light/70 font-light w-full max-w-70">
                    {businessHours.map((schedule) => (
                      <div key={schedule.day} className={`flex justify-between ${schedule.day === new Date().getDay() ? "text-athenas-accent font-medium" : ""}`}>
                        <span>{t.footer.days[schedule.day]}</span>
                        <span>{!schedule.open || !schedule.close ? t.footer.closed : `${schedule.open} - ${schedule.close}`}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-32 h-8 bg-[#1A0D0A] animate-pulse rounded" />
            )}
          </div>
        </div>

        <div className="w-full h-px bg-linear-to-r from-transparent via-athenas-dark/60 to-transparent mb-8" />

        <div className="flex flex-col items-center space-y-4 text-center w-full">
          <p className="text-[10px] md:text-xs text-athenas-light/80 font-light tracking-wider uppercase">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          
          <p className="text-[10px] md:text-xs text-athenas-light/80 tracking-[0.2em] font-light">
            <a 
              href="https://cstefani-desenvolvedor.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-athenas-accent transition-colors duration-300 group"
            >
              <span className="text-[#FFF3EE] font-medium group-hover:underline underline-offset-4">
                C.Stefani
              </span> - {t.footer.devRole}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}