import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { AcademyEntryTransformation } from "@/components/effects/academy-entry-transformation";
import { AcademySymbolLayer } from "@/components/effects/academy-symbol-layer";
import { SectionSpellBridge } from "@/components/effects/section-spell-bridge";
import { SiteAtmosphere } from "@/components/effects/site-atmosphere";
import { AcademyAmbientAudio } from "@/components/experience/academy-ambient-audio";
import { ExperienceRoot } from "@/components/experience/experience-root";
import { Footer } from "@/components/layout/footer";
import { AcademyIntro } from "@/components/layout/academy-intro";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { SkipLink } from "@/components/layout/skip-link";
import { ActiveSectionProvider } from "@/components/providers/active-section-context";
import { GithubReposProvider } from "@/components/providers/github-repos-context";
import { PortfolioExperienceProvider } from "@/components/providers/portfolio-experience-context";
import { SiteProviders } from "@/components/providers/site-providers";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: true,
  weight: ["500", "600", "700"],
});

const siteUrl = new URL(siteConfig.url);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: [
    "Beshoy Simon",
    "portfolio",
    "AI engineer",
    "game developer",
    "creative technologist",
    "Next.js",
    "TypeScript",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og.png"],
    creator: "@beshoysimon",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0807",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [
    siteConfig.social.github,
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
    siteConfig.social.tiktok,
  ],
  jobTitle: "AI Engineer",
  knowsAbout: ["Artificial Intelligence", "Game Development", "Creative Technology", "Web Development"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} h-full`}>
      <body className="min-h-full overflow-x-hidden bg-[var(--background)] text-[var(--foreground)] antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteProviders>
          <ActiveSectionProvider>
            <PortfolioExperienceProvider>
              <GithubReposProvider>
                <AcademyAmbientAudio />
                <SiteAtmosphere />
                <AcademySymbolLayer />
                <AcademyEntryTransformation />
                <LoadingScreen />
                <AcademyIntro />
                <SkipLink />
                <Navbar />
                <SectionSpellBridge />
                <div id="site-stage" className="relative z-[1] isolate">
                  {children}
                  <Footer />
                </div>
                <ExperienceRoot />
              </GithubReposProvider>
            </PortfolioExperienceProvider>
          </ActiveSectionProvider>
        </SiteProviders>
      </body>
    </html>
  );
}
