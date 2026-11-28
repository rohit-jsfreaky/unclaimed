/** The Unclaimed mark: an open circle (an open issue) with a hand-raised plus. */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#111827" />
      <circle cx="11" cy="12.5" r="5.5" fill="none" stroke="#67e8f9" strokeWidth="1.8" />
      <circle cx="11" cy="12.5" r="1.6" fill="#67e8f9" />
      <path d="M18 4.5v4M16 6.5h4" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
