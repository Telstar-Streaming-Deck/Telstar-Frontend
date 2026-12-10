import type { Metadata } from "next";
import "./globals.css";
import { Stick,Inter} from "next/font/google";

const stick = Stick({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-stick",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});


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
    <html lang="en" className={`${stick.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}