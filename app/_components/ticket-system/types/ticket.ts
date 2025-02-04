import { ReactNode } from "react";

export interface IBlockProps {
  children: ReactNode;
}

export interface IInputProps {
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  value: string;
}

export interface ISelectorProps<T> {
  onChange: (value: string) => void;
  optionLabel: (option: T) => string;
  options: T[];
  optionValue: (option: T) => number;
  placeholder?: string;
  value: string;
}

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

export type TData = {
  id: number;
  name: string;
};
