"use client";

import React, { useEffect, useState } from "react";

import Block from "./components/block";
import Input from "./components/input";
import Selector from "./components/selector";
import { ITicketFormProps, TData } from "./types/ticket";

const TicketForm: React.FC<ITicketFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [theme, setTheme] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [dealId, setDeal] = useState<number>(0);
  const [description, setDescription] = useState<string>("");
  const [selectedDeal, setSelectedDeal] = useState<string>("");
  const [selectedDept, setSelectedDept] = useState<string>("");
  const [depsData, setDepsData] = useState<TData[]>([]);
  const [dealsData, setDealsData] = useState<TData[]>([]);

  useEffect(() => {
    fetch("/api/deps")
      .then((response) => response.json())
      .then((data) => setDepsData(data));

    fetch("/api/deals")
      .then((response) => response.json())
      .then((data) => setDealsData(data));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({
      ticket_id: 0,
      priority: "Medium",
      status: "Open",
      user_id: 0,
      deal_id: dealId,
      dep: department,
      related_deal_id: null,
      description: description,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      comments: [],
      attachments: [],
      history: [],
      responses: [],
    });

    setName("");
    setEmail("");
    setTheme("");
    setDepartment("");
    setDeal(0);
    setDescription("");
  };

  return (
    <form
      className="mx-auto max-w-lg rounded-lg bg-white p-6 text-black shadow-md"
      onSubmit={handleSubmit}
    >
      <Block>
        <Input
          onChange={(e) => setName(e.target.value)}
          placeholder="Name Surname"
          required
          type="name"
          value={name}
        />
        <Input
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-mail"
          required
          type="email"
          value={email}
        />
      </Block>

      <Block>
        <Selector
          onChange={(value) => setSelectedDept(value)}
          optionLabel={(dept) => dept.name}
          options={depsData}
          optionValue={(dept) => dept.id}
          placeholder="Select Department"
          value={selectedDept}
        />
        <Selector
          onChange={(value) => setSelectedDeal(value)}
          optionLabel={(deal) => deal.name}
          options={dealsData}
          optionValue={(deal) => deal.id}
          placeholder="Select Deal"
          value={selectedDeal}
        />
      </Block>

      <Block>
        <Input
          onChange={(e) => setTheme(e.target.value)}
          placeholder="Theme of Ticket"
          required
          type="text"
          value={theme}
        />
      </Block>

      <Block>
        <textarea
          className="m-3 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          required
          value={description}
        />{" "}
      </Block>

      <Block>
        <input className="m-3 block w-2/3" id="fileInput" type="file" />
        <button
          className="m-3 w-1/3 rounded bg-blue-500 py-2 text-white hover:bg-blue-600  "
          type="button"
        >
          Добавить файл
        </button>
      </Block>

      <Block>
        <button
          className="m-3 w-full rounded bg-green-500 py-2 text-white hover:bg-green-600"
          type="submit"
        >
          Создать Тикет
        </button>{" "}
      </Block>
    </form>
  );
};

export default TicketForm;
