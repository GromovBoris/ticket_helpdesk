import React, { useState } from "react";
import {
  Ticket,
  TicketFormProps,
  Department,
} from "../../../../lib/types/ticket_system/ticket";

const TicketForm: React.FC<TicketFormProps> = ({
  onSubmit,
  departments,
  deals,
}) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [theme, setThemeOfTicket] = useState<string>("");
  const [department, setDepartment] = useState<Department>("Support");
  const [dealId, setDealId] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      ticket_id: "",
      priority: "Medium",
      status: "Open",
      user_id: "",
      deal_id: dealId,
      department,
      related_deal_id: null,
      description,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      comments: [],
      attachments: [],
      history: [],
      responses: [],
    });

    setName("");
    setEmail("");
    setThemeOfTicket("");
    setDepartment("Support");
    setDealId("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name === "Name Surname" ? "" : name}
        onChange={(e) => setName(e.target.value || "Name Surname")}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email === "email@gmail.com" ? "" : email}
        onChange={(e) => setEmail(e.target.value || "email@gmail.com")}
        required
      />

      <input
        type="text"
        placeholder="Theme of Ticket"
        value={theme}
        onChange={(e) => setThemeOfTicket(e.target.value)}
        required
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value as Department)}
        required
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select value={dealId} onChange={(e) => setDealId(e.target.value)}>
        <option value="">Select Deal </option>
        {deals.map((deal) => (
          <option key={deal.id} value={deal.id}>
            {deal.name}
          </option>
        ))}
      </select>

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <div>
        <input type="file" id="fileInput" />
        <button type="button" onClick={() => {}}>
          Добавить файл
        </button>
      </div>

      <button type="submit">Create Ticket</button>
    </form>
  );
};

export default TicketForm;
