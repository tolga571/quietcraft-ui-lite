import { CheckCircle2, X } from 'lucide-react';

interface ToastBannerProps {
  title: string;
  detail?: string;
  onDismiss: () => void;
}

export function ToastBanner({ title, detail, onDismiss }: ToastBannerProps) {
  return (
    <div
      className="flex items-start gap-3 rounded-[12px] border p-3"
      style={{
        backgroundColor: 'var(--qc-surface)',
        borderColor: 'var(--qc-border-strong)',
      }}
      role="status"
    >
      <CheckCircle2
        size={16}
        strokeWidth={1.5}
        className="mt-0.5 shrink-0"
        style={{ color: 'var(--qc-positive)' }}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium" style={{ color: 'var(--qc-text)' }}>
          {title}
        </p>
        {detail ? (
          <p className="mt-0.5 text-[12px]" style={{ color: 'var(--qc-text-secondary)' }}>
            {detail}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="rounded-[6px] p-1"
        style={{ color: 'var(--qc-text-muted)' }}
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
}
