import type { ReactElement } from "react";

export function ScallopedHeroEdge(): ReactElement {
  return (
    <div
      className="pointer-events-none relative -mt-10 z-10 w-full overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 460 56"
        className="block w-full h-12 sm:h-14"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 Q38,4 76,28 T152,28 T230,28 T308,28 T384,28 T460,30 L460,56 L0,56 Z"
          fill="#FFFDF9"
        />
        <path
          d="M0,30 Q38,4 76,28 T152,28 T230,28 T308,28 T384,28 T460,30"
          fill="none"
          stroke="#F2DFB5"
          strokeWidth="2.5"
        />
      </svg>

      {/* Estrellitas decorativas sobre el borde festoneado */}
      <svg
        viewBox="0 0 460 32"
        className="absolute bottom-1 left-0 w-full h-7"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M42 18 L44 12 L46 18 L52 20 L46 22 L44 28 L42 22 L36 20 Z"
          fill="#D6B16A"
          opacity="0.85"
        />
        <path
          d="M112 10 L113.5 6 L115 10 L119 11.5 L115 13 L113.5 17 L112 13 L108 11.5 Z"
          fill="#F0B5C7"
        />
        <path
          d="M348 11 L349.5 7 L351 11 L355 12.5 L351 14 L349.5 18 L348 14 L344 12.5 Z"
          fill="#F0B5C7"
        />
        <path
          d="M416 18 L418 12 L420 18 L426 20 L420 22 L418 28 L416 22 L410 20 Z"
          fill="#D6B16A"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}

export function RibbonBowDivider(): ReactElement {
  return (
    <div
      className="relative my-7 flex items-center justify-center px-6"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 380 48"
        className="w-full max-w-[340px] h-11 overflow-visible"
      >
        {/* Cinta izquierda y derecha */}
        <path
          d="M6 25 Q70 15 142 24 T182 24"
          fill="none"
          stroke="#F3B8CA"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M198 24 Q245 33 305 22 T374 25"
          fill="none"
          stroke="#F3B8CA"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Caídas del moño */}
        <path
          d="M184 26 Q172 38 164 44"
          fill="none"
          stroke="#E798B1"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M196 26 Q208 38 216 44"
          fill="none"
          stroke="#E798B1"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Lazos del moño */}
        <path
          d="M187 22 C168 6, 152 20, 173 28 Z"
          fill="#F7DBE3"
          stroke="#DF8CA6"
          strokeWidth="1.6"
        />
        <path
          d="M193 22 C212 6, 228 20, 207 28 Z"
          fill="#F7DBE3"
          stroke="#DF8CA6"
          strokeWidth="1.6"
        />
        {/* Nudo central */}
        <circle
          cx="190"
          cy="23"
          r="5.5"
          fill="#F0B5C7"
          stroke="#C97390"
          strokeWidth="1.5"
        />
        {/* Estrellitas sutiles */}
        <circle cx="88" cy="18" r="2" fill="#D6B16A" />
        <circle cx="292" cy="27" r="2" fill="#D6B16A" />
      </svg>
    </div>
  );
}

export function BuntingGarland(): ReactElement {
  return (
    <div className="mb-3 flex justify-center" aria-hidden="true">
      <svg viewBox="0 0 360 44" className="w-full max-w-[330px] h-10">
        <path
          d="M10 6 Q180 28 350 6"
          fill="none"
          stroke="#D6B16A"
          strokeWidth="1.6"
        />
        <polygon points="34,10 58,13 44,32" fill="#F6D5DF" />
        <polygon points="78,15 102,17 89,36" fill="#FBF0CC" />
        <polygon points="124,18 148,19 136,38" fill="#E6DAF4" />
        <polygon points="170,19 194,19 182,39" fill="#FAE0D2" />
        <polygon points="216,19 240,18 228,38" fill="#F6D5DF" />
        <polygon points="262,17 286,15 274,36" fill="#FBF0CC" />
        <polygon points="306,13 330,10 318,32" fill="#E6DAF4" />
      </svg>
    </div>
  );
}

export function SparkleCluster({ className }: { readonly className?: string }): ReactElement {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className ?? "w-6 h-6 text-gold-champagne"}
      aria-hidden="true"
    >
      <path
        d="M20 4 L22.5 15.5 L34 18 L22.5 20.5 L20 32 L17.5 20.5 L6 18 L17.5 15.5 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <circle cx="32" cy="9" r="2" fill="#F0B5C7" />
      <circle cx="9" cy="30" r="1.8" fill="#F0B5C7" />
    </svg>
  );
}
