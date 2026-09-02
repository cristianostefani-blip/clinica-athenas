"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";

// ==========================================
// A FÁBRICA: DADOS DE CONTATO (WHITE FLAG)
// ==========================================
const WHATSAPP_CONFIG = {
  number: "5511945102719",
  defaultMessage: "Olá! Gostaria de agendar um atendimento na Clínica Athenas.",
};

interface WhatsAppButtonProps {
  buttonLocation: string;
  label?: string;
  className?: string;
}

// ==========================================
// LÓGICA INTERNA: RASTREAMENTO SILENCIOSO
// ==========================================
function ButtonLogic({ buttonLocation, label = "Agendar WhatsApp", className = "" }: WhatsAppButtonProps) {
  const searchParams = useSearchParams();

  const handleWhatsAppClick = () => {
    const source = searchParams.get("utm_source") || "organico";
    const campaign = searchParams.get("utm_campaign") || "direto";

    if (typeof window !== "undefined") {
      // Bypass de tipagem para evitar conflitos com @next/third-parties no build da Vercel
      const w = window as any;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "whatsapp_click",
        button_location: buttonLocation,
        utm_source: source,
        utm_campaign: campaign,
      });
    }

    const encodedMessage = encodeURIComponent(WHATSAPP_CONFIG.defaultMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <button 
      onClick={handleWhatsAppClick} 
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 outline-none focus:ring-2 focus:ring-athenas-accent/50 bg-athenas-base text-[#FFF3EE] hover:bg-athenas-dark shadow-[0_0_20px_-5px_rgba(185,74,48,0.4)] ${className}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      {label}
    </button>
  );
}

// ==========================================
// COMPONENTE EXPORTADO COM PROTEÇÃO SUSPENSE
// ==========================================
export function WhatsAppButton(props: WhatsAppButtonProps) {
  return (
    <Suspense 
      fallback={
        <button className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide bg-athenas-base text-[#FFF3EE] opacity-70 ${props.className || ""}`}>
          <MessageCircle className="w-5 h-5 shrink-0" />
          {props.label || "Agendar WhatsApp"}
        </button>
      }
    >
      <ButtonLogic {...props} />
    </Suspense>
  );
}