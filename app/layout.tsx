import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const fraunces = Fraunces({ 
  subsets: ["latin"], 
  variable: "--font-display",
  display: "swap",
  style: ['normal', 'italic'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

const geist = Geist({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: "TravelMate — Premium Travel Matching",
  description: "Find your perfect travel companion with AI-powered matching.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} dark`}>
      <body className="font-sans antialiased bg-background text-text-primary selection:bg-accent selection:text-background">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
