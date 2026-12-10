import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/app/providers/ThemeProvider";
import { SITE_CONFIG } from "@/app/constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "Fathima Saba K | Full Stack Developer",
  description:
    "Fathima Saba K is a Full Stack Developer based in Kerala, India, with practical experience in React.js, WordPress and responsive web application development.",
  keywords: [
    "Fathima Saba K",
    "Full Stack Developer",
    "React.js Developer",
    "WordPress Developer",
    "Frontend Developer",
    "Kerala",
    "India",
    "Next.js",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: "Fathima Saba K | Full Stack Developer",
    description:
      "Fathima Saba K is a Full Stack Developer based in Kerala, India, with practical experience in React.js, WordPress and responsive web application development.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fathima Saba K — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fathima Saba K | Full Stack Developer",
    description:
      "Fathima Saba K is a Full Stack Developer based in Kerala, India, with practical experience in React.js, WordPress and responsive web application development.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: "Full Stack Developer",
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malappuram",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Calicut",
    },
    sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.github],
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
