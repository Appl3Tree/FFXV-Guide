import { Check } from 'lucide-react';

interface XvCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  sublabel?: string;
  compact?: boolean;
  id?: string;
}

export function XvCheckbox({
  checked,
  onChange,
  label,
  sublabel,
  compact = false,
  id,
}: XvCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`xv-touch-target inline-flex cursor-pointer select-none items-start gap-2.5 ${
        compact ? 'py-1' : 'py-1.5'
      }`}
    >
      <span className="relative mt-0.5 inline-flex shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 items-center justify-center rounded-[2px] border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-gold)] ${
            checked
              ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]'
              : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-transparent'
          }`}
        >
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block font-medium leading-snug ${
            compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
          } ${
            checked
              ? 'text-[var(--text-muted)] line-through decoration-[var(--accent-gold)]'
              : 'text-[var(--text-primary)]'
          }`}
        >
          {label}
        </span>
        {sublabel && (
          <span className="mt-0.5 block text-xs text-[var(--text-muted)]">{sublabel}</span>
        )}
      </span>
    </label>
  );
}
