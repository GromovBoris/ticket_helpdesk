import React, { ReactNode } from "react";
import { IBlockProps } from "../types/ticket";

const Block: React.FC<IBlockProps> = ({ children }) => {
  return <div className="mb-4 flex">{children}</div>;
};

export default Block;
