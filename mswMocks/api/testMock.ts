import { http, HttpResponse } from "msw";

import { testRoutes } from "~/lib/api/test";

import { userMock, usersMock } from "./users.mock";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

console.log(baseURL);

const testMockCollection = [
  // /api/v1/users
  http.get(baseURL + testRoutes.users, () =>
    HttpResponse.json(usersMock, {
      headers: {
        "Access-Control-Allow-Origin": "*", // Allow all origins
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }),
  ),

  // /api/v1/user
  http.get(baseURL + testRoutes.user, () => HttpResponse.json(userMock)),
];

export default testMockCollection;
