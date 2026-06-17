import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Himash Ruwanga | Software Engineer",
  description:
    "Full Stack Software Engineer specializing in scalable distributed systems, modern web applications, and cloud infrastructure.",
  keywords: [
    "software engineer",
    "full stack developer",
    "react",
    "next.js",
    "typescript",
    "node.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
