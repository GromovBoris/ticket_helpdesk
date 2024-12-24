import Image from "next/image";
import { ComponentProps } from "react";

import { cn } from "~/lib/utils";
import Logo from "~/public/logo-light.svg";

import { CtaButton } from "./ctaButton";

export function Header(props: ComponentProps<"header">) {
  return (
    <header
      {...props}
      className={cn(
        props.className,
        "w-full flex justify-between items-center",
      )}
    >
      <Image
        alt={"tranza app logo"}
        className={"w-auto min-w-12 max-w-40 text-white"}
        height={Logo.height}
        loading={"eager"}
        src={Logo.src}
        width={Logo.width}
      />
      <CtaButton />
    </header>
  );
}
