import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { PwaProvider } from "@/components/pwa-provider";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | Software Development Engineer`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  applicationName: "Dev by Sahil",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Dev by Sahil",
    statusBarStyle: "default",
  },
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  publisher: DATA.name,
  category: "technology",
  classification: "Software engineering portfolio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Sahil",
    "Software Development Engineer",
    "Backend Engineering",
    "Distributed Systems",
    "Real-time Platforms",
    "AI-enabled Products",
  ],
  alternates: {
    canonical: DATA.url,
  },
  openGraph: {
    title: `${DATA.name} | Software Development Engineer`,
    description: DATA.description,
    url: DATA.url,
    siteName: "Dev by Sahil",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sahil - Software Development Engineer building backend and distributed systems",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name} | Software Development Engineer`,
    description: DATA.description,
    card: "summary_large_image",
    images: [
      {
        url: "/opengraph-image",
        alt: "Sahil - Software Development Engineer building backend and distributed systems",
      },
    ],
    creator: "@sa_hilll94",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#191919" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative"
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <PwaProvider>
            <TooltipProvider delayDuration={0}>
              <div className="absolute inset-x-0 top-0 z-0 h-[100px] overflow-hidden [body:has(.portfolio-overview)_&]:h-[clamp(2rem,calc(20svh-9rem),6.25rem)]">
                <FlickeringGrid
                  className="h-full w-full"
                  squareSize={2}
                  gridGap={2}
                  style={{
                    maskImage: "linear-gradient(to bottom, black, transparent)",
                    WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                  }}
                />
              </div>
              <div className="relative z-10 mx-auto max-w-2xl px-4 pt-12 pb-24 has-[.portfolio-overview]:pt-0 sm:px-6 sm:pt-24 sm:has-[.portfolio-overview]:pt-0">
                {children}
              </div>
              <Navbar />
            </TooltipProvider>
          </PwaProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
