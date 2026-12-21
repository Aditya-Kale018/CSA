import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { Intro3DVeil } from "@/components/chrome/Intro3DVeil";
import { ToastProvider } from "@/components/ui/ToastProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "CSA VIT Pune — Computer Student Association",
    template: "%s | CSA VIT Pune",
  },
  description:
    "Computer Student Association (CSA) at Vishwakarma Institute of Technology, Pune. Turning Concepts into Reality — a community of thinkers, developers, and innovators.",
  keywords: [
    "CSA VIT Pune",
    "Computer Student Association",
    "VIT Pune",
    "CodeVerse",
    "Cyber Shield",
    "Student Tech Community",
  ],
  openGraph: {
    title: "CSA VIT Pune — Turning Concepts into Reality",
    description:
      "A community of thinkers, developers, and innovators at Vishwakarma Institute of Technology, Pune.",
    type: "website",
    locale: "en_IN",
    siteName: "CSA VIT Pune",
    images: [
      {
        url: "/images/csa-logo-original.jpg",
        width: 952,
        height: 946,
        alt: "CSA VIT Pune Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSA VIT Pune — Computer Student Association",
    description:
      "Turning Concepts into Reality. Student-driven technology community at VIT Pune.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090909] text-[#F4F1EC]">
        <ToastProvider>
          <Suspense fallback={null}>
            <Intro3DVeil />
          </Suspense>
          <ScrollProgress />
          <CustomCursor />
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
