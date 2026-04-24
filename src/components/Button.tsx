import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent" | "white" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = ({ variant = "primary", size = "md", children, className, ...props }: ButtonProps) => {
  return (
    <button 
      className={cn(
        "btn",
        `btn-${variant}`,
        `btn-${size}`,
        className
      )} 
      {...props}
    >
      {children}
    </button>
  );
};
