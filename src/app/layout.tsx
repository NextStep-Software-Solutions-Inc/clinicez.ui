import { ClerkProvider } from "@clerk/nextjs";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster as SonnerToaster } from "sonner";
import { Toaster } from "@components/ui/toaster";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import "@styles/globals.css";

import { SWRProvider } from "@provider/swr-provider";
import JotaiProvider from "@provider/JotaiProvider";
import { ThemeProvider } from "@provider/theme-provider";
import SyncTokenClient from "@components/SyncTokenClient";
import BypassAutoplay from "@components/BypassAutoplay";
import { V2MigrationProvider } from "@/components/migration";
const HotJar = dynamic(() => import("@components/HotJar"), { ssr: true });

export const metadata: Metadata = {
  title: "Clinic EZ",
  description: "Optimized Healthcare Management System",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Clinic EZ",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
};

interface Props {
  children: React.ReactNode;
}

/**
 * Root Layout
 * 
 * Global layout wrapping all routes (v1 and v2).
 * Contains:
 * - Clerk authentication
 * - Global CSS
 * - Global providers: Jotai, SWR, Sonner
 * - Analytics: HotJar, Speed Insights, Vercel Analytics
 * - UI: Toasters for notifications
 * 
 * Route-specific layouts (v1, v2) inherit these providers.
 */
export default function RootLayout({ children }: Props) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  return (
    <ClerkProvider publishableKey={publishableKey} signInForceRedirectUrl="/?signin=1">
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <BypassAutoplay />
            <HotJar />
            <JotaiProvider>
              <SyncTokenClient />
              <SWRProvider>
                <V2MigrationProvider>
                  {children}
                </V2MigrationProvider>
                <SpeedInsights />
                <Analytics />
                <SonnerToaster richColors />
                <Toaster />
              </SWRProvider>
            </JotaiProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
