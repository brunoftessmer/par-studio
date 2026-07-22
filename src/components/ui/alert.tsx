import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type AlertVariant = "success" | "danger";

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant: AlertVariant;
}

const variantClasses: Record<AlertVariant, string> = {
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
};

export function Alert({ variant, className, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-md px-4 py-3 text-sm font-medium",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
