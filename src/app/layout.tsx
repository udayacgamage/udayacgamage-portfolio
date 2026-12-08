import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Udaya Chathuranga",
      url: "https://www.udayacgamage.dev",
      image: "https://www.udayacgamage.dev/profile.webp",
      jobTitle: "BICT (Honours) Undergraduate — Network Technology",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Sri Jayewardenepura",
      },
      sameAs: [
        "https://github.com/udayacgamage",
        "https://www.linkedin.com/in/udaya-chathuranga/",
        "https://x.com/udayacgamage",
      ],
    },
    {
      "@type": "WebSite",
      name: "Udaya Chathuranga",
      url: "https://www.udayacgamage.dev",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.udayacgamage.dev"),
  title: "Udaya Chathuranga — Networking, Security & Development",
  description:
    "Udaya Chathuranga — BICT undergraduate at the University of Sri Jayewardenepura focusing on network engineering, cyber security, IoT telemetry, and software development.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Udaya Chathuranga — Networking, Security & Development",
    description:
      "Network engineering, IoT telemetry pipelines, and software development portfolio of Udaya Chathuranga.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Udaya Chathuranga — Networking, Security & Development",
    description:
      "Network engineering, IoT telemetry pipelines, and software development portfolio of Udaya Chathuranga.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  var theme = saved || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
