import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dera — Khalishah Azzahra Dellanggra | Portfolio",
  description:
    "Frontend Developer & UI/UX Enthusiast. D4 Business Information Systems at Polinema. Paragon Scholarship Program Grantee 2026.",
  keywords: [
    "Khalishah Azzahra Dellanggra",
    "Dera",
    "Frontend Developer",
    "UI/UX",
    "Polinema",
    "Portfolio",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Khalishah Azzahra Dellanggra" }],
  openGraph: {
    title: "Dera — Khalishah Azzahra Dellanggra | Portfolio",
    description:
      "Frontend Developer & UI/UX Enthusiast. D4 Business Information Systems at Polinema. Paragon Scholarship Program Grantee 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Playfair+Display:ital,wght@0,700;1,400;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#FAF9FC] text-[#181226] font-jakarta">
        {children}
      </body>
    </html>
  );
}
