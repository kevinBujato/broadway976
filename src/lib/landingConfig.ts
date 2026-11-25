export interface BilingualText {
  en: string;
  es: string;
}

export interface GlobalThemeConfig {
  fontPairing: "playfair_inter" | "classic_serif" | "modern_sans";
  primaryColor: string;
  accentColor: string;
  canvasBackground: string;
  borderRadius: "rounded-lg" | "rounded-xl" | "rounded-2xl";
}

export interface HeaderConfig {
  brandTop: string;
  brandSub: string;
  phone: string;
  showLanguageSwitcher: boolean;
  showEqualHousing: boolean;
  backgroundColor: string;
  textColor: string;
  sticky: boolean;
}

export interface FooterConfig {
  brand: string;
  legal: BilingualText;
  privacyLabel: BilingualText;
  termsLabel: BilingualText;
  showAdminLink: boolean;
  showEqualHousing: boolean;
  backgroundColor: string;
  textColor: string;
}

export type SectionType =
  | "hero"
  | "specs_bar"
  | "interior_upgrades"
  | "property_layout"
  | "walkthrough_booking"
  | "offer_banner"
  | "before_after"
  | "faq_list"
  | "rich_text";

export interface SectionStyle {
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  headingSize: "sm" | "md" | "lg" | "xl";
  paddingY: "compact" | "normal" | "spacious";
}

export interface HeroSettings {
  title: BilingualText;
  subtitle: BilingualText;
  dayImage: string;
  twilightImage: string;
  showDayTwilightToggle: boolean;
  virtualTourLabel: BilingualText;
  formBackgroundColor: string;
  formButtonLabel: BilingualText;
  formDisclaimer: BilingualText;
  locationAddress?: string;
}

export interface SpecItem {
  id: string;
  icon: "bed" | "bath" | "sqft" | "garage" | "pin" | "check";
  label: BilingualText;
}

export interface SpecsBarSettings {
  items: SpecItem[];
}

export interface UpgradeCardItem {
  id: string;
  title: BilingualText;
  desc: BilingualText;
  image: string;
  category: string;
}

export interface InteriorUpgradesSettings {
  heading: BilingualText;
  columns: 2 | 3;
  items: UpgradeCardItem[];
}

export interface MapPinItem {
  id: string;
  icon: "rail" | "parks" | "schools" | "dining";
  title: BilingualText;
  desc: BilingualText;
}

export interface PropertyLayoutSettings {
  heading: BilingualText;
  featuredImage: string;
  flowBadge: BilingualText;
  photoTitle: BilingualText;
  photoDesc: BilingualText;
  propertyBadge: BilingualText;
  commuterBadge: BilingualText;
  areaFooter: BilingualText;
  downloadBtnLabel: BilingualText;
  pdfUrl: string;
  pins: MapPinItem[];
}

export interface WalkthroughBookingSettings {
  heading: BilingualText;
  subheading: BilingualText;
  leftTitle: BilingualText;
  leftDesc: BilingualText;
  durationFooter: BilingualText;
  ctaInlineLabel: BilingualText;
  agentName: string;
  agentInitials: string;
  agentImage: string;
  agentRole: BilingualText;
  quote: BilingualText;
  warrantyTitle: BilingualText;
  warrantySub: BilingualText;
  showEqualHousingBadge: boolean;
}

export interface OfferBannerSettings {
  badge: BilingualText;
  heading: BilingualText;
  description: BilingualText;
  ctaLabel: BilingualText;
  highlightAmount: BilingualText;
}

