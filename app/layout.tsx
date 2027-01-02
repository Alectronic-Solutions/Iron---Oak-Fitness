import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/site";
import { DemoChat } from "@/components/DemoChat";
import { BASE_PATH } from "@/lib/site";
import DemoNotice from "./DemoNotice";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/layout/SampleBar';
import ThankYou from '@/components/ThankYou';

export const viewport: Viewport = {
  themeColor: "#0e0f11",
  colorScheme: "dark",
};

// The picture a shared link shows.
const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "A loaded barbell on a wood floor, with the words Strength, grounded" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: ${SITE_TAGLINE}`,
    template: `%s, ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    images: [OG_IMAGE],
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description:
      "A small strength gym. Group classes, 1-on-1 personal training, and flexible membership. Book in seconds.",
  },
  twitter: {
    images: [OG_IMAGE.url],
    card: "summary_large_image",
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description:
      "A small strength gym. Group classes, 1-on-1 personal training, and flexible membership. Book in seconds.",
  },
  manifest: "/manifest.webmanifest",
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className="bg-ink text-bone antialiased">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-100 focus-visible:rounded-md focus-visible:bg-bronze focus-visible:px-4 focus-visible:py-2 focus-visible:font-display focus-visible:text-sm focus-focus-visible:tracking-wider focus-visible:text-ink"
        >
          Skip to content
        </a>
        <SampleBar />
        <MotionProvider>
          <div className="flex min-h-dvh flex-col">
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
              {children}
            </main>
            <Footer />
            <DemoNotice />
          </div>
          <ThankYou />
        <DemoChat
            site="iron-oak"
            name="Iron & Oak"
            note="AI assistant for a fictional gym. It can make mistakes, and it can't book you into a class."
            greeting="Hey! Looking for a class, a price, or a first step? Ask me."
            starters={["I've never touched a barbell", "What's on tonight?", "Which membership fits 2 classes a week?"]}
            base={BASE_PATH}
            pages={{ "/schedule": "the schedule", "/membership": "the membership prices", "/free-trial": "the free class form", "/trainers": "the coaches", "/classes": "the class list", "/training": "the personal training page", "/faq": "the FAQ", "/contact": "the address and hours" }}
            theme={{
              "--chat-main": "#C9A227",
              "--chat-on-main": "#0E0F11",
              "--chat-paper": "#1E2126",
              "--chat-card": "#2F343B",
              "--chat-ink": "#F4F1EA",
              "--chat-line": "rgb(244 241 234 / 0.28)",
              "--chat-radius": "6px",
              "--chat-font": "var(--font-sans)",
              "--chat-head-font": "var(--font-display)",
            }}
          />
          <MobileCtaBar />
        </MotionProvider>
      </body>
    </html>
  );
}
