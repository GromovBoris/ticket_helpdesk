import { ReactNode } from "react";

import { cn } from "~/lib/utils";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "m-auto flex h-auto w-full flex-1 flex-col items-center gap-8",
        "lg:flex-row lg:justify-between lg:gap-16",
      )}
    >
      {children}
    </div>
  );
}
