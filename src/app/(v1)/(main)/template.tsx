"use client"

import "@styles/globals.css";
import RootHeader from "@components/RootHeader";
import RootFooter from "@components/RootFooter";
import { NotificationBanner } from "@/components/ui/notification-banner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <NotificationBanner />
      <RootHeader className="sticky top-0 z-50"/>
      <div className="flex-1">{children}</div>
      <RootFooter/>
    </div>
  );
}
