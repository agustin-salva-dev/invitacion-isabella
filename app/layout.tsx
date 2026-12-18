import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { invitationData } from "@/data/invitation";
import "./globals.css";

const greatVibes = localFont({
  src: "./fonts/GreatVibes-Regular.woff2",
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const quicksand = localFont({
  src: "./fonts/Quicksand-Variable.woff2",
  weight: "500 700",
  variable: "--font-display",
  display: "swap",
});

const montserrat = localFont({
  src: "./fonts/Montserrat-Variable.woff2",
  weight: "400 800",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000"
  ),
  title: invitationData.seo.title,
  description: invitationData.seo.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: invitationData.seo.title,
    description: invitationData.seo.description,
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: invitationData.hero.imageSrc,
        width: 1080,
        height: 1620,
        alt: invitationData.hero.imageAlt,
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C94A7C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${greatVibes.variable} ${quicksand.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-backdrop-rose text-ink-cocoa selection:bg-blush-soft selection:text-plum-deep">
        {children}
      </body>
    </html>
  );
}
