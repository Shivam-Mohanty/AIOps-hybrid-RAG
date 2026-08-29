import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AIOps Adaptive Hybrid RAG Diagnostic Assistant",
  description:
    "Enterprise Glass-Box AIOps incident diagnosis powered by dynamic query routing, BM25 + FAISS score fusion, and neural cross-encoder reranking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0B0F19] text-slate-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
