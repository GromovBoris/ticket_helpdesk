import React from "react";

import { ITicket, ITicketListProps } from "./types/ticket";

const TicketList: React.FC<ITicketListProps> = ({ tickets }) => (
  <ul>
    {tickets.map((ticket: any, index: number) => (
      <li key={index}>
        <h3>{ticket.ticket_id}</h3>
        <p>{ticket.description}</p>
      </li>
    ))}
  </ul>
);

export default TicketList;
