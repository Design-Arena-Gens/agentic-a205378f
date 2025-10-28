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
  title: "Hi Builder",
  description:
    "Design a thoughtful hi with customizable tone, personal notes, and instant copying.",
  metadataBase: new URL("https://agentic-a205378f.vercel.app"),
  openGraph: {
    title: "Hi Builder",
    description:
      "Level up your greetings with tone presets and personal touches.",
    url: "https://agentic-a205378f.vercel.app",
    siteName: "Hi Builder",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hi Builder",
    description:
      "Level up your greetings with tone presets and personal touches.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
