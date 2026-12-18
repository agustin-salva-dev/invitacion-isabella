import type { CalendarDayItem } from "@/types/invitation";

const WEEKDAY_LABELS: readonly string[] = [
  "LUN",
  "MAR",
  "MIÉ",
  "JUE",
  "VIE",
  "SÁB",
  "DOM",
];

function extractDateParts(isoString: string): {
  year: number;
  monthIndex: number;
  day: number;
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoString.trim());
  if (!match) {
    throw new Error(
      `[calendar-strip] Formato de fecha ISO inválido: "${isoString}". Se esperaba YYYY-MM-DD.`
    );
  }

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  const probe = new Date(Date.UTC(year, monthIndex, day));
  if (
    Number.isNaN(probe.getTime()) ||
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== monthIndex ||
    probe.getUTCDate() !== day
  ) {
    throw new Error(
      `[calendar-strip] Fecha calendario inexistente: "${isoString}".`
    );
  }

  return { year, monthIndex, day };
}

/**
 * Construye una tira semanal de lunes a domingo centrada en la semana del evento.
 * Usa cálculo en UTC para evitar desplazamientos por zona horaria entre servidor y cliente.
 */
export function buildEventWeekStrip(targetIso: string): readonly CalendarDayItem[] {
  const { year, monthIndex, day } = extractDateParts(targetIso);
  const eventUtc = new Date(Date.UTC(year, monthIndex, day));

  // getUTCDay(): 0 = Domingo ... 6 = Sábado -> convertir a índice 0 = Lunes ... 6 = Domingo
  const mondayBasedOffset = (eventUtc.getUTCDay() + 6) % 7;
  const mondayUtcMs =
    eventUtc.getTime() - mondayBasedOffset * 24 * 60 * 60 * 1000;

  return WEEKDAY_LABELS.map((weekdayLabel, index) => {
    const current = new Date(mondayUtcMs + index * 24 * 60 * 60 * 1000);
    const isoDateKey = current.toISOString().slice(0, 10);

    return {
      weekdayLabel,
      dayNumber: current.getUTCDate(),
      isEventDay: index === mondayBasedOffset,
      isoDateKey,
    };
  });
}
