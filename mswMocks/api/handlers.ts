/* eslint-disable */
import { HttpResponse, http } from "msw";

const depsResolver = () => {
  return HttpResponse.json([
    { id: 1, name: "Deals" },
    { id: 2, name: "KYC" },
    { id: 3, name: "Payments" },
    { id: 4, name: "Support" },
    { id: 5, name: "General" },
  ]);
};

const dealsResolver = () => {
  return HttpResponse.json([
    { id: 1, name: "Deal 1" },
    { id: 2, name: "Deal 2" },
    { id: 3, name: "Deal 3" },
    { id: 4, name: "Deal 4" },
    { id: 5, name: "Deal 5" },
    { id: 6, name: "Deal 6" },
  ]);
};

const depsHandler = http.get("/api/deps", depsResolver);
const dealsHandler = http.get("/api/deals", dealsResolver);

export const handlers = [depsHandler, dealsHandler];
