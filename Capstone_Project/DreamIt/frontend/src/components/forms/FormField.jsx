import React, { useId } from 'react';

const inputBase =
  'w-full rounded-[6px] border border-[#E2E8F0] bg-white px-3 py-2 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 disabled:bg-[#F1F5F9] disabled:text-[#64748B] disabled:cursor-not-allowed';

export function InputField({
  label,
  id: customId,
  error,
  hint,
  required,
  className = '',
  inputClassName = '',
  type = 'text',
  ...props
}) {
  const autoId = useId();
  const id = customId || autoId;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-[13px] font-medium text-[#0F172A]">
          {label}
          {required && <span className="ml-0.5 text-[#DC2626]" aria-hidden="true">*</span>}
        </label>
      )}
      {hint && (
        <p id={hintId} className="text-[12px] text-[#64748B]">
          {hint}
        </p>
      )}
      <input
        id={id}
        type={type}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`${inputBase} ${error ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15' : ''} ${inputClassName}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="text-[12px] text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  label,
  id: customId,
  error,
  hint,
  required,
  options = [],
  placeholder,
  className = '',
  children,
  ...props
}) {
  const autoId = useId();
  const id = customId || autoId;
  const errorId = `${id}-error`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-[13px] font-medium text-[#0F172A]">
          {label}
          {required && <span className="ml-0.5 text-[#DC2626]" aria-hidden="true">*</span>}
        </label>
      )}
      {hint && <p className="text-[12px] text-[#64748B]">{hint}</p>}
      <select
        id={id}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${inputBase} ${error ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15' : ''}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) =>
          typeof opt === 'string' || typeof opt === 'number' ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          )
        )}
        {children}
      </select>
      {error && (
        <p id={errorId} role="alert" className="text-[12px] text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextAreaField({
  label,
  id: customId,
  error,
  hint,
  required,
  rows = 3,
  className = '',
  ...props
}) {
  const autoId = useId();
  const id = customId || autoId;
  const errorId = `${id}-error`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-[13px] font-medium text-[#0F172A]">
          {label}
          {required && <span className="ml-0.5 text-[#DC2626]" aria-hidden="true">*</span>}
        </label>
      )}
      {hint && <p className="text-[12px] text-[#64748B]">{hint}</p>}
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${inputBase} resize-y ${error ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/15' : ''}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="text-[12px] text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Search...', className = '', ariaLabel = 'Search' }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-9 w-full rounded-[6px] border border-[#E2E8F0] bg-white pl-9 pr-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
      />
    </div>
  );
}
