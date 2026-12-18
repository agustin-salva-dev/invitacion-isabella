"use client";

import { useCallback, useRef, useState, type ReactElement } from "react";
import { ActionButtonsGrid } from "@/components/invitation/ActionButtonsGrid";
import { ConfettiCelebration } from "@/components/invitation/ConfettiCelebration";
import { CountdownSection } from "@/components/invitation/CountdownSection";
import { GreetingSection } from "@/components/invitation/GreetingSection";
import { HeroSection } from "@/components/invitation/HeroSection";
import { InvitationFooter } from "@/components/invitation/InvitationFooter";
import { LocationDetailsModal } from "@/components/invitation/LocationDetailsModal";
import { LocationSection } from "@/components/invitation/LocationSection";
import {
  MusicPlayerFab,
  type MusicPlayerHandle,
} from "@/components/invitation/MusicPlayerFab";
import { RsvpBanner } from "@/components/invitation/RsvpBanner";
import { WelcomeGateModal } from "@/components/invitation/WelcomeGateModal";
import type { InvitationData } from "@/types/invitation";

export interface ResolvedInvitationLinks {
  readonly whatsappUrl: string;
  readonly calendarUrl: string;
  readonly mapsUrl: string;
}

interface InvitationExperienceProps {
  readonly data: InvitationData;
  readonly links: ResolvedInvitationLinks;
}

export function InvitationExperience({
  data,
  links,
}: InvitationExperienceProps): ReactElement {
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);

  const handleOpenInvitation = useCallback(() => {
    setIsWelcomeOpen(false);
    setConfettiBurstKey((prev) => prev + 1);
    void musicPlayerRef.current?.playFromUserGesture();
  }, []);

  const handleCountdownFinish = useCallback(() => {
    setConfettiBurstKey((prev) => prev + 1);
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-between">
      <WelcomeGateModal
        config={data.welcomeGate}
        isOpen={isWelcomeOpen}
        onOpenInvitation={handleOpenInvitation}
      />

      <ConfettiCelebration burstKey={confettiBurstKey} />

      <MusicPlayerFab
        ref={musicPlayerRef}
        src={data.audio.src}
        label={data.audio.label}
      />

      <main className="w-full flex-1 sm:py-6">
        <article className="paper-texture mx-auto w-full max-w-[460px] overflow-hidden shadow-[0_20px_60px_rgba(74,18,43,0.38)] sm:rounded-[32px] sm:border sm:border-paper-cream/60">
          <HeroSection hero={data.hero} />
          <GreetingSection celebrant={data.celebrant} />
          <CountdownSection
            countdown={data.countdown}
            targetIso={data.celebrant.isoStart}
            onCountdownFinish={handleCountdownFinish}
          />
          <LocationSection location={data.location} />
          <ActionButtonsGrid
            whatsappUrl={links.whatsappUrl}
            calendarUrl={links.calendarUrl}
            mapsUrl={links.mapsUrl}
            onOpenDetails={() => setIsDetailsOpen(true)}
          />
          <RsvpBanner config={data.rsvpBanner} whatsappUrl={links.whatsappUrl} />
        </article>
      </main>

      <InvitationFooter footer={data.footer} />

      <LocationDetailsModal
        isOpen={isDetailsOpen}
        location={data.location}
        mapsUrl={links.mapsUrl}
        whatsappUrl={links.whatsappUrl}
        onClose={() => setIsDetailsOpen(false)}
      />
    </div>
  );
}
