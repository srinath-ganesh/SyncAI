import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: number;
  textColor?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  iconOnly = false,
  size = 32,
  textColor = "text-foreground",
  showText = true
}) => {
  // Calculate responsive text size based on icon size
  const textSizeClass = size < 30 ? "text-xl" : size < 45 ? "text-2xl" : "text-3xl";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Strategic Hexagon Mark */}
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Main Hexagon Frame */}
          <path
            d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z"
            className="fill-primary/5 stroke-primary"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Convergent Signal Paths (Unifying fragmented inputs) */}
          <path
            d="M8.5 8.5C10.5 8.5 11.5 12 12 12"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M8.5 15.5C10.5 15.5 11.5 12 12 12"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />

          {/* Focus Engine (Unified output) */}
          <path
            d="M12 12H17.5"
            className="stroke-primary"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Intelligence Core Signal */}
          <circle cx="12" cy="12" r="2" className="fill-primary animate-pulse" />
        </svg>

        {/* Tactical Glow Effect */}
        <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full -z-10" />
      </div>

      {showText && !iconOnly && (
        <span className={`${textSizeClass} font-inter font-extrabold tracking-tight ${textColor} selection:bg-primary/20 leading-none`}>
          Sync<span className="text-primary">AI</span>
        </span>
      )}
    </div>
  );
};
