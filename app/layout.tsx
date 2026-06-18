import type { Metadata, Viewport } from "next";
import "./globals.css";
import { serifDisplay, sans } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Intro from "@/components/intro/Intro";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Commonwealth Neurodiversity Innovation Consortium",
  description:
    "A statewide convening for neurodiversity innovation — convened & architected by DataIsData, innovation & transformation connectors for public sector and higher ed.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Expose both font CSS variables to the whole tree.
    <html lang="en" className={`${serifDisplay.variable} ${sans.variable}`}>
      <body className="overflow-x-hidden font-sans antialiased">
        {/* SmoothScrollProvider owns the Lenis + GSAP loop and shares the
            Lenis instance via context (used by the intro to lock scroll). */}
        <SmoothScrollProvider>
          <ScrollProgress />
          <Intro />
          <Nav />
          <main id="top">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
