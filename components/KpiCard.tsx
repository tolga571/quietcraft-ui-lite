interface KpiCardProps {
  label: string;
  figure: string;
  delta: string;
  positive?: boolean;
}

export function KpiCard({
  label,
  figure,
  delta,
  positive = true,
}: KpiCardProps) {
  return (
    <div
      className="rounded-[12px] border p-5"
      style={{
        backgroundColor: 'var(--qc-surface)',
        borderColor: 'var(--qc-border)',
      }}
    >
      <p className="text-[13px]" style={{ color: 'var(--qc-text-muted)' }}>
        {label}
      </p>
      <p
        className="mt-2 text-[28px] font-medium leading-none"
        style={{
          color: 'var(--qc-text)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {figure}
      </p>
      <p
        className="mt-2.5 text-[12px]"
        style={{
          color: positive ? 'var(--qc-positive)' : 'var(--qc-negative)',
        }}
      >
        {delta}
      </p>
    </div>
  );
}
