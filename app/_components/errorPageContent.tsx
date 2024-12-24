"use client";

import { CircleX } from "lucide-react";
import { useEffect } from "react";

import { Button } from "~/components/ui/button";

export type TErrorPageProps = {
  error: { digest?: string } & Error;
  reset: () => void;
};

export default function ErrorPageContent({ error, reset }: TErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex w-full flex-1 items-center justify-center p-6 lg:px-16">
      <div className={"grid gap-6 text-center"}>
        <div>
          <CircleX
            className={"mx-auto size-16 text-red-500"}
            strokeWidth={1.25}
          />
        </div>

        <h1 className={"text-5xl"}>{"Error"}</h1>

        <p className={"mb-6 text-base text-slate-500"}>
          {"Something went wrong!"}
        </p>

        <Button
          className={"rounded-full"}
          onClick={() => reset()}
          size={"lg"}
          variant={"primary"}
        >
          {"Try again"}
        </Button>
      </div>
    </main>
  );
}
