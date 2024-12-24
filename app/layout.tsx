import type { Metadata } from "next";
import type { ReactNode } from "react";

import { inter } from "~/lib/fonts";
import { cn } from "~/lib/utils";

import "./globals.css";

// TODO: recheck metadata
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_WEBSITE_URL!),
  title: "Tranza",
  description: "Description about our app",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "relative", "w-full")}>
        {children}
      </body>
    </html>
  );
}
