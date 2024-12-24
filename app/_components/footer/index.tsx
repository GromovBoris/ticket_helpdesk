import React from "react";

import { cn } from "~/lib/utils";

export function Footer(props: React.ComponentProps<"footer">) {
  return (
    <footer
      {...props}
      className={cn(
        "flex flex-col justify-between sm:flex-row gap-4 text-sm items-center",
        props.className,
      )}
    >
      <span>{"© Tranza app"}</span>

      <div className={"flex flex-col gap-[inherit] sm:flex-row"}>
        <span>{"Privacy Policy"}</span>
        <span>{"Cookie Policy"}</span>
        <span>{"Terms of use"}</span>
      </div>
    </footer>
  );
}
