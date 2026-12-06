import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/content/portfolio";
import { ModeProvider, modeBootScript } from "@/components/mode/ModeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.headline} | ${profile.name}`;

export const metadata: Metadata = {
  title,
  description: profile.sub,
  openGraph: {
    title,
    description: profile.sub,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="mode-boot" strategy="beforeInteractive">
          {modeBootScript}
        </Script>
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
