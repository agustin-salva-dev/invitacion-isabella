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
      {/* Botón principal destacado con estética pastel suave */}
      <button
        type="button"
        onClick={onOpenDetails}
        aria-label="Abrir información importante del festejo"
        className="group mb-3 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-plum-soft/45 bg-gradient-to-r from-blush-soft/45 via-paper-cream to-bubble-butter/35 px-5 py-3.5 text-left shadow-[0_6px_18px_rgba(155,77,106,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-plum-soft hover:shadow-[0_10px_22px_rgba(155,77,106,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-soft active:translate-y-0"
      >
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush-soft/80 text-plum-soft transition-colors duration-200 group-hover:bg-plum-soft group-hover:text-paper-cream"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </span>
          <div>
            <span className="block font-display text-sm font-bold uppercase tracking-[0.06em] text-plum-deep">
              Información Importante
            </span>
            <span className="mt-0.5 block font-sans text-xs font-medium text-ink-muted">
              Horarios, pileta y detalles para llegar
            </span>
          </div>
        </div>

        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush-soft/55 text-plum-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-plum-deep"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </button>

      {/* 3 acciones secundarias equilibradas */}
      <div className="grid grid-cols-3 gap-2.5">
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
      </div>
    </section>
  );
}
