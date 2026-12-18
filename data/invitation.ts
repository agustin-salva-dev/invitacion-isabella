import type { InvitationData } from "@/types/invitation";

/**
 * Fuente única de verdad con los datos de la invitación.
 * Reemplazar nombre, fecha, teléfono de WhatsApp o textos aquí sin tocar componentes UI.
 */
export const invitationData: InvitationData = {
  seo: {
    title: "Invitación de Isabella — ¡Te espero en mi cumple!",
    description:
      "Te espero el día 21/12/2026 a las 16:00 hs para festejar los 8 años de Isabella.",
  },
  welcomeGate: {
    title: "Recibiste una Invitación de Isabella",
    subtitle: "¿Descubrí dónde es el evento?",
    ctaLabel: "Abrir Invitación",
    footerCredit: "Hecho con amor para Isabella ✨",
  },
  hero: {
    imageSrc: "/images/katseye-hero.jpg",
    imageAlt: "Temática Katseye para el cumpleaños de Isabella",
    emblemSrc: "/images/emblem-katseye.svg",
    emblemAlt: "Emblema Katseye Edition",
    topScriptText: "Happy Birthday",
  },
  celebrant: {
    name: "Isabella",
    greeting: "¡Quiero invitarte a festejar mi cumple! 🎂",
    ageLabel: "8 años",
    dateDisplay: "21/12/2026",
    monthYearLabel: "21 DE DICIEMBRE 2026",
    timeLabel: "de 15:00 a 19:00 hs",
    isoStart: "2026-12-21T16:00:00-03:00",
  },
  countdown: {
    title: "¿Cuánto falta?",
    finishedTitle: "¡LLEGÓ EL DÍA! 🥳",
  },
  location: {
    introLabel: "Lugar del festejo",
    title: "¡Nos encontramos aquí!",
    subtitle: "en",
    address:
      "Urbanización Solares Day, Calle Las Tipas y Las Moras, frente a la plaza",
    referenceNote: "",
    mapQuery: "-24.8568137,-65.5227063",
    mapUrl: "https://www.google.com/maps?q=-24.8568137,-65.5227063&z=17&hl=es",
    detailsTitle: "Detalles del Festejo",
    detailsSubtitle: "Información útil para disfrutar una tarde de pile",
    houseDetails: [
      {
        id: "arrival",
        label: "Horario",
        description:
          "Te esperamos puntualmente a las 16:00 hs para comenzar juntos el festejo.",
      },
      {
        id: "outfit",
        label: "Ropa para la pile",
        description:
          "No olvides traer malla, toalla, ojotas o la ropa que prefieras para disfrutar de la pileta.",
      },
      {
        id: "location",
        label: "Cómo llegar",
        description:
          "Urbanización Solares Day, Calle Las Tipas y Las Moras, frente a la plaza. Es una casa en esquina y se ingresa por un portón grande de madera. También podés abrir la ubicación exacta en Google Maps desde esta tarjeta.",
      },
    ],
  },
  actions: {
    whatsappPhone: "5493875086675",
    whatsappMessagePrefix:
      "Confirmo que asistiré a la fiesta de Isabella. Mi nombre y apellido es: ",
    calendarTitle: "MI CUMPLEAÑOS - ISABELLA (8 años)",
    calendarDescription: "¡Te espero para festejar mi cumple!",
  },
  rsvpBanner: {
    title: "Confirmar tu asistencia",
    subtitle: "es muy importante. Muchas Gracias.",
  },
  audio: {
    src: "/audio/birthday-theme.wav",
    label: "Música de cumpleaños",
  },
  footer: {
    brandLine: "Hecho con amor para Isabella",
    secondaryLine: "Diseñado para compartir con quienes más queremos",
  },
};
