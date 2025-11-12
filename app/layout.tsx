import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const rajdhani = Rajdhani({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani"
});

export const metadata: Metadata = {
  title: "SquadCommand | WhatsApp eSports Control Center",
  description:
    "AI-powered command console to run your eSports WhatsApp squads, automate announcements, scrims, rosters, and sponsor deliverables."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable}`}>
      <body className="bg-midnight text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
