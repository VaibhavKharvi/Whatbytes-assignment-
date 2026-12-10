import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "WhatBytes Store | Modern Product Catalog",
  description:
    "Browse curated electronics, clothing, and home essentials with instant URL filtering and persistent cart.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        id="top"
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F6F8FC] text-[#0F2744]"
      >
        <CartProvider>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
