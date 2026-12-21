import { useEffect, useRef } from 'react';

// Simple accessible dialog. Closes on Escape or on clicking the dark backdrop,
// unless closeDisabled is true (used while a delete request is running).
export default function Modal({ open, title, onClose, closeDisabled = false, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    // Move keyboard focus into the dialog
    dialogRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !closeDisabled) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeDisabled, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4"
      onClick={() => {
        if (!closeDisabled) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        // Stop clicks inside the box from reaching the backdrop
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl outline-none"
      >
        <h2 id="modal-title" className="text-lg font-semibold text-gray-900">
          {title}
        </h2>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}