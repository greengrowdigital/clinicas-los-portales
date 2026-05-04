type LogoProps = {
  className?: string;
  variant?: "default" | "white";
};

export default function Logo({ className = "", variant = "default" }: LogoProps) {
  const heart = variant === "white" ? "#ffffff" : "#1d4ed8";
  const leaf = variant === "white" ? "#10b981" : "#10b981";
  const text = variant === "white" ? "#ffffff" : "#0f172a";
  const muted = variant === "white" ? "rgba(255,255,255,0.75)" : "#64748b";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="h-11 w-11 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo Clínicas Los Portales"
      >
        <path
          d="M32 56s-22-12.5-22-28a13 13 0 0 1 22-9.4A13 13 0 0 1 54 28c0 15.5-22 28-22 28Z"
          fill={heart}
        />
        <path
          d="M32 26c-3-6 1-13 8-13-1 7-4 12-8 13Z"
          fill={leaf}
          opacity="0.95"
        />
        <path
          d="M32 26c0-7-5-11-12-9 2 7 6 11 12 9Z"
          fill={leaf}
          opacity="0.7"
        />
        <circle cx="32" cy="28" r="2.4" fill="#ffffff" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className="font-display font-extrabold text-lg tracking-tight"
          style={{ color: text }}
        >
          Los Portales
        </span>
        <span
          className="text-[10px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: muted }}
        >
          Clínica · Laboratorio
        </span>
      </div>
    </div>
  );
}
