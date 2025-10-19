export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25 10C25 10 15 10 15 20V40C15 50 25 50 25 50"
        stroke="url(#gradient1)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M30 15C30 15 35 15 35 20V35C35 40 30 40 30 40"
        stroke="url(#gradient2)"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="20" cy="25" r="3" fill="#22C55E" />
      <circle cx="20" cy="35" r="3" fill="#3B82F6" />
      <text
        x="45"
        y="38"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="28"
        fontWeight="600"
        fill="currentColor"
      >
        folocom
      </text>
      <text
        x="45"
        y="50"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="8"
        fill="currentColor"
        opacity="0.7"
      >
        Driven by Quality, Powered by trust
      </text>
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
      </defs>
    </svg>
  );
}