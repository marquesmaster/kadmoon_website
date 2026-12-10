import { useId, type SVGProps } from 'react';

/**
 * Kadmoon logo mark: a geometric "K" monogram in the same family as the Key4T
 * brand. A solid violet vertical stem, a lighter violet gradient upper arm, and
 * a deep violet lower leg. On dark headers the three violets are lifted so the
 * mark reads on the deep-violet ground.
 */
export function LogoMark({
  onDark = false,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { onDark?: boolean }) {
  const id = useId();
  const grad = `km-k-${id}`;

  return (
    <svg viewBox="3.5 2 42 44" className={className} aria-hidden {...props}>
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="17" y1="6" x2="38" y2="27">
          <stop offset="0" stopColor={onDark ? '#C4B5FD' : '#A78BFA'} />
          <stop offset="1" stopColor={onDark ? '#8B5CF6' : '#7C3AED'} />
        </linearGradient>
      </defs>
      <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill={onDark ? '#6D28D9' : '#4C1D95'} />
      <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill={`url(#${grad})`} />
      <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill={onDark ? '#8B5CF6' : '#6D28D9'} />
    </svg>
  );
}
