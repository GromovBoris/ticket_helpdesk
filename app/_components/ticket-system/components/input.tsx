import React from "react";

import { IInputProps } from "../types/ticket";

const Input: React.FC<IInputProps> = ({
  type,
  placeholder,
  value,
  onChange,
  required,
}) => (
  <input
    className="m-3 mb-4 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
    onChange={onChange}
    placeholder={placeholder}
    required={required}
    type={type}
    value={value}
  />
);

export default Input;
