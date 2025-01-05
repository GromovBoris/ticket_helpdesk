"use client";

import { Ticket } from "~/lib/types/ticket_system/ticket";
import TicketForm from "../../../auth/_components/ticket-system/ticketForm";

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
