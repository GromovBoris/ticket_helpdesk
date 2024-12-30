"use client";
import { ShieldAlert } from "lucide-react";
import React from "react";
import useSWR from "swr";

import { mockApi, testRoutes, TUser } from "~/lib/api/test";
import { cn } from "~/lib/utils";

export default function MockApiPage() {
  const { data, error, isLoading } = useSWR<TUser[]>(testRoutes.users, () =>
    mockApi.getUsers().then((res) => res),
  );

  return (
    <main className={cn("grid place-items-center p-24 text-white")}>
      <div className="grid place-items-center gap-4">
        <ShieldAlert className="size-20 text-red-500" />
        <h1 className={"text-xl "}>Mock data</h1>
        <div>
          <h3>Response:</h3>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error: {error.message}</p>
          ) : (
            <pre>{JSON.stringify(data, null, 2)}</pre>
          )}
        </div>
      </div>
    </main>
  );
}
