"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ForwardedRef, forwardRef } from "react";

interface BaseInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export type AcademyInputProps = BaseInputProps & InputHTMLAttributes<HTMLInputElement>;

export const AcademyInput = forwardRef(function AcademyInput(
  { label, error, helperText, className = "", id, ...props }: AcademyInputProps,
  ref: ForwardedRef<HTMLInputElement>
) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex flex-col w-full gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          className={`w-full rounded-[var(--radius-md)] border bg-white/[0.02] dark:bg-black/[0.12] px-4 py-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] transition-[border-color,box-shadow] focus-ring-premium ${
            error
              ? "border-[var(--academy-crimson)] shadow-[0_0_8px_rgba(165,28,48,0.18)]"
              : "border-[var(--card-border)] hover:border-white/15 dark:hover:border-white/10"
          }`}
          {...props}
        />
      </div>

      {error ? (
        <p className="font-mono text-[0.62rem] font-semibold tracking-wide text-[var(--academy-crimson)] uppercase">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[0.68rem] text-[var(--foreground-muted)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export type AcademyTextareaProps = BaseInputProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export const AcademyTextarea = forwardRef(function AcademyTextarea(
  { label, error, helperText, className = "", id, rows = 4, ...props }: AcademyTextareaProps,
  ref: ForwardedRef<HTMLTextAreaElement>
) {
  const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex flex-col w-full gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={`w-full resize-y rounded-[var(--radius-md)] border bg-white/[0.02] dark:bg-black/[0.12] px-4 py-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] transition-[border-color,box-shadow] focus-ring-premium ${
            error
              ? "border-[var(--academy-crimson)] shadow-[0_0_8px_rgba(165,28,48,0.18)]"
              : "border-[var(--card-border)] hover:border-white/15 dark:hover:border-white/10"
          }`}
          {...props}
        />
      </div>

      {error ? (
        <p className="font-mono text-[0.62rem] font-semibold tracking-wide text-[var(--academy-crimson)] uppercase">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[0.68rem] text-[var(--foreground-muted)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export interface AcademySelectOption {
  value: string;
  label: string;
}

export interface AcademySelectProps extends BaseInputProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  options: readonly AcademySelectOption[] | AcademySelectOption[];
}

export const AcademySelect = forwardRef(function AcademySelect(
  { label, options, error, helperText, className = "", id, ...props }: AcademySelectProps,
  ref: ForwardedRef<HTMLSelectElement>
) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex flex-col w-full gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--foreground-muted)]"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={`w-full rounded-[var(--radius-md)] border bg-white/[0.02] dark:bg-black/[0.12] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-[border-color,box-shadow] focus-ring-premium cursor-pointer ${
            error
              ? "border-[var(--academy-crimson)] shadow-[0_0_8px_rgba(165,28,48,0.18)]"
              : "border-[var(--card-border)] hover:border-white/15 dark:hover:border-white/10"
          }`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[var(--background)] text-[var(--foreground)]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <p className="font-mono text-[0.62rem] font-semibold tracking-wide text-[var(--academy-crimson)] uppercase">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[0.68rem] text-[var(--foreground-muted)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
