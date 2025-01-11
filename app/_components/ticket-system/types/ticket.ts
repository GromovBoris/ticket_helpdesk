import { ReactNode } from "react";

export interface ITicket {
  attachments: {
    file_id: number;
    file_name: string;
    file_size: number;
    file_type: string;
  }[];
  comments: {
    comment_id: number;
    text: string;
    timestamp: string;
    user_id: number;
  }[];
  created_at: string;
  deal_id: number;
  dep: string;
  description: string;
  history: {
    change_timestamp: string;
    field_changed: string;
    new_value: string;
    old_value: string;
  }[];
  priority: "Low" | "Medium" | "High";
  related_deal_id: number | null;
  responses: {
    moderator_id: number;
    response_id: number;
    text: string;
    timestamp: string;
  }[];
  status: "Open" | "Progress" | "Resolved" | "Closed";
  ticket_id: number;
  updated_at: string;
  user_id: number;
}

export interface ITicketFormProps {
  deals: { id: number; name: string }[];
  deps: { id: number; name: string }[];
  onSubmit: (ticket: ITicket) => void;
}

export interface ITicketListProps {
  tickets: ITicket[];
}

export interface IInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export interface ISelectorProps<T> {
  options: T[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  optionLabel: (option: T) => string;
  optionValue: (option: T) => number;
}

export type TData = {
  id: number;
  name: string;
};

export interface IBlockProps {
  children: ReactNode;
}
