"use client";

import { useState, type ReactElement } from "react";
import { InvitationModal } from "@/components/ui/InvitationModal";
import type { LocationConfig } from "@/types/invitation";

interface LocationDetailsModalProps {
  readonly isOpen: boolean;
  readonly location: LocationConfig;
  readonly mapsUrl: string;
  readonly whatsappUrl: string;
  readonly onClose: () => void;
}

export function LocationDetailsModal({
  isOpen,
  location,
  mapsUrl,
  whatsappUrl,
  onClose,
}: LocationDetailsModalProps): ReactElement {
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  const handleToggleItem = (id: string) => {
    setOpenItemId((prev) => (prev === id ? null : id));
  };

  return (
    <InvitationModal
      isOpen={isOpen}
      title={location.detailsTitle}
      subtitle={location.detailsSubtitle}
      onClose={onClose}
    >
      <div className="space-y-3">
        <div className="rounded-2xl border border-blush-mid/70 bg-paper-warm px-4 py-3">
          <p className="font-display text-[11px] font-bold tracking-wider text-plum-soft uppercase">
            Dirección del festejo
          </p>
          <p className="mt-0.5 font-sans text-sm font-semibold leading-snug text-ink-cocoa">
            {location.address}
          </p>
          {location.referenceNote ? (
            <p className="mt-1 text-xs font-medium text-ink-muted">
              {location.referenceNote}
            </p>
          ) : null}
        </div>

        <ul className="space-y-2">
          {location.houseDetails.map((detail) => {
            const isExpanded = openItemId === detail.id;
            const panelId = `location-detail-panel-${detail.id}`;

            return (
              <li
                key={detail.id}
                className="overflow-hidden rounded-2xl border border-blush-soft bg-paper-cream shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => handleToggleItem(detail.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-blush-soft/25 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-plum-soft"
                >
                  <span className="font-display text-sm font-bold text-plum-deep">
                    ✦ {detail.label}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 shrink-0 text-plum-soft transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isExpanded ? (
                  <div
                    id={panelId}
                    className="border-t border-blush-soft/80 px-4 py-3"
                  >
                    <p className="font-sans text-xs leading-relaxed text-ink-muted">
                      {detail.description}
                    </p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-plum-soft bg-paper-cream px-4 py-2.5 font-display text-xs font-bold tracking-wide text-plum-deep uppercase transition-colors hover:bg-blush-soft/45"
          >
            Abrir en Mapa
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-plum-deep px-4 py-2.5 font-display text-xs font-bold tracking-wide text-paper-cream uppercase transition-colors hover:bg-backdrop-deep"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </InvitationModal>
  );
}
