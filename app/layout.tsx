// app/layout.tsx
import "./global.css";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Footer from "./components/footer";
import { siteUrl } from "./site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "Zakaria Bounou",
    template: "%s | Zakaria Bounou",
  },
  description: "Full-Stack Software Engineer specializing in Java, PHP, Python, and modern web technologies.",
  openGraph: {
    title: "Zakaria Bounou",
    description: "Full-Stack Software Engineer specializing in Java, PHP, Python, and modern web technologies.",
    url: siteUrl,
    siteName: "Zakaria Bounou",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zakaria Bounou",
    description: "Full-Stack Software Engineer specializing in Java, PHP, Python, and modern web technologies.",
    creator: "@zakariabounou",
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
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "NcYI6AaN1NLYNYRJKntQcoJ0stFodzOvIsNDpqXOGfw",
  },
};

// ================= JSON-LD blocks =================
const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: "Zakaria Bounou",
  // Add SearchAction only if you actually have /search implemented.
  // potentialAction: {
  //   "@type": "SearchAction",
  //   target: `${siteUrl}/search?q={search_term_string}`,
  //   "query-input": "required name=search_term_string",
  // },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}#person`,
  name: "Zakaria Bounou",
  alternateName: ["zakariab0"],
  jobTitle: "Full-Stack Software Engineer",
  url: siteUrl,
  sameAs: [
    "https://github.com/zakariab0",
    "https://linkedin.com/in/zakariabounou",
  ],
  worksFor: { "@type": "Organization", name: "La Voie Express" },
  knowsAbout: [
    "Full-Stack Development",
    "Backend Engineering",
    "Java",
    "Spring Boot",
    "PHP",
    "Laravel",
    "Symfony",
    "Python",
    "PostgreSQL",
    "MySQL",
    "SQL Server",
    "Docker",
    "Jenkins",
    "REST APIs",
    "Performance optimization",
    "Microservices",
    "Distributed systems",
    "Technical writing",
    "Developer tooling",
  ],
};

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        "text-black bg-white dark:text-white dark:bg-black",
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <body className="antialiased max-w-xl mx-4 mt-8 lg:mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <main className="flex-auto min-w-0 flex flex-col px-2 md:px-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
