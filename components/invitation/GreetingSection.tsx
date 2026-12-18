import type { ReactElement } from "react";
import { buildEventWeekStrip } from "@/lib/calendar-strip";
import type { CelebrantConfig } from "@/types/invitation";

interface GreetingSectionProps {
  readonly celebrant: CelebrantConfig;
}

export function GreetingSection({
  celebrant,
}: GreetingSectionProps): ReactElement {
  const weekDays = buildEventWeekStrip(celebrant.isoStart);

  return (
    <section
      aria-labelledby="celebrant-name"
      className="px-6 pt-5 pb-2 text-center"
    >
      <h2
        id="celebrant-name"
        className="font-script text-5xl leading-tight text-plum-deep sm:text-6xl"
      >
        {celebrant.name}
      </h2>

      <p className="mt-2 font-display text-lg font-bold text-ink-cocoa sm:text-xl">
        {celebrant.greeting}
      </p>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-champagne/70 bg-bubble-butter/75 px-6 py-1.5 shadow-sm">
        <span className="text-sm text-gold-champagne" aria-hidden="true">
          ✦
        </span>
        <span className="font-display text-2xl font-bold text-plum-soft">
          {celebrant.ageLabel}
        </span>
        <span className="text-sm text-gold-champagne" aria-hidden="true">
          ✦
        </span>
      </div>

      {/* Fecha y horario */}
      <div className="mt-6 space-y-1">
        <p className="font-sans text-base font-medium text-ink-cocoa">
          Te espero el día{" "}
          <strong className="font-bold text-plum-deep">
            {celebrant.dateDisplay}
          </strong>
        </p>
        <p className="font-sans text-base font-semibold text-plum-soft">
          {celebrant.timeLabel}
        </p>
      </div>

      {/* Tira de calendario semanal de 7 días (inspirada en referencia UI) */}
      <div
        aria-label={`Semana del evento: ${celebrant.monthYearLabel}`}
        className="mx-auto mt-5 max-w-[360px] rounded-2xl border border-blush-mid/70 bg-paper-warm/90 px-3 py-4 shadow-[0_6px_20px_rgba(155,77,106,0.06)]"
      >
        <p className="font-display text-xs font-bold tracking-[0.18em] text-plum-soft uppercase">
          {celebrant.monthYearLabel}
        </p>

        <div className="mt-3 grid grid-cols-7 gap-1 border-t border-blush-mid/40 pt-3">
          {weekDays.map((item) => (
            <div
              key={item.isoDateKey}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="font-display text-[10px] font-bold tracking-wider text-ink-muted">
                {item.weekdayLabel}
              </span>
              <span
                className={
                  item.isEventDay
                    ? "flex h-8 w-8 items-center justify-center rounded-full border-2 border-backdrop-rose bg-blush-soft font-sans text-sm font-extrabold text-plum-deep shadow-sm"
                    : "flex h-8 w-8 items-center justify-center font-sans text-sm font-semibold text-ink-cocoa"
                }
                aria-current={item.isEventDay ? "date" : undefined}
              >
                {item.dayNumber}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
