import type { Metadata } from "next";

import { type ReactNode } from "react";

import { inter } from "~/lib/fonts";
import { cn } from "~/lib/utils";

import { MSWProvider } from "./mswProvider";
import "./globals.css";

// TODO: recheck metadata
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_WEBSITE_URL!),
  title: "Tranza",
  description: "Description about our app",
};

if (
  process.env.NEXT_RUNTIME === "nodejs" &&
  process.env.NEXT_PUBLIC_MSW_API_MOCKING === "true"
) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { server } = require("~/mswMocks/server");
  server.listen();
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "relative", "w-full")}>
        <MSWProvider>{children}</MSWProvider>
      </body>
    </html>
  );
}
