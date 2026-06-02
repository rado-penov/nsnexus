import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "NS Nexus – NetSuite Consulting & Implementation Experts",
  description:
    "Expert post-implementation support, functional consultancy, and integration solutions to maximise your NetSuite investment. London-based NetSuite specialists.",
  keywords: "NetSuite consulting, NetSuite support, NetSuite integration, ERP consultancy, London",
  openGraph: {
    title: "NS Nexus – NetSuite Consulting Experts",
    description: "Maximise your NetSuite investment with expert consulting, support, and integrations.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
