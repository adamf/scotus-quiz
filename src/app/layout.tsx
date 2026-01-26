import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Supreme Court Quiz - How Would You Have Decided?",
  description:
    "Test your judicial reasoning by deciding landmark Supreme Court cases. Discover which constitutional amendments align with your values.",
  metadataBase: new URL("https://scotus-quiz.vercel.app"),
  openGraph: {
    title: "Supreme Court Quiz - How Would You Have Decided?",
    description:
      "Test your judicial reasoning by deciding landmark Supreme Court cases. Discover which constitutional amendments align with your values.",
    type: "website",
    siteName: "Supreme Court Quiz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supreme Court Quiz - How Would You Have Decided?",
    description:
      "Test your judicial reasoning by deciding landmark Supreme Court cases.",
    creator: "@WriteAheadLog",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}
      >
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
