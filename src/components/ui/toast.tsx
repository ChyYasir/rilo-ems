"use client";

import { useEffect, useState } from 'react';
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
  onClose?: () => void;
}

export function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, 300); // Match the transition duration
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "px-6 py-3 rounded-lg shadow-lg text-white z-50",
        "transform transition-all duration-300 ease-in-out",
        {
          'bg-green-600': type === 'success',
          'bg-red-600': type === 'error',
          'bg-blue-600': type === 'info',
          'translate-y-0 opacity-100': !isLeaving,
          'translate-y-2 opacity-0': isLeaving,
        }
      )}
    >
      {message}
    </div>
  );
}
