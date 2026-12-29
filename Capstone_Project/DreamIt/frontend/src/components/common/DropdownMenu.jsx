import React, { useEffect, useRef, useState } from 'react';

export function DropdownMenu({ trigger, items, align = 'right', header }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)}>{trigger({ open })}</div>
      {open && (
        <div
          role="menu"
          className={`absolute z-40 mt-1.5 min-w-[200px] rounded-[8px] border border-[#E2E8F0] bg-white py-1 shadow-sm ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {header && (
            <div className="border-b border-[#E2E8F0] px-3 py-2">{header}</div>
          )}
          {items.map((item, idx) =>
            item.divider ? (
              <div key={`div-${idx}`} className="my-1 border-t border-[#E2E8F0]" />
            ) : (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] cursor-pointer transition-colors ${
                  item.danger
                    ? 'text-[#DC2626] hover:bg-[#FEF2F2]'
                    : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                {item.icon && <item.icon className="h-3.5 w-3.5 shrink-0 text-current opacity-75" aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
