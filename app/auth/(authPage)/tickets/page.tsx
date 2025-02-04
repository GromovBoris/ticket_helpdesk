"use client";

import TicketForm from "../../../_components/ticket-system/ticketForm";

export default function Page() {
  return (
    <TicketForm
      deals={[]}
      deps={[]}
      onSubmit={function (): void {
        throw new Error("Function not implemented.");
      }}
    />
  );
}
