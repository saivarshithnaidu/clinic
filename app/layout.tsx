import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "AURELIA CARE — AI Powered Healthcare For Modern Patients",
  description:
    "Premium digital healthcare experiences powered by AI. Smart appointment booking, virtual consultations, digital prescriptions, and patient management for modern medical businesses.",
  keywords: [
    "healthcare",
    "AI healthcare",
    "clinic management",
    "telemedicine",
    "digital health",
    "patient portal",
    "Aurelia Care",
  ],
  openGraph: {
    title: "AURELIA CARE — AI Powered Healthcare",
    description:
      "Premium digital healthcare platform powered by artificial intelligence.",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1A202C] font-sans">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
