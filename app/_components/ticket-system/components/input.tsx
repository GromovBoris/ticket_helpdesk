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
    className="mb-4 m-3 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring focus:ring-blue-500"
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    required={required}
  />
);

export default Input;
