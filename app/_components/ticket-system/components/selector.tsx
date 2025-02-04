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
      className="m-3 mb-4 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
      onChange={(e) => onChange(e.target.value)}
      required
      value={value}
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
