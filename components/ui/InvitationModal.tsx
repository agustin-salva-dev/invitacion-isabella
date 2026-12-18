"use client";

import { useEffect, type ReactElement, type ReactNode } from "react";

interface InvitationModalProps {
  readonly isOpen: boolean;
  readonly title: string;
  readonly subtitle?: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

export function InvitationModal({
  isOpen,
  title,
  subtitle,
  onClose,
  children,
}: InvitationModalProps): ReactElement | null {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invitation-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-rise relative flex max-h-[calc(100dvh-2rem)] w-full max-w-[420px] flex-col overflow-hidden rounded-3xl border border-blush-mid bg-paper-cream p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-blush-mid/80 bg-blush-soft/40 text-plum-deep transition-colors hover:bg-blush-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-soft"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="shrink-0 pr-8">
          <h2
            id="invitation-modal-title"
            className="font-display text-xl font-bold text-plum-deep"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 text-xs font-medium text-ink-muted">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-4 overflow-y-auto overscroll-contain pr-0.5">
          {children}
        </div>
      </div>
    </div>
  );
}
