import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Mehtab Singh — AI/ML Engineer from Amritsar. Research on multilingual NLP, graph ML and robust computer vision, experience at Bharti Airtel, and an AI assistant you can ask about my work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Mehtab Singh — AI/ML Engineer", template: "%s · Mehtab Singh" },
  description,
  keywords: ["Mehtab Singh", "AI Engineer", "ML Engineer", "Data Scientist", "Portfolio", "Amritsar", "NLP"],
  authors: [{ name: "Mehtab Singh" }],
  openGraph: {
    type: "website",
    title: "Mehtab Singh — AI/ML Engineer",
    description,
    images: ["/images/mehtab1.png"],
  },
  twitter: { card: "summary_large_image", title: "Mehtab Singh — AI/ML Engineer", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#07080c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
