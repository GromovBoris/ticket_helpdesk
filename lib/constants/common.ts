export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.slice(-1) === "/"
    ? process.env.NEXT_PUBLIC_API_BASE_URL.slice(0, -1)
    : process.env.NEXT_PUBLIC_API_BASE_URL;
