import type { Metadata } from "next";
import { Anton, Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Header from "@/components/chrome/Header";
import MobileDock from "@/components/chrome/MobileDock";
import Footer from "@/components/chrome/Footer";
import Cursor from "@/components/chrome/Cursor";
import { ToastProvider } from "@/components/chrome/Toast";
import ChatWidget from "@/components/chat/ChatWidget";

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

export const metadata: Metadata = {
  title: "SUMAN — AI automation, full stack and SaaS developer",
  description:
    "AI automation, full stack web apps and SaaS development for founders and growing teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${anton.variable} h-full antialiased`}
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
              className="h-[calc(5.5rem+env(safe-area-inset-bottom))] md:hidden"
              aria-hidden="true"
            />
            <ChatWidget />
          </SmoothScroll>
        </ToastProvider>
      </body>
    </html>
  );
}
