"use client";

import { Ticket } from "~/app/_components/ticket-system/types/ticket_system/ticket";
import TicketForm from "../../../_components/ticket-system/ticketForm";

export default function Page() {
  return (
    <TicketForm
      deals={[]}
      departments={[]}
      onSubmit={function (ticket: Ticket): void {
        throw new Error("Function not implemented.");
      }}
    />
  );
}
