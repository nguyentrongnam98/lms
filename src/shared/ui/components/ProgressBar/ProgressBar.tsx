import { cn } from '@/shared/lib/cn';

type ProgressBarProps = {
  value: number;
  max?: number;
  className?: string;
  ariaLabel?: string;
};

export function ProgressBar({ value, max = 100, className, ariaLabel }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={ariaLabel}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-muted', className)}
    >
      <div className="h-full bg-primary transition-all" style={{ width: `${percent}%` }} />
    </div>
  );
}
