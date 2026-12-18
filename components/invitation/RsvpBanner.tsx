import type { ReactElement } from "react";
import type { RsvpBannerConfig } from "@/types/invitation";

interface RsvpBannerProps {
  readonly config: RsvpBannerConfig;
  readonly whatsappUrl: string;
}

export function RsvpBanner({
  config,
  whatsappUrl,
}: RsvpBannerProps): ReactElement {
  return (
    <section aria-label="Confirmación de asistencia" className="px-5 pt-2 pb-8">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-3xl border-2 border-dashed border-blush-mid bg-gradient-to-br from-bubble-pink/45 via-paper-cream to-bubble-butter/40 px-6 py-5 text-center shadow-[0_8px_24px_rgba(155,77,106,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-plum-soft hover:shadow-[0_12px_28px_rgba(155,77,106,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-soft"
      >
        <p className="font-display text-xl font-extrabold text-plum-deep transition-colors group-hover:text-backdrop-deep">
          {config.title}
        </p>
        <p className="mt-1 font-sans text-sm font-medium text-ink-muted">
          {config.subtitle}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-plum-soft/40 bg-paper-cream px-4 py-1 font-display text-xs font-bold tracking-wide text-plum-deep uppercase">
          Enviar mensaje por WhatsApp
          <span aria-hidden="true">→</span>
        </span>
      </a>
    </section>
  );
}
