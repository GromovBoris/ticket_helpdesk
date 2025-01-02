import axios from "axios";

import { API_BASE_URL } from "~/lib/constants/common";

export const testRoutes = {
  users: "/api/v1/users",
  user: "/api/v1/user",
  groups: "/api/v1/groups",
};

const testClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    // some headers
  },
});

export type TGetUsersResponse = TUser[];

export type TUser = {
  email: string;
  id: number;
  name: string;
};

export const getUsers = async (): Promise<TGetUsersResponse> => {
  return testClient
    .get<TGetUsersResponse>(testRoutes.users)
    .then((r) => r.data);
};

export type TGetUserParams = { id: number };

export const getUser = async (
  params: TGetUserParams,
): Promise<TGetUsersResponse> => {
  return testClient
    .get<TGetUsersResponse>(testRoutes.users, { params })
    .then((r) => r.data);
};

export const mockApi = {
  getUsers,
  getUser,
};
