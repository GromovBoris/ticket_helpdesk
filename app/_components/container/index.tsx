import { ComponentProps } from "react";

import { cn } from "~/lib/utils";

export function Container({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("flex justify-center w-full p-6 lg:px-16", className)}
    >
      {children}
    </div>
  );
}
