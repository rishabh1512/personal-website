import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/app/_components/header";
import Footer from "@/app/_components/footer";
import PlausibleTracker from "@/app/_components/tracker/plausible-tracker";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rishabh Kumar",
  description: "Full stack developer who builds, ships, and stays curious.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Rishabh Kumar",
    url: "https://www.rishabhkumar.dev",
    siteName: "Rishabh Kumar",
    description:
      "Building things that matter. Code to production, start to finish.",
    images: "https://www.rishabhkumar.dev/images/og-image.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hankenGrotesk.variable}`}>
      <body className="mx-auto min-h-screen max-w-3xl w-full px-4 flex flex-col">
        <PlausibleTracker />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
