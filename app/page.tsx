import type { ReactElement } from "react";
import { connection } from "next/server";
import { InvitationExperience } from "@/components/InvitationExperience";
import { invitationData } from "@/data/invitation";
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsUrl,
  buildWhatsAppUrl,
} from "@/lib/external-links";

// Requerido para renderizado dinámico por request con nonce CSP en proxy.ts
export const instant = false;

export default async function HomePage(): Promise<ReactElement> {
  // Necesario para que Next.js aplique el nonce CSP por request en proxy.ts
  await connection();

  const whatsappUrl = buildWhatsAppUrl({
    phone: invitationData.actions.whatsappPhone,
    message: invitationData.actions.whatsappMessagePrefix,
  });

  const calendarUrl = buildGoogleCalendarUrl({
    title: invitationData.actions.calendarTitle,
    description: invitationData.actions.calendarDescription,
    location: invitationData.location.address,
    isoStart: invitationData.celebrant.isoStart,
    isoEnd: invitationData.celebrant.isoEnd,
  });

  const mapsUrl = buildGoogleMapsUrl(
    invitationData.location.mapQuery,
    invitationData.location.mapUrl
  );

  return (
    <InvitationExperience
      data={invitationData}
      links={{ whatsappUrl, calendarUrl, mapsUrl }}
    />
  );
}
