import type { ReactElement } from "react";
import type { FooterConfig } from "@/types/invitation";

interface InvitationFooterProps {
  readonly footer: FooterConfig;
}

export function InvitationFooter({
  footer,
}: InvitationFooterProps): ReactElement {
  return (
    <footer className="w-full bg-gradient-to-r from-backdrop-deep via-backdrop-rose to-backdrop-deep px-5 py-6 text-center text-paper-cream">
      <p className="font-display text-sm font-bold tracking-wide">
        {footer.brandLine}
      </p>
      <p className="mt-1 font-sans text-xs text-paper-cream/85">
        {footer.secondaryLine}
      </p>
    </footer>
  );
}
