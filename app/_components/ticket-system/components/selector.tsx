import React from "react";

import { ISelectorProps } from "../types/ticket";

const Selector = <T,>({
  options,
  value,
  onChange,
  placeholder,
  optionLabel,
  optionValue,
}: ISelectorProps<T>) => {
  return (
    <select
      className="mb-4 m-3 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
      onChange={(e) => onChange(e.target.value)}
      value={value}
      required
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={optionValue(option)} value={optionValue(option)}>
          {optionLabel(option)}
        </option>
      ))}
    </select>
  );
};

export default Selector;
