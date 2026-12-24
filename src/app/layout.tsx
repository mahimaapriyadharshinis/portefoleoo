import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "S. Mahimaa Priyadharshini — Software Engineer",
  description:
    "Portfolio of S. Mahimaa Priyadharshini — third-year CSE student at VIT Vellore, interned at Titan, building LLM applications and full-stack products.",
  openGraph: {
    title: "S. Mahimaa Priyadharshini — Software Engineer",
    description:
      "AI/ML & Full-Stack Software Engineer. VIT Vellore '28 · Interned at Titan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Onest:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-[100] opacity-[0.032]"
        />
        {children}
      </body>
    </html>
  );
}
