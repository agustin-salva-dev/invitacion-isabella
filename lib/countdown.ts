import type { CountdownState } from "@/types/invitation";

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

export function padTwoDigits(value: number): string {
  const safeValue = Math.max(0, Math.floor(value));
  return safeValue < 10 ? `0${safeValue}` : String(safeValue);
}

export function calculateCountdown(
  targetIso: string,
  nowMs: number
): CountdownState {
  const targetMs = Date.parse(targetIso);

  if (Number.isNaN(targetMs)) {
    throw new Error(
      `[countdown] Fecha objetivo inválida en configuración: "${targetIso}".`
    );
  }

  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      isFinished: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    isFinished: false,
    days,
    hours,
    minutes,
    seconds,
  };
}
