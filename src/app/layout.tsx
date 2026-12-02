import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yellowfiber — More Than Just Connectivity",
  description:
    "Yellowfiber is preparing to deliver fast, reliable fiber internet connectivity to homes and Small & Medium Enterprises (SMEs) across major cities in Indonesia.",
  keywords: [
    "Yellowfiber",
    "fiber internet",
    "Indonesia internet",
    "SME internet",
    "home broadband",
    "ISEE",
  ],
  openGraph: {
    title: "Yellowfiber — More Than Just Connectivity",
    description:
      "Fast, reliable internet connectivity for homes and SMEs across major cities in Indonesia.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-[#0F172A] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
