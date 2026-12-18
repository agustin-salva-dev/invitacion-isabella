import type { ReactElement } from "react";
import { RibbonBowDivider } from "@/components/ui/Decorations";
import type { LocationConfig } from "@/types/invitation";

interface LocationSectionProps {
  readonly location: LocationConfig;
}

export function LocationSection({
  location,
}: LocationSectionProps): ReactElement {
  return (
    <section
      aria-labelledby="location-title"
      className="px-6 pt-2 pb-4 text-center"
    >
      <RibbonBowDivider />

      <p className="font-display text-base font-semibold tracking-wide text-ink-muted uppercase">
        {location.introLabel}
      </p>

      <h3
        id="location-title"
        className="mt-1 font-display text-2xl font-extrabold text-plum-deep"
      >
        {location.title}
      </h3>

      {/* Medallón ilustrado del lugar de encuentro (sin fotos del lugar, estilo referencia UI) */}
      <div className="my-5 flex justify-center" aria-hidden="true">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-dashed border-gold-champagne bg-gradient-to-br from-bubble-pink/70 via-paper-cream to-bubble-lavender/70 shadow-[0_10px_24px_rgba(155,77,106,0.12)]">
          <svg
            viewBox="0 0 80 80"
            className="h-20 w-20 text-plum-soft"
            fill="none"
          >
            {/* Casita pastel estilizada con pin/corazón */}
            <path
              d="M14 38 L40 16 L66 38"
              stroke="#9B4D6A"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 35 V60 C22 61.6 23.3 63 25 63 H55 C56.7 63 58 61.6 58 60 V35"
              fill="#FFFDF9"
              stroke="#9B4D6A"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M34 63 V47 C34 44.8 35.8 43 38 43 H42 C44.2 43 46 44.8 46 47 V63"
              fill="#F7DBE3"
              stroke="#9B4D6A"
              strokeWidth="2.2"
            />
            <path
              d="M40 27.5 C40 27.5 35 24 35 21 C35 19.3 36.4 18 38 18 C39 18 39.7 18.5 40 19.2 C40.3 18.5 41 18 42 18 C43.6 18 45 19.3 45 21 C45 24 40 27.5 40 27.5 Z"
              fill="#D6B16A"
            />
            <circle cx="17" cy="22" r="2.2" fill="#D6B16A" />
            <circle cx="63" cy="22" r="2.2" fill="#F0B5C7" />
          </svg>
        </div>
      </div>

      <p className="font-sans text-sm font-medium text-ink-muted">
        {location.subtitle}
      </p>

      <p className="mx-auto mt-1.5 max-w-xs font-display text-base font-bold leading-snug text-ink-cocoa">
        {location.address}
      </p>

      {location.referenceNote ? (
        <p className="mx-auto mt-2 inline-block rounded-full border border-blush-mid/70 bg-paper-warm px-4 py-1 font-sans text-xs font-semibold text-plum-soft">
          {location.referenceNote}
        </p>
      ) : null}
    </section>
  );
}
