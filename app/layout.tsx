import type { Metadata } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import ScrollAnimations from "@/components/ScrollAnimations";
import "./globals.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Synertec OPC | Construction & Technology Solutions",
  description:
    "Synertec OPC delivers construction, infrastructure and technology solutions, backed by over 10 years of experience through Larkin Enterprises Limited.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body><ScrollAnimations />{children}</body>
    </html>
  );
}
