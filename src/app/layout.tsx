import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MessengerButton from "@/components/MessengerButton";
import { DemoRibbon } from "@/components/Sections";
import { site } from "@/config/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"] });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Cafe in Matina, Davao City`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website", locale: "en_PH" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunito.variable}`}>
      <body>
        <DemoRibbon />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MessengerButton />
      </body>
    </html>
  );
}
