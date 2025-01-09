"use client";

import React, { useState } from "react";

import DealSelector from "./components/dealsSelector";
import { ITicket, ITicketFormProps, TDepartment } from "./types/ticket";

const TicketForm: React.FC<ITicketFormProps> = ({
  onSubmit,
  departments,
  deals,
}) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [theme, setThemeOfTicket] = useState<string>("");
  const [department, setDepartment] = useState<TDepartment>("Support");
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
    <form
      className="mx-auto max-w-lg rounded-lg bg-white p-6 text-black shadow-md"
      onSubmit={handleSubmit}
    >
      <div className="mb-4 flex">
        <input
          className="mr-2 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
          placeholder="Name Surname"
          required
          type="text"
        />

        <input
          className="w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
          onChange={(e) =>
            setEmail(e.target.value === "email@gmail.com" ? "" : e.target.value)
          }
          placeholder="Email"
          type="email"
          value={email === "email@gmail.com" ? "" : email}
        />
      </div>

      <div className="mb-4 flex">
        <select
          className="mr-2 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
          onChange={(e) => setDepartment(e.target.value as TDepartment)}
          required
          value={department}
        >
          {departments.map((dept: any) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <DealSelector />
      </div>

      <input
        className="mb-4 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
        onChange={(e) => setThemeOfTicket(e.target.value)}
        placeholder="Theme of Ticket"
        required
        type="text"
        value={theme}
      />

      <textarea
        className="mb-4 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        required
        value={description}
      />

      <div className="mb-4 flex items-center">
        <input className="mb-2 block w-2/3" id="fileInput" type="file" />
        <button
          className="ml-2 w-1/3 rounded bg-blue-500 py-2 text-white hover:bg-blue-600  "
          type="button"
        >
          Добавить файл
        </button>
      </div>

      <button
        className="w-full rounded bg-green-500 py-2 text-white hover:bg-green-600"
        type="submit"
      >
        Создать Тикет
      </button>
    </form>
  );
};

export default TicketForm;
