import Image from "next/image";
import type { ReactElement } from "react";
import type { HeroConfig } from "@/types/invitation";
import { ScallopedHeroEdge, SparkleCluster } from "@/components/ui/Decorations";

interface HeroSectionProps {
  readonly hero: HeroConfig;
}

export function HeroSection({ hero }: HeroSectionProps): ReactElement {
  return (
    <header className="relative w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush-soft">
        <Image
          src={hero.imageSrc}
          alt={hero.imageAlt}
          fill
          priority
          sizes="(max-width: 460px) 100vw, 460px"
          className="object-cover object-top"
        />

        {/* Velo suave superior para destacar el título script sobre el cielo */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-plum-deep/45 via-plum-deep/15 to-transparent"
          aria-hidden="true"
        />

        {/* Título cursivo estilo referencia UI */}
        <div className="pointer-events-none absolute inset-x-0 top-5 z-10 flex items-center justify-center gap-2 px-4">
          <SparkleCluster className="h-5 w-5 text-gold-soft" />
          <p className="font-script text-4xl tracking-wide text-paper-cream drop-shadow-[0_2px_8px_rgba(90,42,62,0.55)] sm:text-5xl">
            {hero.topScriptText}
          </p>
          <SparkleCluster className="h-5 w-5 text-gold-soft" />
        </div>
      </div>

      <ScallopedHeroEdge />

      {/* Medallón circular centrado superpuesto al borde inferior (paridad con .logo de la referencia) */}
      <div className="relative z-20 -mt-20 flex justify-center">
        <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-paper-cream bg-paper-cream shadow-[0_12px_32px_rgba(122,52,80,0.22)] ring-2 ring-gold-champagne/70">
          <Image
            src={hero.emblemSrc}
            alt={hero.emblemAlt}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
