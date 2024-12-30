import { TUser } from "~/lib/api/test";

// TODO: add faker.js
export const userMock: TUser = {
  id: 1,
  name: "John",
  email: "john@yahoo.com",
};

export const user2Mock: TUser = {
  id: 2,
  name: "Sid",
  email: "sid1234@gmail.com",
};

export const usersMock: TUser[] = [userMock, user2Mock];
