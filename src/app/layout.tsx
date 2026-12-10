import type { Metadata } from "next";
import { Manrope, Inter, Space_Grotesk, Rubik_Wet_Paint } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/data/site";
import { getBaseUrl } from "@/data/routes";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingChatWidget } from "@/components/chat/FloatingChatWidget";
import { StartupIntro } from "@/components/intro/StartupIntro";
import SmoothScroll from "@/motion/SmoothScroll";
import { DripTransitionProvider } from "@/components/animorio/drip/DripTransitionProvider";
import CustomCursor from "@/motion/CustomCursor";
import { LimeScrollProgress } from "@/components/ui/LimeScrollProgress";
import { DotGridPointerListener } from "@/components/ui/DotGridPointerListener";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const rubikWetPaint = Rubik_Wet_Paint({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-melty",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${siteConfig.name} — ${siteConfig.descriptor}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "LeadEdge Marketing Agency",
    "Digital Marketing Agency",
    "Technical SEO",
    "Meta Ads Management",
    "Paid Social Acquisition",
    "Social Media Creative Direction",
    "Custom Web Development",
    "High Performance Growth",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.descriptor}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/logo/logo-stacked.svg",
        width: 1024,
        height: 1024,
        alt: "LeadEdge Marketing Agency Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.descriptor}`,
    description: siteConfig.description,
    images: ["/logo/logo-stacked.svg"],
  },
  icons: {
    icon: [
      { url: "/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/logo/favicon.svg",
    apple: "/icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth dark ${manrope.variable} ${inter.variable} ${spaceGrotesk.variable} ${rubikWetPaint.variable}`}
      data-theme="dark"
    >
      <body className="min-h-screen flex flex-col bg-[#0B0B0B] text-white selection:bg-[#C8FF32] selection:text-[#050505] antialiased relative">
        {/* Film grain subtle cinematic texture overlay */}
        <div aria-hidden="true" className="film-grain" />

        {/* Electric Lime Scroll Progress Hairline */}
        <LimeScrollProgress />

        {/* Pointer Listener */}
        <DotGridPointerListener />

        {/* Custom cursor */}
        <CustomCursor />

        {/* Startup Intro */}
        <StartupIntro />

        {/* WCAG 2.2 Skip-To-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[10003] px-4 py-2 rounded-md bg-[#C8FF32] text-[#050505] font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Skip to main content
        </a>

        {/* Smooth Lenis Scrolling & Drip Route Transition Provider */}
        <SmoothScroll>
          <DripTransitionProvider>
            {/* Global Obsidian Navigation */}
            <Navbar />

            {/* Active Route Payload */}
            <div id="main-content" className="flex-1 flex flex-col">
              {children}
            </div>

            {/* Global Obsidian Footer */}
            <Footer />

            {/* Global AI Chat Assistant */}
            <FloatingChatWidget />
          </DripTransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
