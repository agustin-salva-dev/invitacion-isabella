"use client";

import { useEffect, useState, type ReactElement } from "react";
import { BuntingGarland } from "@/components/ui/Decorations";
import { calculateCountdown, padTwoDigits } from "@/lib/countdown";
import type { CountdownConfig, CountdownState } from "@/types/invitation";

interface CountdownSectionProps {
  readonly countdown: CountdownConfig;
  readonly targetIso: string;
  readonly onCountdownFinish?: () => void;
}

const BALLOON_PRESETS: readonly string[] = [
  "left-[8%] bg-bubble-pink text-bubble-pink delay-0",
  "left-[20%] bg-bubble-butter text-bubble-butter delay-200",
  "left-[34%] bg-bubble-lavender text-bubble-lavender delay-500",
  "left-[48%] bg-bubble-peach text-bubble-peach delay-100",
  "left-[62%] bg-bubble-pink text-bubble-pink delay-300",
  "left-[76%] bg-bubble-butter text-bubble-butter delay-700",
  "left-[88%] bg-bubble-lavender text-bubble-lavender delay-150",
];

function FloatingBalloonsOverlay(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {BALLOON_PRESETS.map((presetClass, index) => (
        <div
          key={index}
          className={`animate-float-balloon absolute -bottom-24 h-16 w-12 rounded-[50%_50%_50%_50%/45%_45%_55%_55%] opacity-90 shadow-md ${presetClass}`}
        />
      ))}
    </div>
  );
}

export function CountdownSection({
  countdown,
  targetIso,
  onCountdownFinish,
}: CountdownSectionProps): ReactElement {
  const [timeLeft, setTimeLeft] = useState<CountdownState | null>(null);

  useEffect(() => {
    let notifiedFinish = false;
    let intervalId: number | undefined;

    const tick = (): boolean => {
      const next = calculateCountdown(targetIso, Date.now());
      setTimeLeft(next);
      if (next.isFinished && !notifiedFinish) {
        notifiedFinish = true;
        onCountdownFinish?.();
      }
      return next.isFinished;
    };

    const initialTimerId = window.setTimeout(() => {
      const finished = tick();
      if (!finished) {
        intervalId = window.setInterval(() => {
          if (tick() && intervalId !== undefined) {
            window.clearInterval(intervalId);
          }
        }, 1000);
      }
    }, 0);

    return () => {
      window.clearTimeout(initialTimerId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [targetIso, onCountdownFinish]);

  const showDays = timeLeft === null || timeLeft.days > 0;

  return (
    <section
      aria-labelledby="countdown-heading"
      className="px-5 pt-7 pb-4 text-center"
    >
      <BuntingGarland />

      {timeLeft !== null && timeLeft.isFinished ? (
        <div className="rounded-3xl border border-blush-mid bg-bubble-pink/40 px-5 py-7 shadow-sm">
          <h3
            id="countdown-heading"
            className="font-display text-3xl font-extrabold text-plum-deep"
          >
            {countdown.finishedTitle}
          </h3>
          <FloatingBalloonsOverlay />
        </div>
      ) : (
        <div>
          <h3
            id="countdown-heading"
            className="font-display text-2xl font-bold text-plum-deep"
          >
            {countdown.title}
          </h3>

          <div
            aria-live="off"
            className="mt-4 flex items-center justify-center gap-3 sm:gap-4"
          >
            {showDays ? (
              <CountdownBubble
                value={timeLeft ? padTwoDigits(timeLeft.days) : "--"}
                label="días"
                bgClass="bg-bubble-pink border-blush-mid/80"
              />
            ) : null}

            <CountdownBubble
              value={timeLeft ? padTwoDigits(timeLeft.hours) : "--"}
              label="horas"
              bgClass="bg-bubble-butter border-gold-champagne/65"
            />
            <CountdownBubble
              value={timeLeft ? padTwoDigits(timeLeft.minutes) : "--"}
              label="min"
              bgClass="bg-bubble-lavender border-plum-soft/25"
            />
            <CountdownBubble
              value={timeLeft ? padTwoDigits(timeLeft.seconds) : "--"}
              label="seg"
              bgClass="bg-bubble-peach border-blush-mid/70"
            />
          </div>
        </div>
      )}
    </section>
  );
}

interface CountdownBubbleProps {
  readonly value: string;
  readonly label: string;
  readonly bgClass: string;
}

function CountdownBubble({
  value,
  label,
  bgClass,
}: CountdownBubbleProps): ReactElement {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-[0_6px_14px_rgba(155,77,106,0.1)] sm:h-[70px] sm:w-[70px] ${bgClass}`}
      >
        <span className="font-sans text-xl font-extrabold tabular-nums text-plum-deep sm:text-2xl">
          {value}
        </span>
      </div>
      <span className="font-display text-[11px] font-bold tracking-wider text-ink-muted lowercase">
        {label}
      </span>
    </div>
  );
}
