import type { ReactElement } from "react";
import { ActionPillButton } from "@/components/ui/ActionPillButton";

interface ActionButtonsGridProps {
  readonly whatsappUrl: string;
  readonly calendarUrl: string;
  readonly mapsUrl: string;
  readonly onOpenDetails: () => void;
}

export function ActionButtonsGrid({
  whatsappUrl,
  calendarUrl,
  mapsUrl,
  onOpenDetails,
}: ActionButtonsGridProps): ReactElement {
  return (
    <section aria-label="Acciones de la invitación" className="px-5 py-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2.5">
        <ActionPillButton
          href={whatsappUrl}
          label="Confirmar Asistencia"
          ariaLabel="Confirmar asistencia por WhatsApp"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="m16 11 2 2 4-4" />
            </svg>
          }
        />

        <ActionPillButton
          href={calendarUrl}
          label="Agendar"
          ariaLabel="Agendar cumpleaños en Google Calendar"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="3" />
              <path d="M16 2v4M8 2v4M3 10h18" />
              <path d="m9 16 2 2 4-4" />
            </svg>
          }
        />

        <ActionPillButton
          href={mapsUrl}
          label="Cómo Llegar"
          ariaLabel="Ver ubicación en Google Maps"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          }
        />

        <ActionPillButton
          onClick={onOpenDetails}
          label="Info del Lugar"
          ariaLabel="Ver detalles importantes del festejo en casa"
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          }
        />
      </div>
    </section>
  );
}
