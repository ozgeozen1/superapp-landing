import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuperApp — Your AI Life Coach",
  description:
    "AI-powered personal growth coaching that adapts to you. Daily tasks, evening reflections, weekly insights — all personalized by coaches that learn your patterns.",
  openGraph: {
    title: "SuperApp — Your AI Life Coach",
    description:
      "AI-powered personal growth coaching that adapts to you. Daily tasks, evening reflections, weekly insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
