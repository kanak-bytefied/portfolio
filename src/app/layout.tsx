import type { Metadata } from "next";
import {
  Anton,
  Bricolage_Grotesque,
  Instrument_Sans,
  Outfit,
  Playfair_Display,
  Red_Hat_Display,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Header from "@/components/chrome/Header";
import MobileDock from "@/components/chrome/MobileDock";
import Footer from "@/components/chrome/Footer";
import Cursor from "@/components/chrome/Cursor";
import { ToastProvider } from "@/components/chrome/Toast";
import ChatWidget from "@/components/chat/ChatWidget";
import {
  hasRealValue,
  OG_IMAGE,
  SITE,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/data/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
});

const redhat = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-redhat",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
  style: ["italic"],
});

export const metadata: Metadata = {
  metadataBase: hasRealValue(SITE_URL) ? new URL(SITE_URL) : undefined,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: hasRealValue(SITE_URL) ? SITE_URL : undefined,
    siteName: SITE.name,
    images: [{ url: OG_IMAGE }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${anton.variable} ${redhat.variable} ${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ToastProvider>
          <SmoothScroll>
            <div className="grain" aria-hidden="true" />
            <Cursor />
            <Header />
            <MobileDock />
            {children}
            <Footer />
            {/* Keeps the footer's last line scrollable above the mobile dock. */}
            <div
              className="h-[calc(var(--dock-height)+env(safe-area-inset-bottom)+1rem)] md:hidden"
              aria-hidden="true"
            />
            <ChatWidget />
          </SmoothScroll>
        </ToastProvider>
      </body>
    </html>
  );
}
