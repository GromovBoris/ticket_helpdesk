"use client";

import React, { useState } from "react";

import {
  Department,
  Ticket,
  TicketFormProps,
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
    // <form onSubmit={handleSubmit}>
    //   <input
    //     onChange={(e) => setName(e.target.value || "Name Surname")}
    //     placeholder="Name"
    //     required
    //     type="text"
    //     value={name === "Name Surname" ? "" : name}
    //   />

    //   <input
    //     onChange={(e) => setEmail(e.target.value || "email@gmail.com")}
    //     placeholder="Email"
    //     required
    //     type="email"
    //     value={email === "email@gmail.com" ? "" : email}
    //   />

    //   <input
    //     onChange={(e) => setThemeOfTicket(e.target.value)}
    //     placeholder="Theme of Ticket"
    //     required
    //     type="text"
    //     value={theme}
    //   />

    //   <select
    //     onChange={(e) => setDepartment(e.target.value as Department)}
    //     required
    //     value={department}
    //   >
    //     {departments.map((dept) => (
    //       <option key={dept} value={dept}>
    //         {dept}
    //       </option>
    //     ))}
    //   </select>

    //   <select onChange={(e) => setDealId(e.target.value)} value={dealId}>
    //     <option value="">Select Deal </option>
    //     {deals.map((deal) => (
    //       <option key={deal.id} value={deal.id}>
    //         {deal.name}
    //       </option>
    //     ))}
    //   </select>

    //   <textarea
    //     onChange={(e) => setDescription(e.target.value)}
    //     placeholder="Description"
    //     required
    //     value={description}
    //   />

    //   <div>
    //     <input id="fileInput" type="file" />
    //     <button onClick={() => {}} type="button">
    //       Добавить файл
    //     </button>
    //   </div>

    //   <button type="submit">Create Ticket</button>
    // </form>

    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Создать Тикет</h2>

      <input
        type="text"
        placeholder="Name"
        value={name === "Name Surname" ? "" : name}
        onChange={(e) =>
          setName(e.target.value === "Name Surname" ? "" : e.target.value)
        }
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      />

      <input
        type="email"
        placeholder="Email"
        value={email === "email@gmail.com" ? "" : email}
        onChange={(e) =>
          setEmail(e.target.value === "email@gmail.com" ? "" : e.target.value)
        }
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      />

      <input
        type="text"
        placeholder="Theme of Ticket"
        value={theme}
        onChange={(e) => setThemeOfTicket(e.target.value)}
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value as Department)}
        required
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        value={dealId}
        onChange={(e) => setDealId(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      >
        <option value="">Select Deal</option>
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
        className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
      />

      <div className="mb-4">
        <input type="file" id="fileInput" className="block w-full mb-2" />
        <button
          type="button"
          className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Добавить файл
        </button>
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Создать Тикет
      </button>
    </form>
  );
};

export default TicketForm;
