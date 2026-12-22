
import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://YOUR-VERCEL-DOMAIN.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Mr Saqib | Official Portfolio - By Dark Empire",
    template: "%s | Mr Saqib - Dark Empire",
  },

  description:
    "Explore the official Mr Saqib portfolio from Dark Empire. Discover website design, development, creative projects, digital identity and the philosophy behind Dark Empire.",

  applicationName: "Dark Empire",

  keywords: [
    "Mr Saqib",
    "Mr Saqib tools",
    "Mr Saqib portfolio",
    "Mr Saqib website designer",
    "Mr Saqib bot",
    "Mr Saqib 242",
    "Dark Empire portfolio",
    "Mr Saqib Ka Abu",
    "web development",
    "creative developer",
  ],

  authors: [{ name: "Mr Saqib" }],
  creator: "Dark Empire",
  publisher: "Dark Empire",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "/",
    title: "Mr Saqib | Official Portfolio - Dark Empire",
    description:
      "Discover Mr Saqib's digital portfolio, website design journey and Dark Empire.",
    siteName: "Dark Empire",
    images: [
      {
        url: "https://dark-empire-free-hosting.ct.ws/uploads/Empire_.jpg",
        width: 1200,
        height: 630,
        alt: "Dark Empire logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mr Saqib | Dark Empire",
    description:
      "Explore the official portfolio of Mr Saqib.",
    images: [
      "https://dark-empire-free-hosting.ct.ws/uploads/Empire_.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      {
        url: "https://dark-empire-free-hosting.ct.ws/uploads/Empire_.jpg",
        type: "image/jpeg",
      },
    ],
    shortcut:
      "https://dark-empire-free-hosting.ct.ws/uploads/Empire_.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070711",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Mr Saqib Official Portfolio",
  url: siteUrl,
  description:
    "Official portfolio of Mr Saqib, featuring website design, development and Dark Empire.",
  mainEntity: {
    "@type": "Person",
    name: "Mr Saqib",
    jobTitle: "Website Designer",
    description:
      "A creative individual interested in website design and development.",
    image:
      "https://dark-empire-free-hosting.ct.ws/uploads/Empire_.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="empire">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
