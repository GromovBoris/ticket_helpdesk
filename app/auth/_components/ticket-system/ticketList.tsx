import React from "react";

import {
  Ticket,
  TicketListProps,
} from "../../../../lib/types/ticket_system/ticket";

const TicketList: React.FC<TicketListProps> = ({ tickets }) => (
  <ul>
    {tickets.map((ticket, index) => (
      <li key={index}>
        <h3>{ticket.ticket_id}</h3>
        <p>{ticket.description}</p>
      </li>
    ))}
  </ul>
);

export default TicketList;
