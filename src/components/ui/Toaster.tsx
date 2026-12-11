import { useEffect } from 'react'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useLeadStore } from '../../store'
import type { AppToast, ToastType } from '../../types'
import { cn } from '../../utils'

const toastStyles: Record<ToastType, string> = {
  success: 'border-emerald-200 bg-emerald-50/95 text-emerald-800',
  error: 'border-rose-200 bg-rose-50/95 text-rose-800',
  info: 'border-indigo-200 bg-indigo-50/95 text-indigo-800',
}

function ToastIcon({ type }: { type: ToastType }) {
  if (type === 'success') {
    return <CheckCircle2 size={20} />
  }

  if (type === 'error') {
    return <XCircle size={20} />
  }

  return <Info size={20} />
}

export function Toaster() {
  const removeToast = useLeadStore((state) => state.removeToast)
  const toasts = useLeadStore((state) => state.toasts)

  return (
    <div
      aria-live="polite"
      className="fixed left-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:left-6 sm:top-6"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={removeToast} />
      ))}
    </div>
  )
}

type ToastItemProps = {
  toast: AppToast
  onClose: (toastId: number) => void
}

function ToastItem({ toast, onClose }: ToastItemProps) {
  useEffect(() => {
    const timerId = window.setTimeout(() => onClose(toast.id), 3500)

    return () => window.clearTimeout(timerId)
  }, [onClose, toast.id])

  return (
    <article
      className={cn(
        'soft-pop rounded-2xl border p-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl',
        toastStyles[toast.type],
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">
          <ToastIcon type={toast.type} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold">{toast.title}</h3>
          <p className="mt-1 text-sm leading-6">{toast.message}</p>
        </div>
        <button
          aria-label="بستن اعلان"
          className="rounded-lg p-1 transition hover:bg-black/5"
          type="button"
          onClick={() => onClose(toast.id)}
        >
          <X size={16} />
        </button>
      </div>
    </article>
  )
}