export interface BeforeAfterSettings {
  heading: BilingualText;
  subheading: BilingualText;
  beforeLabel: BilingualText;
  afterLabel: BilingualText;
  beforeImage: string;
  afterImage: string;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface FaqListSettings {
  heading: BilingualText;
  subheading: BilingualText;
  items: FaqItem[];
}

export interface RichTextSettings {
  eyebrow: BilingualText;
  heading: BilingualText;
  body: BilingualText;
  ctaLabel: BilingualText;
  ctaHref: string;
}

export interface LandingSection {
  id: string;
  type: SectionType;
  name: string;
  visible: boolean;
  style: SectionStyle;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any>;
}

export interface LandingConfig {
  version: number;
  updatedAt: string;
  theme: GlobalThemeConfig;
  header: HeaderConfig;
  sections: LandingSection[];
  footer: FooterConfig;
}

export const SECTION_CATALOG: {
  type: SectionType;
  label: string;
  category: "Principal" | "Contenido" | "Conversión" | "Confianza";
  description: string;
}[] = [
  {
    type: "hero",
    label: "Hero Principal & Formulario",
    category: "Principal",
    description: "Título principal, subtítulo, formulario de leads y foto Día/Atardecer con Tour 3D.",
  },
  {
    type: "specs_bar",
    label: "Cinta de Especificaciones",
    category: "Principal",
    description: "Franja destacada con habitaciones, baños, pies cuadrados y garaje.",
  },
  {
    type: "interior_upgrades",
    label: "Interiores y Acabados",
    category: "Contenido",
    description: "Grilla de tarjetas visuales para cocina, sala, habitación principal u otros espacios.",
  },
  {
    type: "property_layout",
    label: "Distribución y Ubicación",
    category: "Contenido",
    description: "Fotografía de concepto abierto, mapa de puntos cercanos y descarga de brochure PDF.",
  },
  {
    type: "walkthrough_booking",
    label: "Calendario de Visitas y Agente",
    category: "Conversión",
    description: "Calendario interactivo (semana/mes, AM/PM) con formulario inline, testimonio y sellos.",
  },
  {
    type: "offer_banner",
    label: "Banner de Oferta / Incentivo",
    category: "Conversión",
    description: "Bloque promocional para destacar créditos de cierre, tasa preferencial o bonos.",
  },
  {
    type: "before_after",
    label: "Comparativa Antes / Después",
    category: "Confianza",
    description: "Deslizador visual comparativo entre una casa usada estándar y esta construcción nueva.",
  },
  {
    type: "faq_list",
    label: "Preguntas Frecuentes (FAQ)",
    category: "Confianza",
    description: "Acordeón interactivo para resolver dudas comunes sobre HOA, transporte y garantía.",
  },
  {
    type: "rich_text",
    label: "Bloque de Texto / Garantía",
    category: "Contenido",
    description: "Sección editorial flexible para anuncios, garantías o detalles de construcción.",
  },
];

export function getDefaultSectionSettings(type: SectionType): {
  name: string;
  style: SectionStyle;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any>;
} {
  switch (type) {
    case "hero":
      return {
        name: "Hero Principal",
        style: {
          backgroundColor: "#ffffff",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          title: {
            en: "Stunning 3-Bed, 2.5-Bath Turnkey Home in Boston",
            es: "Espectacular Casa Turnkey de 3 Hab. y 2.5 Baños en Boston",
          },
          subtitle: {
            en: "Steps from MBTA, top schools & dining. Includes private 2-car parking and modern upgrades.",
            es: "A pasos del tren MBTA, los mejores colegios y restaurantes. Incluye garaje privado para 2 autos y acabados modernos.",
          },
          dayImage: "/images/property/hero-daylight.jpg",
          twilightImage: "/images/property/hero-twilight.jpg",
          showDayTwilightToggle: true,
          virtualTourLabel: {
            en: "Take a 3D Virtual Tour",
            es: "Ver Tour Virtual 3D",
          },
          formBackgroundColor: "#0b1528",
          formButtonLabel: {
            en: "SCHEDULE PRIVATE SHOWING & GET DETAILS",
            es: "AGENDAR VISITA PRIVADA Y RECIBIR DETALLES",
          },
          formDisclaimer: {
            en: "By submitting, you consent to receive calls and texts from Boston Premier Living. TCPA compliant. Reply STOP to unsubscribe.",
            es: "Al enviar, autoriza recibir llamadas y mensajes de texto de Boston Premier Living. Cumplimiento TCPA. Responda STOP para cancelar.",
          },
        } satisfies HeroSettings,
      };

    case "specs_bar":
      return {
        name: "Cinta de Especificaciones",
        style: {
          backgroundColor: "#0b1528",
          textColor: "#ffffff",
          accentColor: "#d95a32",
          headingSize: "md",
          paddingY: "compact",
        },
        settings: {
          items: [
            { id: "sp1", icon: "bed", label: { en: "3 Bedrooms", es: "3 Habitaciones" } },
            { id: "sp2", icon: "bath", label: { en: "2.5 Bathrooms", es: "2.5 Baños" } },
            { id: "sp3", icon: "sqft", label: { en: "2,592 Sq Ft", es: "2,592 Sq Ft" } },
            { id: "sp4", icon: "garage", label: { en: "2 Car Garage", es: "Garaje 2 Autos" } },
          ],
        } satisfies SpecsBarSettings,
      };

    case "interior_upgrades":
      return {
        name: "Interiores y Acabados",
        style: {
          backgroundColor: "#ffffff",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          heading: {
            en: "Interior & Luxury Upgrades",
            es: "Interiores y Acabados de Lujo",
          },
          columns: 3,
          items: [
            {
              id: "up1",
              title: { en: "Chef's Kitchen", es: "Cocina de Chef" },
              desc: {
                en: "Modern kitchen with premium quartz countertops, center breakfast island, and soft-close shaker cabinetry.",
                es: "Cocina moderna con encimeras de cuarzo premium, isla central de desayuno y gabinetes shaker de cierre suave.",
              },
              image: "/images/property/kitchen-main.jpg",
              category: "Kitchen & Dining",
            },
            {
              id: "up2",
              title: { en: "Bright Living Spaces", es: "Espacios Sociales Iluminados" },
              desc: {
                en: "Bright open-concept living area with engineered hardwood flooring, abundant natural light, and elegant finishes.",
                es: "Amplia sala de concepto abierto con pisos de madera noble, abundante luz natural y acabados elegantes.",
              },
              image: "/images/property/living-room.jpg",
              category: "Living Spaces",
            },
            {
              id: "up3",
              title: { en: "Private Primary Suite", es: "Suite Principal Privada" },
              desc: {
                en: "Quiet owner sanctuary featuring plush carpeting, generous walk-in closet, and spa-inspired master en-suite bath.",
                es: "Refugio privado con alfombra de lujo, amplio vestidor walk-in y baño principal tipo spa en suite.",
              },
              image: "/images/property/master-bedroom.jpg",
              category: "Bedrooms & Baths",
            },
          ],
        } satisfies InteriorUpgradesSettings,
      };

    case "property_layout":
      return {
        name: "Distribución y Ubicación",
        style: {
          backgroundColor: "#faf8f5",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          heading: {
            en: "In-Depth Property Layout",
            es: "Distribución Detallada de la Propiedad",
          },
          featuredImage: "/images/property/dining-room.jpg",
          flowBadge: {
            en: "Open-Concept Layout Flow",
            es: "Distribución Concepto Abierto",
          },
          photoTitle: {
            en: "Dining & Social Living Area",
            es: "Comedor y Área Social",
          },
          photoDesc: {
            en: "Seamless fluid connection between chef's kitchen, dining room, and family spaces.",
            es: "Conexión fluida entre la cocina de chef, el comedor formal y las áreas familiares.",
          },
          propertyBadge: {
            en: "976 Broadway (Colonial)",
            es: "976 Broadway (Colonial)",
          },
          commuterBadge: {
            en: "Boston Commuter Line",
            es: "Línea Suburbana a Boston",
          },
          areaFooter: {
            en: "Haverhill • Greater Boston Metro Area",
            es: "Haverhill • Área Metropolitana de Boston",
          },
          downloadBtnLabel: {
            en: "Download Full Brochure & Floor Plan",
            es: "Descargar Brochure y Planos Completos",
          },
          pdfUrl: "/documents/976-Broadway-Floor-Plans.pdf",
          pins: [
            {
              id: "pin1",
              icon: "rail",
              title: { en: "MBTA Commuter Rail", es: "Tren MBTA Commuter Rail" },
              desc: { en: "Express to Boston North Station", es: "Expreso a Boston North Station" },
            },
            {
              id: "pin2",
              icon: "parks",
              title: { en: "Parks & Country Club", es: "Parques y Club de Golf" },
              desc: { en: "Bradford Country Club & River", es: "Bradford Country Club y Río" },
            },
            {
              id: "pin3",
              icon: "schools",
              title: { en: "Top Rated Schools", es: "Colegios Destacados" },
              desc: { en: "5 mins from property", es: "A 5 min de la propiedad" },
            },
            {
              id: "pin4",
              icon: "dining",
              title: { en: "Dining & Retail", es: "Gastronomía y Comercios" },
              desc: { en: "Downtown cafes & Whole Foods", es: "Cafés céntricos y Whole Foods" },
            },
          ],
        } satisfies PropertyLayoutSettings,
      };

    case "walkthrough_booking":
      return {
        name: "Calendario de Visitas y Agente",
        style: {
          backgroundColor: "#ffffff",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          heading: {
            en: "Book Your Private Walk-Through",
            es: "Reserva Tu Recorrido Privado",
          },
          subheading: {
            en: "Choose a day, full week, or any available date this month — morning or afternoon — and confirm right here",
            es: "Elige un día, una semana completa o cualquier fecha disponible del mes — mañana o tarde — y confirma aquí mismo",
          },
          leftTitle: {
            en: "Schedule Your On-Site or Virtual Tour",
            es: "Agenda Tu Visita Presencial o Virtual",
          },
          leftDesc: {
            en: "1-on-1 VIP walk-through with listing specialist Joel Rubiera at 976 Broadway.",
            es: "Recorrido VIP 1 a 1 con el especialista Joel Rubiera en 976 Broadway.",
          },
          durationFooter: {
            en: "30 Min Private Walk-Through • 976 Broadway, Haverhill MA",
            es: "Recorrido Privado de 30 Min • 976 Broadway, Haverhill MA",
          },
          ctaInlineLabel: {
            en: "Enter Your Details & Confirm Here",
            es: "Ingresa Tus Datos y Confirma Aquí",
          },
          agentName: "Joel Rubiera",
          agentInitials: "JR",
          agentImage: "",
          agentRole: {
            en: "Real Estate Specialist • Boston Metro",
            es: "Especialista Inmobiliario • Boston Metro",
          },
          quote: {
            en: "Outstanding service in Greater Boston from the builder and real estate specialist. True turnkey quality backed by a 12-month warranty.",
            es: "Excelente servicio en Boston con su constructora y su especialista inmobiliario. Calidad llave en mano respaldada por 12 meses de garantía.",
          },
          warrantyTitle: {
            en: "BUILDER WARRANTY",
            es: "GARANTÍA DE OBRA",
          },
          warrantySub: {
            en: "12-Month Guarantee",
            es: "Garantía de 12 Meses",
          },
          showEqualHousingBadge: true,
        } satisfies WalkthroughBookingSettings,
      };

    case "offer_banner":
      return {
        name: "Banner de Oferta / Incentivo",
        style: {
          backgroundColor: "#0b1528",
          textColor: "#ffffff",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          badge: {
            en: "Limited-Time Builder Credit",
            es: "Incentivo de Constructora por Tiempo Limitado",
          },
          heading: {
            en: "Up to $15,000 Closing Cost Credit or 2-1 Rate Buydown",
            es: "Hasta $15,000 en Crédito de Cierre o Reducción de Tasa 2-1",
          },
          description: {
            en: "Apply this exclusive credit toward closing costs or lower your mortgage interest rate during your first two years.",
            es: "Aplica este crédito exclusivo a tus gastos de cierre o reduce tu tasa hipotecaria durante los dos primeros años.",
          },
          ctaLabel: {
            en: "Claim Closing Incentive",
            es: "Solicitar Beneficio de Cierre",
          },
          highlightAmount: {
            en: "$15,000 Buyer Credit",
            es: "$15,000 Crédito",
          },
        } satisfies OfferBannerSettings,
      };

    case "before_after":
      return {
        name: "Comparativa Antes / Después",
        style: {
          backgroundColor: "#0f1d36",
          textColor: "#ffffff",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          heading: {
            en: "Typical Resale vs. 976 Broadway Turnkey",
            es: "Casa Usada Promedio vs. 976 Broadway Turnkey",
          },
          subheading: {
            en: "Slide to compare outdated Boston housing stock against brand-new 2026 energy-efficient finishes.",
            es: "Desliza para comparar una propiedad antigua de Boston frente a acabados nuevos 2026.",
          },
          beforeLabel: {
            en: "BEFORE: Typical 1970s Resale",
            es: "ANTES: Casa Usada Típica",
          },
          afterLabel: {
            en: "AFTER: 976 Broadway Turnkey",
            es: "DESPUÉS: 976 Broadway Turnkey",
          },
          beforeImage: "/images/property/living-room.jpg",
          afterImage: "/images/property/kitchen-main.jpg",
        } satisfies BeforeAfterSettings,
      };

    case "faq_list":
      return {
        name: "Preguntas Frecuentes (FAQ)",
        style: {
          backgroundColor: "#faf8f5",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          heading: {
            en: "Frequently Asked Questions",
            es: "Preguntas Frecuentes",
          },
          subheading: {
            en: "Everything you need to know about 976 Broadway, HOA, commute, and the 12-month warranty.",
            es: "Todo lo que necesitas saber sobre 976 Broadway, HOA, transporte a Boston y garantía de 12 meses.",
          },
          items: [
            {
              id: "faq1",
              question: {
                en: "Is there a Homeowners Association (HOA) fee?",
                es: "¿Tiene cuota de administración o HOA?",
              },
              answer: {
                en: "No. 976 Broadway is 100% fee-simple single-family ownership with zero HOA or condo fees.",
                es: "No. 976 Broadway es propiedad unifamiliar independiente con $0 en cuotas de HOA o condominio.",
              },
            },
            {
              id: "faq2",
              question: {
                en: "What does the 12-Month Builder Warranty cover?",
                es: "¿Qué cubre la garantía de 12 meses de la constructora?",
              },
              answer: {
                en: "It covers HVAC heating and cooling, electrical systems, plumbing, roofing, and structural workmanship with $0 deductible.",
                es: "Cubre climatización HVAC, electricidad, plomería, techo y acabados estructurales con $0 deducible.",
              },
            },
          ],
        } satisfies FaqListSettings,
      };

    case "rich_text":
    default:
      return {
        name: "Bloque de Texto / Garantía",
        style: {
          backgroundColor: "#ffffff",
          textColor: "#0b1528",
          accentColor: "#d95a32",
          headingSize: "lg",
          paddingY: "normal",
        },
        settings: {
          eyebrow: {
            en: "12-Month Builder Guarantee",
            es: "Garantía de 12 Meses",
          },
          heading: {
            en: "Move In With Complete Peace of Mind",
            es: "Múdate con Total Tranquilidad",
          },
          body: {
            en: "Built to 2026 Massachusetts Stretch Energy Code standards with dual-zone HVAC, designer quartz finishes, and a full 12-month warranty.",
            es: "Construida bajo el código energético de Massachusetts 2026 con climatización dual, acabados en cuarzo y garantía completa de 12 meses.",
          },
          ctaLabel: {
            en: "Schedule Private Showing",
            es: "Agendar Visita Privada",
          },
          ctaHref: "#schedule-tour",
        } satisfies RichTextSettings,
      };
  }
}

export const DEFAULT_LANDING_CONFIG: LandingConfig = {
  version: 1,
  updatedAt: new Date(0).toISOString(),
  theme: {
    fontPairing: "playfair_inter",
    primaryColor: "#0b1528",
    accentColor: "#d95a32",
    canvasBackground: "#ffffff",
    borderRadius: "rounded-xl",
  },
  header: {
    brandTop: "BOSTON",
    brandSub: "PREMIER LIVING",
    phone: "(617) 388-9697",
    showLanguageSwitcher: true,
    showEqualHousing: true,
    backgroundColor: "#ffffff",
    textColor: "#0b1528",
    sticky: true,
  },
  sections: [
    {
      id: "hero_main",
      type: "hero",
      visible: true,
      ...getDefaultSectionSettings("hero"),
    },
    {
      id: "specs_bar_main",
      type: "specs_bar",
      visible: true,
      ...getDefaultSectionSettings("specs_bar"),
    },
    {
      id: "interior_upgrades_main",
      type: "interior_upgrades",
      visible: true,
      ...getDefaultSectionSettings("interior_upgrades"),
    },
    {
      id: "property_layout_main",
      type: "property_layout",
      visible: true,
      ...getDefaultSectionSettings("property_layout"),
    },
    {
      id: "walkthrough_booking_main",
      type: "walkthrough_booking",
      visible: true,
      ...getDefaultSectionSettings("walkthrough_booking"),
    },
  ],
  footer: {
    brand: "Boston Premier Living:",
    legal: {
      en: "976 Broadway, Haverhill, MA 01832. All dimensions, architectural layouts, and visual representations are deemed reliable but should be independently verified. Subject to prior sale or inventory availability. Privacy Consent: By submitting the form, you authorize contact via phone call or SMS (TCPA & ADA compliant). Reply STOP to unsubscribe.",
      es: "976 Broadway, Haverhill, MA 01832. Todas las dimensiones, planos arquitectónicos y representaciones visuales se consideran confiables pero deben verificarse de manera independiente. Sujeto a disponibilidad de inventario. Consentimiento de privacidad: Al enviar el formulario, autoriza el contacto por llamada o SMS (cumplimiento TCPA y ADA). Responda STOP para cancelar.",
    },
    privacyLabel: { en: "Privacy Policy", es: "Política de Privacidad" },
    termsLabel: { en: "Terms of Service", es: "Términos de Servicio" },
    showAdminLink: true,
    showEqualHousing: true,
    backgroundColor: "#0b1528",
    textColor: "#94a3b8",
  },
};
