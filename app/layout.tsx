import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creative Portfolio",
  description: "Showcase design and creative work with a curated gallery of projects, case studies, client testimonials, and a direct path to get in touch",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}