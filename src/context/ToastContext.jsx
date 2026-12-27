import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const ToastContext = createContext(null);

function ToastItem({ toast, onRemove }) {
  // Each toast removes itself after 3 seconds. The cleanup cancels the timer.
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onRemove(toast.id);
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [toast.id, onRemove]);

  return <div className="rounded-lg bg-[#222836] px-4 py-2.5 text-white shadow-lg">{toast.message}</div>;
}

export function Toaster({ toasts, onRemove }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextToastIdRef = useRef(1);

  const show = useCallback((message) => {
    const id = nextToastIdRef.current;
    nextToastIdRef.current += 1;
    setToasts((prev) => [...prev, { id, message }]);
  }, []);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext value={value}>
      {children}
      <Toaster toasts={toasts} onRemove={remove} />
    </ToastContext>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === null) {
    throw new Error("useToast must be used inside <ToastProvider>");
  }
  return context;
}
