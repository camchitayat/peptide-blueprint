import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Peptide Blueprint | Premium Wellness Ebook",
  description:
    "Hundreds of hours of peptide research distilled into a calm, responsible framework for clarity, discernment, and better questions before buying.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
