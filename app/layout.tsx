import type { Metadata, Viewport } from "next";
import { Corben, Quicksand, Work_Sans } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand", display: "swap" });
const corben = Corben({ subsets: ["latin"], weight: "400", variable: "--font-corben", display: "swap" });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Mike Agoya",
  description: "What Mike Agoya is building, what he has built, and what friends say about working with him.",
};

export const viewport: Viewport = {
  themeColor: "#1b1a18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${corben.variable} ${workSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
