import Link from "next/link";

import { AuthRoute } from "~/app/auth/routes";
import { Button } from "~/components/ui/button";

export default function Page() {
  return (
    <div className={"grid size-full place-items-center gap-12 text-center"}>
      <h1 className={"text-5xl"}>{"404 - Page not found"}</h1>

      <Link className={"mx-auto w-full max-w-48"} href={AuthRoute.signIn}>
        <Button className={"rounded-full"} size={"lg"} variant={"primary"}>
          {"Log in"}
        </Button>
      </Link>
    </div>
  );
}
