import React, { useEffect, useState } from "react";

import { TDeal } from "../types/ticket";
import dealsData from "./../../../../app/auth/mock/deals.json";

const DealSelector: React.FC = () => {
  const [deals, setDeals] = useState<TDeal[]>([]);
  const [dealId, setDealId] = useState<string>("");

  useEffect(() => {
    setDeals(dealsData.deals);
  }, []);

  return (
    <select
      className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
      onChange={(e) => setDealId(e.target.value)}
      value={dealId}
    >
      <option value="">Select Deal</option>
      {deals.map((deal) => (
        <option key={deal.id} value={deal.id}>
          {deal.name}
        </option>
      ))}
    </select>
  );
};

export default DealSelector;
