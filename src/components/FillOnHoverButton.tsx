import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

const FillOnHoverButton = ({ children, onClick, className = "" }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`bg-transparent text-black border border-black px-4 py-2 transition duration-300 
      hover:bg-black hover:text-white ${className}`}
    >
      {children}
    </button>
  );
};

export default FillOnHoverButton;
