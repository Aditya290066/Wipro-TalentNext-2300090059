import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

const SIZE_MAP = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

/**
 * Accessible modal using the native <dialog> element opened with showModal().
 * Supports Esc dismissal, focus return, and click-outside light dismiss.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (event) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handlePointerDown = (event) => {
    pressedOutsideRef.current = isOutside(event);
  };

  const handlePointerUp = (event) => {
    if (pressedOutsideRef.current && isOutside(event)) {
      onClose?.();
    }
    pressedOutsideRef.current = false;
  };

  const handleCancel = (event) => {
    event.preventDefault();
    onClose?.();
  };

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    if (open) onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={handleCancel}
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className={`m-auto w-[calc(100%-2rem)] ${SIZE_MAP[size] || SIZE_MAP.md} max-h-[90vh] rounded-[8px] border border-[#E2E8F0] bg-white p-0 text-[#0F172A] shadow-sm`}
    >
      {open && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 shrink-0">
            <div>
              <h1 id={titleId} className="text-[18px] font-semibold text-[#0F172A] leading-snug">
                {title}
              </h1>
              {description && (
                <p id={descId} className="mt-0.5 text-[13px] text-[#64748B]">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto px-5 py-4 flex-1">{children}</div>
          {footer && (
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 shrink-0 rounded-b-[8px]">
              {footer}
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
