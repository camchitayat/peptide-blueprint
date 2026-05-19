import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Peptide Blueprint — Peptide Guide for Beginners",
  description:
    "The beginner's guide to peptides: what works, what's hype, what to ask your doctor, and what red flags to avoid before spending a dollar.",
  openGraph: {
    title:
      "The Peptide Blueprint | What Every Beginner Needs to Know Before Spending on Peptides",
    description:
      "The beginner's guide to peptides: what works, what's hype, what to ask your doctor, and what red flags to avoid before spending a dollar.",
  },
  twitter: {
    title:
      "The Peptide Blueprint | What Every Beginner Needs to Know Before Spending on Peptides",
    description:
      "The beginner's guide to peptides: what works, what's hype, what to ask your doctor, and what red flags to avoid before spending a dollar.",
  },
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
