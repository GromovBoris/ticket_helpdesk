export interface Ticket {
  attachments: {
    file_id: string;
    file_name: string;
    file_size: number;
    file_type: string;
  }[];
  comments: {
    comment_id: string;
    text: string;
    timestamp: string;
    user_id: string;
  }[];
  created_at: string;
  deal_id: string;
  department: "Deals" | "KYC" | "Payment" | "Support" | "General";
  description: string;
  history: {
    change_timestamp: string;
    field_changed: string;
    new_value: string;
    old_value: string;
  }[];
  priority: "Low" | "Medium" | "High";
  related_deal_id: string | null;
  responses: {
    moderator_id: string;
    response_id: string;
    text: string;
    timestamp: string;
  }[];

  status: "Open" | "Progress" | "Resolved" | "Closed";

  ticket_id: string;

  updated_at: string;

  user_id: string;
}

export interface TicketFormProps {
  deals: { id: string; name: string }[];
  departments: string[];
  onSubmit: (ticket: Ticket) => void;
}

export type Department = "Deals" | "KYC" | "Payment" | "Support" | "General";

export interface TicketListProps {
  tickets: Ticket[];
}
