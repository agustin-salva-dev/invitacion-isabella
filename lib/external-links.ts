interface WhatsAppUrlParams {
  readonly phone: string;
  readonly message: string;
}

interface GoogleCalendarUrlParams {
  readonly title: string;
  readonly description: string;
  readonly location: string;
  readonly isoStart: string;
  readonly isoEnd?: string;
}

const DEFAULT_EVENT_DURATION_MS = 3 * 60 * 60 * 1000;

const ALLOWED_MAPS_HOSTNAMES = new Set<string>([
  "www.google.com",
  "maps.google.com",
  "google.com",
  "maps.app.goo.gl",
]);

function parseValidDate(isoString: string, context: string): Date {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`[external-links] Fecha inválida (${context}): "${isoString}".`);
  }
  return date;
}

function formatGoogleCalendarUtcTimestamp(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function sanitizePhoneDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    throw new Error(
      `[external-links] Número de WhatsApp inválido: debe contener entre 8 y 15 dígitos.`
    );
  }
  return digits;
}

export function buildWhatsAppUrl({ phone, message }: WhatsAppUrlParams): string {
  const normalizedPhone = sanitizePhoneDigits(phone);
  const url = new URL("https://api.whatsapp.com/send");
  url.searchParams.set("phone", normalizedPhone);
  url.searchParams.set("text", message);
  return url.toString();
}

export function buildGoogleCalendarUrl({
  title,
  description,
  location,
  isoStart,
  isoEnd,
}: GoogleCalendarUrlParams): string {
  const startDate = parseValidDate(isoStart, "inicio");
  const endDate = isoEnd
    ? parseValidDate(isoEnd, "fin")
    : new Date(startDate.getTime() + DEFAULT_EVENT_DURATION_MS);

  const startUtc = formatGoogleCalendarUtcTimestamp(startDate);
  const endUtc = formatGoogleCalendarUtcTimestamp(endDate);

  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", title);
  url.searchParams.set("dates", `${startUtc}/${endUtc}`);
  url.searchParams.set("details", description);
  url.searchParams.set("location", location);
  return url.toString();
}

export function buildGoogleMapsUrl(query: string, exactUrl?: string): string {
  if (exactUrl) {
    let parsed: URL;
    try {
      parsed = new URL(exactUrl);
    } catch {
      throw new Error(
        `[external-links] URL de Google Maps inválida: "${exactUrl}".`
      );
    }

    if (
      parsed.protocol !== "https:" ||
      !ALLOWED_MAPS_HOSTNAMES.has(parsed.hostname)
    ) {
      throw new Error(
        `[external-links] Dominio no permitido para Google Maps: "${parsed.hostname}".`
      );
    }

    return parsed.toString();
  }

  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error(
      "[external-links] La dirección para Google Maps no puede estar vacía."
    );
  }

  const url = new URL("https://maps.google.com/");
  url.searchParams.set("q", trimmed);
  return url.toString();
}
