import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Telstar",
  description: "Real-Time Stream Control and Overlay Management System",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}