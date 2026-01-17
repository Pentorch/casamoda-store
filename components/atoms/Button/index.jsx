import React from "react";

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-2 rounded-lg font-medium transition-all duration-300 active:scale-95 cursor-pointer";

  const variants = {
    primary:
      "bg-[#29A867] text-white hover:bg-[#239057] shadow-lg shadow-[#29A867]/20",
    secondary:
      "bg-[#FF7158] text-white hover:bg-[#e6654f] shadow-lg shadow-[#FF7158]/20",
    outline:
      "border-2 border-[#29A867] text-[#29A867] hover:bg-[#29A867] hover:text-white",
    ghost: "text-gray-600 hover:text-[#29A867] hover:bg-gray-50",
    link: "text-[#29A867] hover:underline p-0 underline-offset-4",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}>
      {children}
    </button>
  );
};

export default Button;
