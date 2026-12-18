export interface InvitationSeo {
  readonly title: string;
  readonly description: string;
}

export interface WelcomeGateConfig {
  readonly title: string;
  readonly subtitle: string;
  readonly ctaLabel: string;
  readonly footerCredit: string;
}

export interface HeroConfig {
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly emblemSrc: string;
  readonly emblemAlt: string;
  readonly topScriptText: string;
}

export interface CelebrantConfig {
  readonly name: string;
  readonly greeting: string;
  readonly ageLabel: string;
  readonly dateDisplay: string;
  readonly monthYearLabel: string;
  readonly timeLabel: string;
  readonly isoStart: string;
  readonly isoEnd?: string;
}

export interface CountdownConfig {
  readonly title: string;
  readonly finishedTitle: string;
}

export interface HouseDetailItem {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface LocationConfig {
  readonly introLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly address: string;
  readonly referenceNote: string;
  readonly mapQuery: string;
  readonly mapUrl?: string;
  readonly detailsTitle: string;
  readonly detailsSubtitle: string;
  readonly houseDetails: readonly HouseDetailItem[];
}

export interface ActionsConfig {
  readonly whatsappPhone: string;
  readonly whatsappMessagePrefix: string;
  readonly calendarTitle: string;
  readonly calendarDescription: string;
}

export interface RsvpBannerConfig {
  readonly title: string;
  readonly subtitle: string;
}

export interface AudioConfig {
  readonly src: string;
  readonly label: string;
}

export interface FooterConfig {
  readonly brandLine: string;
  readonly secondaryLine: string;
}

export interface InvitationData {
  readonly seo: InvitationSeo;
  readonly welcomeGate: WelcomeGateConfig;
  readonly hero: HeroConfig;
  readonly celebrant: CelebrantConfig;
  readonly countdown: CountdownConfig;
  readonly location: LocationConfig;
  readonly actions: ActionsConfig;
  readonly rsvpBanner: RsvpBannerConfig;
  readonly audio: AudioConfig;
  readonly footer: FooterConfig;
}

export interface CountdownState {
  readonly isFinished: boolean;
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

export interface CalendarDayItem {
  readonly weekdayLabel: string;
  readonly dayNumber: number;
  readonly isEventDay: boolean;
  readonly isoDateKey: string;
}
