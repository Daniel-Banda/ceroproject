interface CeroMarkProps {
  className?: string;
  strokeWidth?: number;
}

export default function CeroMark({
  className = "w-10 h-10",
  strokeWidth = 7,
}: CeroMarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CERO Project Isotipo"
    >
      {/* Aro del cero */}
      <circle
        cx="50"
        cy="50"
        r="34"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      {/* Diagonal que tacha el cero */}
      <line
        x1="22"
        y1="78"
        x2="78"
        y2="22"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}