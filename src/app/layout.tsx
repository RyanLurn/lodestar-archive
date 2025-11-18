import type { Metadata } from "next";

import { SpeedInsights } from "@vercel/speed-insights/next";

import "@/app/globals.css";
import { Geist_Mono, Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { ModeToggle } from "@/components/mode-toggle";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  description: "Ryan Luong's personal notes",
  title: "Lodestar Archive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <ModeToggle className="fixed top-3 right-3 z-50" />
          <div className="h-dvh">{children}</div>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
