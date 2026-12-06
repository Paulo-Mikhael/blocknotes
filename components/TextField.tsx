"use client";

import { Eye, EyeOff } from "lucide-react";
import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type HTMLInputTypeAttribute,
  type ReactNode,
} from "react";

interface TextFieldContextValue {
  id: string;
  type: HTMLInputTypeAttribute;
  passwordVisible: boolean;
  setPasswordVisible: (visible: boolean) => void;
}

const TextFieldContext = createContext<TextFieldContextValue | null>(null);

function useTextFieldContext(componentName: string) {
  const context = useContext(TextFieldContext);

  if (!context) {
    throw new Error(`${componentName} must be used inside <TextField.Root>.`);
  }

  return context;
}

interface TextFieldRootProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  type?: HTMLInputTypeAttribute;
  children: ReactNode;
}

function TextFieldRoot({
  id,
  type = "text",
  children,
  className = "space-y-1.5",
  ...divProps
}: TextFieldRootProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <TextFieldContext.Provider
      value={{ id, type, passwordVisible, setPasswordVisible }}
    >
      <div {...divProps} className={className}>
        {children}
      </div>
    </TextFieldContext.Provider>
  );
}

interface TextFieldLabelProps extends HTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

function TextFieldLabel({
  children,
  className = "block text-[12px] font-medium text-text",
  ...labelProps
}: TextFieldLabelProps) {
  const { id } = useTextFieldContext("<TextField.Label>");

  return (
    <label {...labelProps} htmlFor={id} className={className}>
      {children}
    </label>
  );
}

interface TextFieldControlProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function TextFieldControl({
  children,
  className = "relative",
  ...divProps
}: TextFieldControlProps) {
  useTextFieldContext("<TextField.Control>");

  return (
    <div {...divProps} className={className}>
      {children}
    </div>
  );
}

type TextFieldInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "type"
>;

const inputStyle =
  "h-11 w-full rounded-[8px] border border-border-default bg-white px-3 text-[13px] text-text outline-none placeholder:text-text-muted focus:border-main focus:ring-2 focus:ring-main/15";

function TextFieldInput({
  className = inputStyle,
  ...inputProps
}: TextFieldInputProps) {
  const { id, type, passwordVisible } = useTextFieldContext("<TextField.Input>");
  const isPasswordField = type === "password";

  return (
    <input
      {...inputProps}
      id={id}
      type={isPasswordField && passwordVisible ? "text" : type}
      className={`${className}${isPasswordField ? " pr-10" : ""}`}
    />
  );
}

interface TextFieldPasswordToggleProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "type" | "aria-label" | "aria-pressed" | "onClick"
  > {}

function TextFieldPasswordToggle({
  className = "absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-text-muted transition-colors hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-main",
  ...buttonProps
}: TextFieldPasswordToggleProps) {
  const { id, type, passwordVisible, setPasswordVisible } =
    useTextFieldContext("<TextField.PasswordToggle>");

  if (type !== "password") {
    return null;
  }

  return (
    <button
      {...buttonProps}
      type="button"
      aria-label={passwordVisible ? "Ocultar senha" : "Mostrar senha"}
      aria-pressed={passwordVisible}
      aria-controls={id}
      onClick={() => setPasswordVisible(!passwordVisible)}
      className={className}
    >
      {passwordVisible ? (
        <EyeOff aria-hidden="true" className="size-4" />
      ) : (
        <Eye aria-hidden="true" className="size-4" />
      )}
    </button>
  );
}

const TextField = {
  Root: TextFieldRoot,
  Label: TextFieldLabel,
  Control: TextFieldControl,
  Input: TextFieldInput,
  PasswordToggle: TextFieldPasswordToggle,
};

export default TextField;
