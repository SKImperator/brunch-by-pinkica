import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brunch by Pinkica - Handcrafted Brunch Experiences",
  description:
    "Where every morning becomes magic. Handcrafted brunch experiences made with love, creativity, and the finest ingredients.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
