export type Language = "pt" | "en" | "es";

export const translations = {
  pt: {
    whatsapp: {
      defaultMessage: "Olá! Gostaria de agendar um atendimento na Clínica Athenas.",
      fallbackLabel: "Agendar WhatsApp",
    },
    navbar: {
      bookSession: "Agendar Sessão",
      bookNow: "Agendar Agora",
      clinic: "A Clínica",
      experiences: "Experiências",
      specialists: "Especialistas",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
    },
    hero: {
      badge: "Experiências Sensoriais",
      titleLight: "Reconexão e",
      titleBold: "Descompressão",
      description:
        "Um ambiente preparado para o seu deleite visual e corporal. Permita-se vivenciar protocolos exclusivos de bem estar e relaxamento.",
      cta: "Agendar Horário",
    },
    features: {
      titlePrefix: "Nossos",
      titleHighlight: "Pilares",
      subtitle: "A fundação de um atendimento que transcende a massagem tradicional.",
      items: [
        {
          title: "Deleite Visual",
          description:
            "Cada detalhe do nosso ambiente foi projetado para agradar aos olhos e iniciar o seu relaxamento antes mesmo do primeiro toque.",
        },
        {
          title: "Privacidade Absoluta",
          description:
            "Seu momento é sagrado. Garantimos discrição total para que sua experiência seja vivida com tranquilidade.",
        },
        {
          title: "Toque Humanizado",
          description:
            "Profissionais selecionadas não apenas pela técnica impecável, mas pela capacidade de criar conexões genuínas e acolhedoras.",
        },
      ],
    },
    services: {
      titlePrefix: "Menu de",
      titleHighlight: "Experiências",
      subtitle: "Escolha o seu nível de imersão.",
      cta: "Reservar Experiência",
      items: {
        athenas: {
          title: "Athenas",
          description:
            "Nossa assinatura exclusiva. Uma imersão que combina manobras fluidas e envolventes para proporcionar relaxamento intenso e desconexão total da rotina.",
        },
        mix: {
          title: "Mix",
          description:
            "Protocolo corporal desenvolvido para aliviar tensões crônicas, promover relaxamento muscular profundo e restaurar o equilíbrio absoluto entre corpo e mente.",
        },
        dionisio: {
          title: "Dionísio",
          description:
            "Direcionado ao alívio de tensões profundas. Utiliza técnicas específicas para promover conforto máximo, restaurar a vitalidade e proporcionar relaxamento extremo.",
        },
        "four-hands": {
          title: "Four Hands",
          description:
            "Sincronia perfeita. Terapia executada a quatro mãos que amplia exponencialmente a descompressão sensorial, guiando o corpo a um estado meditativo.",
        },
        artemis: {
          title: "Ártemis",
          description:
            "Experiência terapêutica com pedras aquecidas e ventosaterapia. Estimula a circulação, dissolve nódulos de tensão e entrega um relaxamento revigorante.",
        },
      },
    },
    infrastructure: {
      eyebrow: "O Refúgio",
      titlePrefix: "Privacidade absoluta em",
      titleHighlight: "cada detalhe.",
      description:
        "Desenhado para ser o seu Spa urbano. Nossa infraestrutura combina design sensorial e iluminação intimista para garantir que sua única preocupação seja relaxar e se desconectar do mundo exterior.",
      pillar1Title: "Sigilo Garantido",
      pillar1Desc: "Atendimento discreto do início ao fim da sua jornada.",
      pillar2Title: "Alto Padrão",
      pillar2Desc: "Salas climatizadas, toalhas premium e conforto absoluto.",
      prevPhoto: "Ver foto anterior do ambiente",
      nextPhoto: "Ver próxima foto do ambiente",
    },
    teamCta: {
      badge: "Atendimento Exclusivo",
      title: "Conheça Nossas Especialistas",
      description:
        "Profissionais altamente qualificadas, dedicadas a proporcionar a melhor experiência de relaxamento e renovação para o seu corpo e mente.",
      cta: "Ver Disponibilidade",
    },
    footer: {
      about:
        "Um refúgio urbano desenhado para a sua reconexão. Ambiente climatizado, privacidade absoluta e protocolos exclusivos.",
      locationTitle: "Localização",
      hoursTitle: "Expediente",
      openNow: "Aberto Agora",
      closedNow: "Fechado Agora",
      closed: "Fechado",
      fromTo: (open: string, close: string) => `das ${open} às ${close}`,
      days: [
        "Domingo",
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
      ],
      rights: "Clínica Athenas. Todos os direitos reservados.",
      devRole: "Especialista em Soluções WEB",
    },
  },

  en: {
    whatsapp: {
      defaultMessage: "Hello! I would like to book an appointment at Clínica Athenas.",
      fallbackLabel: "Book on WhatsApp",
    },
    navbar: {
      bookSession: "Book Session",
      bookNow: "Book Now",
      clinic: "The Clinic",
      experiences: "Experiences",
      specialists: "Specialists",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      badge: "Sensory Experiences",
      titleLight: "Reconnection and",
      titleBold: "Decompression",
      description:
        "An environment crafted for your visual and physical delight. Allow yourself to experience exclusive wellness and relaxation protocols.",
      cta: "Book Appointment",
    },
    features: {
      titlePrefix: "Our",
      titleHighlight: "Pillars",
      subtitle: "The foundation of a service that transcends traditional massage.",
      items: [
        {
          title: "Visual Delight",
          description:
            "Every detail of our space was designed to please the eyes and begin your relaxation even before the first touch.",
        },
        {
          title: "Absolute Privacy",
          description:
            "Your moment is sacred. We guarantee total discretion so your experience is lived with complete peace of mind.",
        },
        {
          title: "Humanized Touch",
          description:
            "Professionals selected not only for impeccable technique, but for their ability to create genuine and welcoming connections.",
        },
      ],
    },
    services: {
      titlePrefix: "Menu of",
      titleHighlight: "Experiences",
      subtitle: "Choose your level of immersion.",
      cta: "Book Experience",
      items: {
        athenas: {
          title: "Athenas",
          description:
            "Our exclusive signature. An immersion combining fluid, enveloping maneuvers to deliver intense relaxation and total disconnection from routine.",
        },
        mix: {
          title: "Mix",
          description:
            "Body protocol designed to relieve chronic tension, promote deep muscular relaxation, and restore absolute balance between body and mind.",
        },
        dionisio: {
          title: "Dionísio",
          description:
            "Focused on relieving deep tension. Uses specific techniques to promote maximum comfort, restore vitality, and deliver extreme relaxation.",
        },
        "four-hands": {
          title: "Four Hands",
          description:
            "Perfect synchrony. Four-hand therapy that exponentially amplifies sensory decompression, guiding the body into a meditative state.",
        },
        artemis: {
          title: "Ártemis",
          description:
            "Therapeutic experience with heated stones and cupping therapy. Stimulates circulation, dissolves tension knots, and delivers invigorating relaxation.",
        },
      },
    },
    infrastructure: {
      eyebrow: "The Sanctuary",
      titlePrefix: "Absolute privacy in",
      titleHighlight: "every detail.",
      description:
        "Designed to be your urban Spa. Our infrastructure combines sensory design and intimate lighting to ensure your only concern is to relax and disconnect from the outside world.",
      pillar1Title: "Guaranteed Discretion",
      pillar1Desc: "Discreet service from the beginning to the end of your journey.",
      pillar2Title: "High Standard",
      pillar2Desc: "Climate-controlled rooms, premium towels, and absolute comfort.",
      prevPhoto: "View previous space photo",
      nextPhoto: "View next space photo",
    },
    teamCta: {
      badge: "Exclusive Service",
      title: "Meet Our Specialists",
      description:
        "Highly qualified professionals dedicated to providing the finest relaxation and renewal experience for your body and mind.",
      cta: "Check Availability",
    },
    footer: {
      about:
        "An urban sanctuary designed for your reconnection. Climate-controlled environment, absolute privacy, and exclusive protocols.",
      locationTitle: "Location",
      hoursTitle: "Business Hours",
      openNow: "Open Now",
      closedNow: "Closed Now",
      closed: "Closed",
      fromTo: (open: string, close: string) => `${open} to ${close}`,
      days: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      rights: "Clínica Athenas. All rights reserved.",
      devRole: "WEB Solutions Specialist",
    },
  },

  es: {
    whatsapp: {
      defaultMessage: "¡Hola! Me gustaría agendar una cita en Clínica Athenas.",
      fallbackLabel: "Agendar por WhatsApp",
    },
    navbar: {
      bookSession: "Agendar Sesión",
      bookNow: "Agendar Ahora",
      clinic: "La Clínica",
      experiences: "Experiencias",
      specialists: "Especialistas",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
    },
    hero: {
      badge: "Experiencias Sensoriales",
      titleLight: "Reconexión y",
      titleBold: "Descompresión",
      description:
        "Un ambiente preparado para su deleite visual y corporal. Permítase vivir protocolos exclusivos de bienestar y relajación.",
      cta: "Agendar Cita",
    },
    features: {
      titlePrefix: "Nuestros",
      titleHighlight: "Pilares",
      subtitle: "La base de una atención que trasciende el masaje tradicional.",
      items: [
        {
          title: "Deleite Visual",
          description:
            "Cada detalle de nuestro ambiente fue diseñado para agradar a la vista e iniciar su relajación incluso antes del primer toque.",
        },
        {
          title: "Privacidad Absoluta",
          description:
            "Su momento es sagrado. Garantizamos total discreción para que viva su experiencia con plena tranquilidad.",
        },
        {
          title: "Toque Humanizado",
          description:
            "Profesionales seleccionadas no solo por su técnica impecable, sino por su capacidad de crear conexiones genuinas y acogedoras.",
        },
      ],
    },
    services: {
      titlePrefix: "Menú de",
      titleHighlight: "Experiencias",
      subtitle: "Elija su nivel de inmersión.",
      cta: "Reservar Experiencia",
      items: {
        athenas: {
          title: "Athenas",
          description:
            "Nuestra firma exclusiva. Una inmersión que combina maniobras fluidas y envolventes para brindar relajación intensa y desconexión total de la rutina.",
        },
        mix: {
          title: "Mix",
          description:
            "Protocolo corporal desarrollado para aliviar tensiones crónicas, promover una relajación muscular profunda y restaurar el equilibrio entre cuerpo y mente.",
        },
        dionisio: {
          title: "Dionísio",
          description:
            "Enfocado en el alivio de tensiones profundas. Utiliza técnicas específicas para promover el máximo confort, restaurar la vitalidad y brindar relajación extrema.",
        },
        "four-hands": {
          title: "Four Hands",
          description:
            "Sincronía perfecta. Terapia ejecutada a cuatro manos que amplía exponencialmente la descompresión sensorial, guiando el cuerpo a un estado meditativo.",
        },
        artemis: {
          title: "Ártemis",
          description:
            "Experiencia terapéutica con piedras calientes y ventosaterapia. Estimula la circulación, disuelve nudos de tensión y ofrece una relajación revitalizante.",
        },
      },
    },
    infrastructure: {
      eyebrow: "El Refugio",
      titlePrefix: "Privacidad absoluta en",
      titleHighlight: "cada detalle.",
      description:
        "Diseñado para ser su Spa urbano. Nuestra infraestructura combina diseño sensorial e iluminación íntima para garantizar que su única preocupación sea relajarse y desconectarse del mundo exterior.",
      pillar1Title: "Discreción Garantizada",
      pillar1Desc: "Atención discreta de principio a fin de su experiencia.",
      pillar2Title: "Alto Estándar",
      pillar2Desc: "Salas climatizadas, toallas premium y confort absoluto.",
      prevPhoto: "Ver foto anterior del ambiente",
      nextPhoto: "Ver siguiente foto del ambiente",
    },
    teamCta: {
      badge: "Atención Exclusiva",
      title: "Conozca a Nuestras Especialistas",
      description:
        "Profesionales altamente calificadas, dedicadas a brindar la mejor experiencia de relajación y renovación para su cuerpo y mente.",
      cta: "Ver Disponibilidad",
    },
    footer: {
      about:
        "Un refugio urbano diseñado para su reconexión. Ambiente climatizado, privacidad absoluta y protocolos exclusivos.",
      locationTitle: "Ubicación",
      hoursTitle: "Horario",
      openNow: "Abierto Ahora",
      closedNow: "Cerrado Ahora",
      closed: "Cerrado",
      fromTo: (open: string, close: string) => `de ${open} a ${close}`,
      days: [
        "Domingo",
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado",
      ],
      rights: "Clínica Athenas. Todos los derechos reservados.",
      devRole: "Especialista en Soluciones WEB",
    },
  },
} as const;