import type { Metadata } from "next";
import { Anton, Geist, Manrope, Noto_Sans_Bengali } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
// Bengali fallback for the Bangla video titles. Not preloaded: the unicode-range means it only downloads when Bengali text renders.
const bengali = Noto_Sans_Bengali({ variable: "--font-bengali", subsets: ["bengali"], preload: false });

export const metadata: Metadata = {
  title: `${site.name} — Video Editor`,
  description: `${site.title}. ${site.intro.summary}`,
  openGraph: {
    type: "profile",
    title: `${site.name} — Video Editor`,
    description: site.intro.summary,
    images: [{ url: "/media/saif-portrait.png", alt: site.name }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} ${anton.variable} ${bengali.variable}`} suppressHydrationWarning>
      <body className="min-h-svh">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
