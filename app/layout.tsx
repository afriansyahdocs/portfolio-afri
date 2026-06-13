import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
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
  title: "Afriasyah Septyarno — Web Developer",
  description: "Portfolio web developer yang berpengalaman di HTML, CSS, PHP, JavaScript, Laravel, dan Tailwind CSS.",
  keywords: ["web developer", "portfolio", "Laravel", "Next.js", "Afriasyah"],
  authors: [{ name: "Afriasyah Septyarno" }],
  openGraph: {
    title: "Afriasyah Septyarno — Web Developer",
    description: "Portfolio web developer yang berpengalaman di HTML, CSS, PHP, JavaScript, Laravel, dan Tailwind CSS.",
    url: "https://portfolio-afri.vercel.app",
    siteName: "Afriasyah Septyarno",
    images: [
      {
        url: "/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "Afriasyah Septyarno — Web Developer",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
