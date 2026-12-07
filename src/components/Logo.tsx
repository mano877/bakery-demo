import { Link } from 'react-router-dom';
import { site } from '../config/site';

/** An oven mouth with an ember inside it, beside the wordmark. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} aria-label={`${site.fullName} home`} className="group flex items-center gap-2.5">
      <svg viewBox="0 0 34 34" className="h-9 w-9 shrink-0" aria-hidden>
        <path d="M1 33V17a16 16 0 0 1 32 0v16z" fill="currentColor" />
        <path
          d="M17 10c4.300 5 6.500 8.200 6.500 11.800a6.500 6.500 0 0 1-13 0c0-3.600 2.200-6.800 6.500-11.800z"
          className="origin-[50%_75%] fill-caramel transition-transform duration-500 ease-rise group-hover:scale-y-115"
        />
      </svg>
      <span className="font-display text-[1.4rem] leading-none min-[360px]:text-[1.65rem] tracking-tight">{site.name}</span>
    </Link>
  );
}
