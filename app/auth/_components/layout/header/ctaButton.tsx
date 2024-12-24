"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ComponentProps } from "react";

import { AuthRoute } from "~/app/auth/routes";
import { Button } from "~/components/ui/button";

type TCtaButtonProps = {
  buttonSize?: ComponentProps<typeof Button>["size"];
  className?: string;
};

export function CtaButton({ className, buttonSize = "lg" }: TCtaButtonProps) {
  const pathname = usePathname();

  const { href, label } =
    pathname === AuthRoute.signIn || pathname === AuthRoute.main
      ? { href: AuthRoute.signUp, label: "Sign up" }
      : { href: AuthRoute.signIn, label: "Log in" };

  return (
    <Link href={href}>
      <Button className={className} size={buttonSize} variant={"primary"}>
        {label}
      </Button>
    </Link>
  );
}
