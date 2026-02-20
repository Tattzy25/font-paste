import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tattty - Tattoo Font Generator",
  description: "Generate beautiful tattoo font previews and find the perfect typography for your next tattoo",
  metadataBase: new URL('https://fonts.tattty.com'),
  openGraph: {
    title: "Tattty - Tattoo Font Generator",
    description: "Generate beautiful tattoo font previews and find the perfect typography for your next tattoo",
    url: 'https://fonts.tattty.com',
    siteName: 'Tattty',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tattty - Tattoo Font Generator",
    description: "Generate beautiful tattoo font previews and find the perfect typography for your next tattoo",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
