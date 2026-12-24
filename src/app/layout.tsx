import type { Metadata } from "next";
import { Be_Vietnam_Pro, Laila } from "next/font/google";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import "./globals.css";

const laila = Laila({
  variable: "--font-laila",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kenspire Advisors — Inspired by Knowledge. Built for Growth.",
  description:
    "Strategy & management consulting across Chennai, Bangalore, Madurai, and Tuticorin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${laila.variable} ${beVietnamPro.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#141D14] text-[#F2F5F0] font-sans selection:bg-[#9ECC8D] selection:text-[#141D14]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
