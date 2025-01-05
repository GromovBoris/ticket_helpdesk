import Link from "next/link";

import { AuthRoute } from "~/app/auth/routes";
import { cn } from "~/lib/utils";

//TODO: delete this page & replace with landing page when ready
export default function Home() {
  return (
    <>
      <style>
        {`
          :root, body {
            background-color: #0f172a;
          }
        `}
      </style>
      <main
        className={cn("grid min-h-screen place-items-center p-24 text-white")}
      >
        <div className="grid gap-4">
          <h1 className={"text-xl"}>Active routes:</h1>
          <ul>
            {[AuthRoute].flatMap((def) =>
              Object.values(def).map((link) => (
                <li key={link}>
                  <Link href={link}>{link}</Link>
                </li>
              )),
            )}
          </ul>
        </div>
      </main>{" "}
    </>
  );
}
