import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaung Htike San — Product Designer",
  description: "Portfolio of Kaung Htike San, a product designer turning complex product challenges into simple digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
