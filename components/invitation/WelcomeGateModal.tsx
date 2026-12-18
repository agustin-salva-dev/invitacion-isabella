"use client";

import type { ReactElement } from "react";
import type { WelcomeGateConfig } from "@/types/invitation";
import { SparkleCluster } from "@/components/ui/Decorations";

interface WelcomeGateModalProps {
  readonly config: WelcomeGateConfig;
  readonly isOpen: boolean;
  readonly onOpenInvitation: () => void;
}

export function WelcomeGateModal({
  config,
  isOpen,
  onOpenInvitation,
}: WelcomeGateModalProps): ReactElement {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="welcome-gate-title"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-backdrop-rose/92 via-backdrop-deep/90 to-plum-deep/94 px-6 text-center backdrop-blur-md transition-all duration-500 ${
        isOpen
          ? "visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="relative flex max-w-sm flex-col items-center">
        <SparkleCluster className="animate-twinkle mb-4 h-9 w-9 text-gold-soft" />

        <div className="rounded-3xl border border-paper-cream/35 bg-paper-cream/15 px-7 py-9 shadow-2xl backdrop-blur-sm">
          <h1
            id="welcome-gate-title"
            className="font-display text-2xl font-bold leading-snug text-paper-cream drop-shadow-sm sm:text-3xl"
          >
            {config.title}
          </h1>

          <p className="mt-4 font-sans text-base font-medium text-paper-cream/95 sm:text-lg">
            {config.subtitle}
          </p>

          <button
            type="button"
            onClick={onOpenInvitation}
            tabIndex={isOpen ? 0 : -1}
            className="mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-paper-cream bg-paper-cream px-8 py-3.5 font-display text-base font-bold text-plum-deep shadow-[0_12px_28px_rgba(68,18,40,0.28)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper-cream active:scale-95"
          >
            <span>{config.ctaLabel}</span>
            <span aria-hidden="true">✨</span>
          </button>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-6 font-display text-xs font-semibold tracking-widest text-paper-cream/75 uppercase">
        {config.footerCredit}
      </p>
    </div>
  );
}
