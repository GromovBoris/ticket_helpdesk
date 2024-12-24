import { Loader2 } from "lucide-react";

import { cn } from "~/lib/utils";

type TLoaderProps = {
  alignVertical?: boolean;
  className?: string;
};

export function Loader({ alignVertical, className }: TLoaderProps) {
  return (
    <div
      className={cn(
        "mx-auto my-2",
        { "grid grow items-center": alignVertical },
        className,
      )}
    >
      <Loader2 className={"w-12 animate-spin text-blue-500"} />
    </div>
  );
}
