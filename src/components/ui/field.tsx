import { type ReactNode, useId } from "react";
import { cn } from "@/lib/cn";

interface FieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: (id: string) => ReactNode;
}

export function Field({ label, htmlFor, error, hint, optional, children }: FieldProps) {
  const generatedId = useId();
  const id = htmlFor ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(opcional)</span>}
      </label>
      {children(id)}
      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : hint ? (
        <p className={cn("text-sm text-muted")}>{hint}</p>
      ) : null}
    </div>
  );
}
