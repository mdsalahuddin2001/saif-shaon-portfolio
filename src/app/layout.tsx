import type { Metadata } from "next";
import { Inter, La_Belle_Aurore } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const belle = La_Belle_Aurore({
  variable: "--font-belle",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Cliplab Studio",
  description: "We create high-energy, engaging edits that keep viewers hooked and help you grow your audience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${belle.variable}`}>
      <body className="min-h-svh">{children}</body>
    </html>
  );
}
