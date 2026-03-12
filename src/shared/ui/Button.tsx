import React from "react";
import cart from "@/shared/assets/cart.svg";

type ButtonProps = React.PropsWithChildren<
  React.ButtonHTMLAttributes<HTMLButtonElement>
>;

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`flex items-center gap-2 bg-button py-[16px] px-[24px] rounded-[15px] font-medium max-h-[50px] cursor-pointer hover:opacity-70 disabled:bg-[#d1d5dc] disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      <img src={cart} alt="Cart" loading="lazy" />
      {children}
    </button>
  );
};

export default Button;
