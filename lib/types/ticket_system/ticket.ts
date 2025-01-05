export interface Ticket {
  ticket_id: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "Progress" | "Resolved" | "Closed";
  user_id: string;
  deal_id: string;
  department: "Deals" | "KYC" | "Payment" | "Support" | "General";
  related_deal_id: string | null;
  description: string;
  created_at: string;
  updated_at: string;

  comments: {
    comment_id: string;
    user_id: string;
    text: string;
    timestamp: string;
  }[];

  attachments: {
    file_id: string;
    file_name: string;
    file_type: string;
    file_size: number;
  }[];

  history: {
    change_timestamp: string;
    field_changed: string;
    old_value: string;
    new_value: string;
  }[];

  responses: {
    response_id: string;
    moderator_id: string;
    text: string;
    timestamp: string;
  }[];
}

export interface TicketFormProps {
  onSubmit: (ticket: Ticket) => void;
  departments: string[];
  deals: { id: string; name: string }[];
}

export type Department = "Deals" | "KYC" | "Payment" | "Support" | "General";

export interface TicketListProps {
  tickets: Ticket[];
}
