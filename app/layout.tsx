import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

const SITE = "https://souravsingh.vercel.app"; // update to your real domain after deploy

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Sourav Singh — Software Engineer",
  description:
    "Software engineer building low-latency systems, multi-agent AI, and full-stack products. C++ trading gateways, TLS/ACME infrastructure, MCP orchestration and production React.",
  keywords: [
    "Sourav Singh",
    "Software Engineer",
    "Systems Engineer",
    "AI Engineer",
    "C++",
    "Multi-Agent",
    "MCP",
    "Full Stack",
    "Portfolio",
  ],
  authors: [{ name: "Sourav Singh" }],
  openGraph: {
    title: "Sourav Singh — Software Engineer",
    description:
      "Low-latency systems, multi-agent AI, and full-stack products.",
    url: SITE,
    siteName: "Sourav Singh",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sourav Singh — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sourav Singh — Software Engineer",
    description:
      "Low-latency systems, multi-agent AI, and full-stack products.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;450;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
