"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
};

const inputStyle =
  "h-11 w-full rounded-[8px] border border-border-default bg-white px-3 text-[13px] text-text outline-none placeholder:text-text-muted focus:border-main focus:ring-2 focus:ring-main/15";

export default function TextField({
  id,
  label,
  type = "text",
  className = inputStyle,
  ...inputProps
}: TextFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPasswordField = type === "password";

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[12px] font-medium text-text">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={
            isPasswordField ? (isPasswordVisible ? "text" : "password") : type
          }
          className={`${className}${isPasswordField ? " pr-10" : ""}`}
          {...inputProps}
        />
        {isPasswordField && (
          <button
            type="button"
            aria-label={isPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={isPasswordVisible}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-text-muted transition-colors hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-main"
          >
            {isPasswordVisible ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
