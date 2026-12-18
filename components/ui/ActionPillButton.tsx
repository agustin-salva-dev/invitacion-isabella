import type { ReactElement, ReactNode } from "react";

interface BaseActionProps {
  readonly label: string;
  readonly icon: ReactNode;
  readonly ariaLabel?: string;
}

interface LinkActionProps extends BaseActionProps {
  readonly href: string;
  readonly onClick?: never;
}

interface ButtonActionProps extends BaseActionProps {
  readonly href?: never;
  readonly onClick: () => void;
}

type ActionPillButtonProps = LinkActionProps | ButtonActionProps;

const SHARED_CARD_CLASSES =
  "group flex min-h-[104px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-blush-mid/80 bg-paper-cream/95 px-2.5 py-3.5 text-center shadow-[0_6px_18px_rgba(155,77,106,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-plum-soft hover:bg-blush-soft/35 hover:shadow-[0_10px_22px_rgba(155,77,106,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-soft active:translate-y-0";

export function ActionPillButton(props: ActionPillButtonProps): ReactElement {
  const content = (
    <>
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-soft/75 text-plum-soft transition-colors duration-200 group-hover:bg-plum-soft group-hover:text-paper-cream"
        aria-hidden="true"
      >
        {props.icon}
      </span>
      <span className="font-display text-[11px] font-bold uppercase tracking-[0.06em] leading-tight text-plum-deep">
        {props.label}
      </span>
    </>
  );

  if (typeof props.href === "string") {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={props.ariaLabel ?? props.label}
        className={SHARED_CARD_CLASSES}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={props.onClick}
      aria-label={props.ariaLabel ?? props.label}
      className={`${SHARED_CARD_CLASSES} cursor-pointer`}
    >
      {content}
    </button>
  );
}
