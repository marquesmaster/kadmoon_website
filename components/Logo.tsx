/** Kadmoon lockup: the "K" monogram and the wordmark. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="3.5 2 42 44" className="h-7 w-7" aria-hidden>
        <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill="#E11D48" />
        <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill="#FF5C7A" />
        <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="#FFFFFF" />
      </svg>
      <span className="text-[22px] font-normal uppercase leading-none tracking-[0.14em] text-white">
        Kadmoon
      </span>
    </span>
  );
}
