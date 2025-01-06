import { http, HttpResponse } from "msw";

import { testRoutes } from "~/lib/api/test";
import { API_BASE_URL } from "~/lib/constants/common";

import { userMock, usersMock } from "./users.mock";

const testMockCollection = [
  // /api/v1/users
  http.get(API_BASE_URL + testRoutes.users, () => HttpResponse.json(usersMock)),

  // /api/v1/user
  http.get(API_BASE_URL + testRoutes.user, () => HttpResponse.json(userMock)),
];

export default testMockCollection;
