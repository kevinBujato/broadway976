"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Lang = "en" | "es";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const COPY = {
  en: {
    header: {
      brandTop: "BOSTON",
      brandSub: "PREMIER LIVING",
      equalHousing: "Equal Housing Opportunity",
      switchEn: "English (US)",
      switchEs: "Español",
    },
    hero: {
      title: "Stunning 3-Bed, 2.5-Bath Turnkey Home in Boston",
      subtitle:
        "Steps from MBTA, top schools & dining. Includes private 2-car parking and modern upgrades.",
    },
    heroVisual: {
      day: "Day",
      twilight: "Twilight",
      virtualTour: "Take a 3D Virtual Tour",
    },
    specs: {
      beds: "3 Bedrooms",
      baths: "2.5 Bathrooms",
      sqft: "2,592 Sq Ft",
      garage: "2 Car Garage",
    },
    form: {
      fullNamePlaceholder: "Full Name",
      phonePlaceholder: "Mobile Number (SMS verification)",
      emailPlaceholder: "Email Address (For property details)",
      visitDateLabel: "Preferred Visit Date",
      visitTimeLabel: "Preferred Time",
      visitTimeOptions: [
        { value: "Morning (9:00 AM - 12:00 PM)", label: "Morning (9 AM – 12 PM)" },
        { value: "Afternoon (1:00 PM - 5:00 PM)", label: "Afternoon (1 PM – 5 PM)" },
        { value: "Evening (5:00 PM - 7:00 PM)", label: "Evening (5 PM – 7 PM)" },
        { value: "Flexible Time", label: "Flexible Time" },
      ],
      preApprovalLabel: "Are you pre-approved for a mortgage?",
      preApprovalOptions: [
        { value: "Yes - Pre-Approved", label: "Yes - Pre-Approved" },
        { value: "Cash Buyer", label: "Cash Buyer" },
        { value: "Working with Lender", label: "Working with a Lender" },
        { value: "Need Financing Assistance", label: "Need Financing Assistance" },
      ],
      submitDefault: "SCHEDULE PRIVATE SHOWING & GET DETAILS",
      submitInline: "CONFIRM PRIVATE WALK-THROUGH",
      submitting: "Scheduling...",
      disclaimer:
        "By submitting, you consent to receive calls and texts from Boston Premier Living. TCPA compliant. Reply STOP to unsubscribe.",
      errors: {
        nameRequired: "Full name is required",
        nameLength: "Must be at least 2 characters",
        phoneRequired: "Mobile number is required for SMS confirmation",
        phoneInvalid: "Please enter a valid 10-digit US phone number",
        emailRequired: "Email is required to send property packet",
        emailInvalid: "Please enter a valid email address",
        dateRequired: "Please select a preferred visit date",
        serverGeneric: "Failed to schedule showing. Please check details.",
        networkError: "Network error connecting to lead service. Please call (617) 388-9697.",
      },
      success: {
        title: "Showing Scheduled!",
        thankYou: "Thank you,",
        received: "Listing specialist Joel Rubiera has received your private tour request",
        forDate: "for",
        forProperty: "for 976 Broadway, Haverhill, MA",
        emailVerifyTitle: "Live Email Delivery Verification",
        emailDispatched: "Notification dispatched to joelrubiera@gmail.com.",
        inspectEmail: "Inspect Delivered Email (Ethereal Preview)",
        callNow: "Call Specialist Now",
        changeReset: "Change Date / Reset",
        reset: "Reset",
      },
      changeDateTime: "Change Date & Time",
    },
    upgrades: {
      heading: "Interior & Luxury Upgrades",
      items: [
        {
          title: "Chef's Kitchen",
          desc: "Modern kitchen with premium quartz countertops, center breakfast island, and soft-close shaker cabinetry.",
          image: "/images/property/kitchen-main.jpg",
          category: "Kitchen & Dining",
        },
        {
          title: "Bright Living Spaces",
          desc: "Bright open-concept living area with engineered hardwood flooring, abundant natural light, and elegant finishes.",
          image: "/images/property/living-room.jpg",
          category: "Living Spaces",
        },
        {
          title: "Private Primary Suite",
          desc: "Quiet owner sanctuary featuring plush carpeting, generous walk-in closet, and spa-inspired master en-suite bath.",
          image: "/images/property/master-bedroom.jpg",
          category: "Bedrooms & Baths",
        },
      ],
    },
    layout: {
      heading: "In-Depth Property Layout",
      flowBadge: "Open-Concept Layout Flow",
      photoTitle: "Dining & Social Living Area",
      photoDesc: "Seamless fluid connection between chef's kitchen, dining room, and family spaces.",
      propertyBadge: "976 Broadway (Colonial)",
      commuterBadge: "Boston Commuter Line",
      pins: {
        railTitle: "MBTA Commuter Rail",
        railDesc: "Express to Boston North Station",
        parksTitle: "Parks & Country Club",
        parksDesc: "Bradford Country Club & River",
        schoolsTitle: "Top Rated Schools",
        schoolsDesc: "5 mins from property",
        diningTitle: "Dining & Retail",
        diningDesc: "Downtown cafes & Whole Foods",
      },
      areaFooter: "Haverhill • Greater Boston Metro Area",
      downloadBtn: "Get Full Property Details & Book a Tour",
    },
    booking: {
      heading: "Book Your Private Walk-Through",
      subheading:
        "Choose a day, full week, or any available date this month — morning or afternoon — and confirm right here",
      calendlyBrand: "Calendly",
      leftTitle: "Schedule Your On-Site or Virtual Tour",
      leftDesc: "1-on-1 VIP walk-through with listing specialist Joel Rubiera at 976 Broadway.",
      selectedLabel: "Your Selected Showing",
      durationFooter: "30 Min Private Walk-Through • 976 Broadway, Haverhill MA",
      weekView: "Week View",
      fullMonth: "Full Month",
      fullWeekLabel: "Full Week",
      flexiblePrefix: "Flexible: Choose Entire Week",
      timeOfDayLabel: "Preferred Time of Day",
      morning: "Morning (AM)",
      afternoon: "Afternoon (PM)",
      morningShort: "Morning",
      afternoonShort: "Afternoon",
      flexibleAm: "Flexible AM",
      flexiblePm: "Flexible PM",
      ctaInline: "Enter Your Details & Confirm Here",
      quote:
        "Outstanding service in Greater Boston from the builder and real estate specialist. True turnkey quality backed by a 12-month warranty.",
      agentRole: "Real Estate Specialist • Boston Metro",
      warrantyTitle: "BUILDER WARRANTY",
      warrantySub: "12-Month Guarantee",
      equalTitle: "EQUAL HOUSING",
      equalSub: "Opportunity",
    },
    footer: {
      brand: "Boston Premier Living:",
      legal:
        "976 Broadway, Haverhill, MA 01832. All dimensions, architectural layouts, and visual representations are deemed reliable but should be independently verified. Subject to prior sale or inventory availability. Privacy Consent: By submitting the form, you authorize contact via phone call or SMS (TCPA & ADA compliant). Reply STOP to unsubscribe.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      admin: "Admin Leads Dashboard",
      equal: "Equal Housing",
      opportunity: "Opportunity",
    },
    modal: {
      eyebrow: "3D Render & Architectural Walkthrough",
      title: "976 Broadway, Haverhill MA",
      all: "All",
      photoOf: "Photo",
      of: "of",
      scheduleBtn: "Schedule Showing to See in Person",
    },
  },
  es: {
    header: {
      brandTop: "BOSTON",
      brandSub: "PREMIER LIVING",
      equalHousing: "Igualdad de Oportunidad de Vivienda",
      switchEn: "English (US)",
      switchEs: "Español",
    },
    hero: {
      title: "Espectacular Casa Turnkey de 3 Hab. y 2.5 Baños en Boston",
      subtitle:
        "A pasos del tren MBTA, los mejores colegios y restaurantes. Incluye garaje privado para 2 autos y acabados modernos.",
    },
    heroVisual: {
      day: "Día",
      twilight: "Atardecer",
      virtualTour: "Ver Tour Virtual 3D",
    },
    specs: {
      beds: "3 Habitaciones",
      baths: "2.5 Baños",
      sqft: "2,592 Sq Ft",
      garage: "Garaje 2 Autos",
    },
    form: {
      fullNamePlaceholder: "Nombre Completo",
      phonePlaceholder: "Teléfono Móvil (Verificación SMS)",
      emailPlaceholder: "Correo Electrónico (Para recibir detalles)",
      visitDateLabel: "Fecha de la Visita",
      visitTimeLabel: "Horario Preferido",
      visitTimeOptions: [
        { value: "Morning (9:00 AM - 12:00 PM)", label: "Mañana (9 AM – 12 PM)" },
        { value: "Afternoon (1:00 PM - 5:00 PM)", label: "Tarde (1 PM – 5 PM)" },
        { value: "Evening (5:00 PM - 7:00 PM)", label: "Final de tarde (5 PM – 7 PM)" },
        { value: "Flexible Time", label: "Horario Flexible" },
      ],
      preApprovalLabel: "¿Cuenta con pre-aprobación hipotecaria?",
      preApprovalOptions: [
        { value: "Yes - Pre-Approved", label: "Sí - Pre-aprobado" },
        { value: "Cash Buyer", label: "Comprador de Contado" },
        { value: "Working with Lender", label: "En proceso con Banco" },
        { value: "Need Financing Assistance", label: "Necesito Asistencia Financiera" },
      ],
      submitDefault: "AGENDAR VISITA PRIVADA Y RECIBIR DETALLES",
      submitInline: "CONFIRMAR VISITA PRIVADA",
      submitting: "Agendando...",
      disclaimer:
        "Al enviar, autoriza recibir llamadas y mensajes de texto de Boston Premier Living. Cumplimiento TCPA. Responda STOP para cancelar.",
      errors: {
        nameRequired: "El nombre completo es obligatorio",
        nameLength: "Debe tener al menos 2 caracteres",
        phoneRequired: "El número móvil es obligatorio para confirmación SMS",
        phoneInvalid: "Ingresa un número válido de 10 dígitos de EE. UU.",
        emailRequired: "El correo es obligatorio para enviar el dossier",
        emailInvalid: "Ingresa una dirección de correo válida",
        dateRequired: "Por favor selecciona una fecha para tu visita",
        serverGeneric: "No se pudo agendar la visita. Verifica los datos.",
        networkError: "Error de red al conectar con el servidor. Llama al (617) 388-9697.",
      },
      success: {
        title: "¡Visita Agendada!",
        thankYou: "Gracias,",
        received: "Nuestro especialista inmobiliario Joel Rubiera recibió tu solicitud de visita privada",
        forDate: "para el",
        forProperty: "para 976 Broadway, Haverhill, MA",
        emailVerifyTitle: "Verificación de Correo en Vivo",
        emailDispatched: "Notificación enviada a joelrubiera@gmail.com.",
        inspectEmail: "Inspeccionar Correo Enviado (Vista Previa)",
        callNow: "Llamar al Especialista",
        changeReset: "Cambiar Fecha / Reiniciar",
        reset: "Reiniciar",
      },
      changeDateTime: "Cambiar Fecha y Hora",
    },
    upgrades: {
      heading: "Interiores y Acabados de Lujo",
      items: [
        {
          title: "Cocina de Chef",
          desc: "Cocina moderna con encimeras de cuarzo premium, isla central de desayuno y gabinetes shaker de cierre suave.",
          image: "/images/property/kitchen-main.jpg",
          category: "Kitchen & Dining",
        },
        {
          title: "Espacios Sociales Iluminados",
          desc: "Amplia sala de concepto abierto con pisos de madera noble, abundante luz natural y acabados elegantes.",
          image: "/images/property/living-room.jpg",
          category: "Living Spaces",
        },
        {
          title: "Suite Principal Privada",
          desc: "Refugio privado con alfombra de lujo, amplio vestidor walk-in y baño principal tipo spa en suite.",
          image: "/images/property/master-bedroom.jpg",
          category: "Bedrooms & Baths",
        },
      ],
    },
    layout: {
      heading: "Distribución Detallada de la Propiedad",
      flowBadge: "Distribución Concepto Abierto",
      photoTitle: "Comedor y Área Social",
      photoDesc: "Conexión fluida entre la cocina de chef, el comedor formal y las áreas familiares.",
      propertyBadge: "976 Broadway (Colonial)",
      commuterBadge: "Línea Suburbana a Boston",
      pins: {
        railTitle: "Tren MBTA Commuter Rail",
        railDesc: "Expreso a Boston North Station",
        parksTitle: "Parques y Club de Golf",
        parksDesc: "Bradford Country Club y Río",
        schoolsTitle: "Colegios Destacados",
        schoolsDesc: "A 5 min de la propiedad",
        diningTitle: "Gastronomía y Comercios",
        diningDesc: "Cafés céntricos y Whole Foods",
      },
      areaFooter: "Haverhill • Área Metropolitana de Boston",
      downloadBtn: "Solicitar Detalles y Agendar Visita Privada",
    },
    booking: {
      heading: "Reserva Tu Recorrido Privado",
      subheading:
        "Elige un día, una semana completa o cualquier fecha disponible del mes — mañana o tarde — y confirma aquí mismo",
      calendlyBrand: "Calendly",
      leftTitle: "Agenda Tu Visita Presencial o Virtual",
      leftDesc: "Recorrido VIP 1 a 1 con el especialista Joel Rubiera en 976 Broadway.",
      selectedLabel: "Tu Visita Seleccionada",
      durationFooter: "Recorrido Privado de 30 Min • 976 Broadway, Haverhill MA",
      weekView: "Vista Semanal",
      fullMonth: "Mes Completo",
      fullWeekLabel: "Semana Completa",
      flexiblePrefix: "Flexible: Elegir Toda la Semana",
      timeOfDayLabel: "Horario Preferido del Día",
      morning: "Mañana (AM)",
      afternoon: "Tarde (PM)",
      morningShort: "Mañana",
      afternoonShort: "Tarde",
      flexibleAm: "Mañana Flexible",
      flexiblePm: "Tarde Flexible",
      ctaInline: "Ingresa Tus Datos y Confirma Aquí",
      quote:
        "Excelente servicio en Boston con su constructora y su especialista inmobiliario. Calidad llave en mano respaldada por 12 meses de garantía.",
      agentRole: "Especialista Inmobiliario • Boston Metro",
      warrantyTitle: "GARANTÍA DE OBRA",
      warrantySub: "Garantía de 12 Meses",
      equalTitle: "EQUAL HOUSING",
      equalSub: "Oportunidad",
    },
    footer: {
      brand: "Boston Premier Living:",
      legal:
        "976 Broadway, Haverhill, MA 01832. Todas las dimensiones, planos arquitectónicos y representaciones visuales se consideran confiables pero deben verificarse de manera independiente. Sujeto a disponibilidad de inventario. Consentimiento de privacidad: Al enviar el formulario, autoriza el contacto por llamada o SMS (cumplimiento TCPA y ADA). Responda STOP para cancelar.",
      privacy: "Política de Privacidad",
      terms: "Términos de Servicio",
      admin: "Panel de Leads (Admin)",
      equal: "Equal Housing",
      opportunity: "Opportunity",
    },
    modal: {
      eyebrow: "Renders 3D y Recorrido Arquitectónico",
      title: "976 Broadway, Haverhill MA",
      all: "Todas",
      photoOf: "Foto",
      of: "de",
      scheduleBtn: "Agendar Visita para Ver en Persona",
    },
  },
} as const;
