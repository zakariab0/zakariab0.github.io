// app/layout.tsx
import "./global.css";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Footer from "./components/footer";
import { siteUrl } from "./site";

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "Zakaria Bounou",
    template: "%s | Zakaria Bounou",
  },
  description: "Zakaria Bounou — web and mobile projects, from Miqat AI and Sakinah AI to client platforms.",
  openGraph: {
    title: "Zakaria Bounou",
    description: "Zakaria Bounou — web and mobile projects, from Miqat AI and Sakinah AI to client platforms.",
    url: siteUrl,
    siteName: "Zakaria Bounou",
    locale: "en_US",
    type: "website",
    images: [{ url: "/logos/portfolio-share.png", width: 1200, height: 630, alt: "Zakaria Bounou portfolio projects and contact details" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logos/portfolio-share.png"],
    title: "Zakaria Bounou",
    description: "Zakaria Bounou — web and mobile projects, from Miqat AI and Sakinah AI to client platforms.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="site-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <div className="site-shell">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
