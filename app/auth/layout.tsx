import { ReactNode } from "react";

import { Container } from "~/app/_components/container";
import { Footer } from "~/app/_components/footer";
import { Header } from "~/app/auth/_components/layout/header/header";
import { cn } from "~/lib/utils";

const containerStyles = "w-full max-w-screen-sm lg:max-w-screen-xl";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>
        {`
          :root, body {
            background-color: #0f172a;
          }
        `}
      </style>

      <div
        className={
          "flex size-full min-h-screen flex-col bg-slate-900 text-white"
        }
      >
        <Container>
          <Header className={containerStyles} />
        </Container>

        <Container className={"flex-1"}>
          <main className={cn(containerStyles, "grid py-8")}>{children}</main>
        </Container>

        <Container className={"z-10 bg-slate-900"}>
          <Footer className={containerStyles} />
        </Container>
      </div>
    </>
  );
}
