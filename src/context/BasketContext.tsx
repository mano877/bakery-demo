import { createContext, useContext, useEffect, useMemo, useReducer, useState, type Dispatch, type ReactNode } from 'react';
import { basketReducer, detail, parseBasket, type BasketAction, type DetailedLine } from './basket';

const KEY = 'emberloaf-basket';

interface BasketValue {
  lines: DetailedLine[];
  count: number;
  total: number;
  dispatch: Dispatch<BasketAction>;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const BasketContext = createContext<BasketValue | null>(null);

function load() {
  try {
    return parseBasket(localStorage.getItem(KEY));
  } catch {
    return []; // storage can be blocked
  }
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const [raw, dispatch] = useReducer(basketReducer, undefined, load);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {
      /* the basket still works for this visit */
    }
  }, [raw]);

  const value = useMemo(() => {
    const lines = detail(raw);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.total, 0),
      dispatch,
      isOpen,
      setOpen,
    };
  }, [raw, isOpen]);

  return <BasketContext value={value}>{children}</BasketContext>;
}

export function useBasket() {
  const value = useContext(BasketContext);
  if (!value) throw new Error('useBasket must be used inside BasketProvider');
  return value;
}
