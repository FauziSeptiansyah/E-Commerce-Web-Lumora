import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

const OutlineHoverButton = ({ children, onClick, className = "" }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`bg-black text-white border border-black px-4 py-2 transition duration-300 
      hover:bg-transparent hover:text-black ${className}`}
    >
      {children}
    </button>
  );
};

export default OutlineHoverButton;
