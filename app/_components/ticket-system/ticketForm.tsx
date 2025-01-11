"use client";

import React, { useState, useEffect } from "react";

import Selector from "./components/selector";
import Block from "./components/block";
import { ITicketFormProps, TData } from "./types/ticket";
import Input from "./components/input";
import dealsDataJson from "../../auth/mock/deals.json";
import depsDataJson from "../../auth/mock/deps.json";

const TicketForm: React.FC<ITicketFormProps> = ({ onSubmit, deps, deals }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [theme, setTheme] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [dealId, setDeal] = useState<number>(0);
  const [description, setDescription] = useState<string>("");

  const [dealsData, setDealsData] = useState<TData[]>([]);
  const [depsData, setDepsData] = useState<TData[]>([]);
  const [selectedDeal, setSelectedDeal] = useState<string>("");
  const [selectedDept, setSelectedDept] = useState<string>("");

  useEffect(() => {
    setDealsData(dealsDataJson.deals);
    setDepsData(depsDataJson.deps);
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
          type="name"
          placeholder="Name Surname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </Block>

      <Block>
        <Selector
          options={depsData}
          value={selectedDept}
          onChange={(value) => setSelectedDept(value)}
          placeholder="Select Department"
          optionLabel={(dept) => dept.name}
          optionValue={(dept) => dept.id}
        />
        <Selector
          options={dealsData}
          value={selectedDeal}
          onChange={(value) => setSelectedDeal(value)}
          placeholder="Select Deal"
          optionLabel={(deal) => deal.name}
          optionValue={(deal) => deal.id}
        />
      </Block>

      <Block>
        <Input
          type="text"
          placeholder="Theme of Ticket"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          required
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
