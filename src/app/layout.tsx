import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANARA - Your AI Study Companion",
  description: "An AI-powered whiteboard designed for Arabic-speaking students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
