import React from 'react';
import { X } from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useExperience();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 right-4 z-[90] flex flex-col gap-2 max-w-xs"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0A0A0C] px-4 py-3 text-xs text-white shadow-2xl"
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#8E94A0] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
