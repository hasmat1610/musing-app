import type { Metadata } from "next";
import { DM_Sans, Charm } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/fonts/icomoon/style.css";
import "./globals.css";
import ToastProvider from "../components/ToastProvider";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const charm = Charm({
  variable: "--font-charm",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Musing | Empowering Every Emotion",
  description: "Musing helps you track emotions, discover mood patterns, and receive personalized recommendations to support your mental wellness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${charm.variable}`}>
      <body className="antialiased">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
