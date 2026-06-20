import { useToast } from '../context/ToastContext';

const typeClass = {
  success: 'spx-toast-success',
  error: 'spx-toast-error',
  info: 'spx-toast-info',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-slide-in pointer-events-auto spx-toast flex items-center gap-4 px-5 py-3 text-zinc-300 ${typeClass[toast.type]}`}
        >
          <p className="flex-1">{toast.message}</p>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="shrink-0 text-zinc-600 hover:text-white transition-colors text-xs"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
