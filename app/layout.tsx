"use client";

// import type { Metadata } from "next";

import { type ReactNode, useEffect } from "react";

import { inter } from "~/lib/fonts";
import { cn } from "~/lib/utils";

import "./globals.css";

// TODO: recheck metadata
// export const metadata: Metadata = {
//   metadataBase: new URL(process.env.NEXT_PUBLIC_WEBSITE_URL!),
//   title: "Tranza",
//   description: "Description about our app",
// };

if (process.env.NEXT_PUBLIC_MSW_API_MOCKING === "true") {
  const { initMSW } = await import("../mswMocks");
  await initMSW();
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_MSW_API_MOCKING === "true") {
      import("../mswMocks").then(({ initMSW }) => initMSW());
    }
  }, []); // Ensure this only runs once, after the first render

  return (
    <html lang="en">
      <body className={cn(inter.className, "relative", "w-full")}>
        {children}
      </body>
    </html>
  );
}
