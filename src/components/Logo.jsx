export default function Logo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
      <ellipse cx="16" cy="16" rx="14" ry="5" stroke="rgba(255,255,255,0.35)" strokeWidth="0.75" transform="rotate(-30 16 16)" />
      <ellipse cx="16" cy="16" rx="14" ry="5" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" transform="rotate(30 16 16)" />
      <circle cx="22" cy="10" r="2.5" fill="white" />
      <circle cx="22" cy="10" r="4" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" fill="none" />
    </svg>
  );
}
