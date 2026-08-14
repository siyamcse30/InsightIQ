"use client";

import * as React from "react";
import { AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  helperText?: string;
  label?: string;
  onClear?: () => void;
  isClearable?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      leftIcon,
      rightIcon,
      error,
      helperText,
      label,
      onClear,
      isClearable = false,
      value,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-foreground tracking-tight"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 flex items-center pointer-events-none text-muted-foreground">
              {leftIcon}
            </div>
          )}

          <input
            id={inputId}
            type={type}
            value={value}
            disabled={disabled}
            className={cn(
              "flex h-9 w-full rounded-lg border bg-background/50 backdrop-blur-sm px-3 py-1 text-sm shadow-sm transition-all duration-150",
              "border-input placeholder:text-muted-foreground/60 text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary",
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/40",
              leftIcon && "pl-9",
              (rightIcon || isClearable || error) && "pr-9",
              error && "border-destructive focus-visible:ring-destructive focus-visible:border-destructive text-destructive",
              className
            )}
            ref={ref}
            {...props}
          />

          {isClearable && Boolean(value) && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          {error && !isClearable && (
            <div className="absolute right-3 flex items-center pointer-events-none text-destructive">
              <AlertCircle className="h-4 w-4" />
            </div>
          )}

          {!error && !isClearable && rightIcon && (
            <div className="absolute right-3 flex items-center pointer-events-none text-muted-foreground">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="text-[11px] text-destructive flex items-center gap-1 font-medium">
            {error}
          </p>
        )}

        {!error && helperText && (
          <p className="text-[11px] text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
