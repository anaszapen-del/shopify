'use client';

import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
}

export default function Toast({ message, visible, onDismiss }: ToastProps) {
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    if (visible) {
      setRendering(true);
      const timer = setTimeout(() => {
        onDismiss();
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setRendering(false), 300);
      return () => clearTimeout(timer);
    }
  }, [visible, onDismiss]);

  if (!rendering) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[1000] flex items-center gap-3 bg-[var(--color-ink)] text-white px-5 py-3 rounded-xl shadow-2xl ${
        visible ? 'toast-enter' : 'opacity-0'
      }`}
    >
      <svg
        className="w-5 h-5 text-[var(--color-mint)] shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 13l4 4L19 7"
        />
      </svg>
      <span className="text-sm font-sans">{message}</span>
      <button
        onClick={onDismiss}
        className="ml-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        aria-label="Dismiss notification"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}
