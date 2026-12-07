import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../context/basket';

interface Props {
  value: number;
  onChange: (qty: number) => void;
  /** Use 0 where reducing past one should remove the item. */
  min?: number;
  label: string;
}

export function QtyStepper({ value, onChange, min = 1, label }: Props) {
  const button = 'flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-dough disabled:opacity-30';
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full ring-[1.5px] ring-crust/25 ring-inset">
      <button type="button" className={button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={value === 1 && min === 0 ? `Remove ${label}` : 'One fewer'}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-7 text-center font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={button} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label="One more">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
