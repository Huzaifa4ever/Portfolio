import type { Metadata, Viewport } from "next";
import { Cedarville_Cursive, Inter, Space_Grotesk } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

/**
 * Display face, used only for the footer wordmark. Inter is a UI typeface and
 * it is doing the right job everywhere else, but set at 160px it reads as
 * large body text rather than as a mark - it has nothing distinctive left to
 * look at once it is that big. Space Grotesk keeps its character at display
 * size, which is the whole point of the wordmark.
 */
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
});

/**
 * The script face, for two decorative lines.
 *
 * It used to arrive by `@import url(fonts.googleapis.com/...)` on line 1 of
 * globals.css, which is about the most expensive way to load a font: the
 * browser cannot discover it until the main stylesheet has downloaded and
 * parsed, and it then needs a fresh DNS lookup and TLS handshake to another
 * origin before it can paint - all of it render-blocking. Through next/font
 * the file is fetched at build time, served from this domain, and preloaded
 * from the HTML instead.
 */
const cursive = Cedarville_Cursive({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cursive",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className,
          display.variable,
          cursive.variable
        )}
      >
        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
