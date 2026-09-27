import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/lib/auth-context";
import { SiteChrome } from "@/components/SiteChrome";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Wassago",
  description: "Marketing et croissance réseaux sociaux",
  icons: {
    icon: "/brand/wassago-mark.png",
    apple: "/brand/wassago-mark.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Wassago",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <AuthProvider>
          <SiteChrome>{children}</SiteChrome>
          <PwaInstallPrompt />
        </AuthProvider>
      </body>
    </html>
  );
}
