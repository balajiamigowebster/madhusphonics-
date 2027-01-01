import React from "react";

function PencilSVG({ className = "w-24 h-24" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      <path
        d="M14 104 Q 32 92, 46 102 T 78 96"
        stroke="#EF5B3B"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 7"
        opacity="0.65"
      />
      <g transform="rotate(-35 60 55)">
        <rect x="48" y="12" width="24" height="14" rx="5" fill="#EF5B3B" />
        <rect x="48" y="24" width="24" height="8" fill="#CBD5E1" />
        <rect x="48" y="32" width="24" height="50" fill="#FFB703" />
        <rect x="56" y="32" width="8" height="50" fill="#F59E0B" />
        <polygon points="48,82 72,82 60,104" fill="#FDE68A" />
        <polygon points="56,96 64,96 60,104" fill="#171A3B" />
      </g>
    </svg>
  );
}

function OpenBookSVG({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 140 120" fill="none" className={className}>
      <text
        x="42"
        y="26"
        fill="#EF5B3B"
        fontSize="16"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        A
      </text>
      <text
        x="70"
        y="20"
        fill="#171A3B"
        fontSize="16"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        அ
      </text>
      <text
        x="95"
        y="28"
        fill="#10B981"
        fontSize="15"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        sh
      </text>
      <path
        d="M16 46 C 36 38, 56 42, 70 52 C 84 42, 104 38, 124 46 L 124 98 C 104 90, 84 94, 70 104 C 56 94, 36 90, 16 98 Z"
        fill="#171A3B"
      />
      <path
        d="M22 44 C 40 37, 57 41, 69 51 L 69 96 C 57 86, 40 82, 22 89 Z"
        fill="#FFFBF5"
        stroke="#171A3B"
        strokeWidth="2.5"
      />
      <path
        d="M118 44 C 100 37, 83 41, 71 51 L 71 96 C 83 86, 100 82, 118 89 Z"
        fill="#FFFBF5"
        stroke="#171A3B"
        strokeWidth="2.5"
      />
      <line x1="32" y1="58" x2="58" y2="62" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="70" x2="58" y2="74" stroke="#171A3B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="82" y1="62" x2="108" y2="58" stroke="#EF5B3B" strokeWidth="3" strokeLinecap="round" />
      <line x1="82" y1="74" x2="108" y2="70" stroke="#171A3B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function StudentReadingSVG({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 130 130" fill="none" className={className}>
      <path
        d="M102 20 L105 28 L113 30 L105 33 L102 41 L99 33 L91 30 L99 28 Z"
        fill="#FFB703"
      />
      <circle cx="65" cy="40" r="18" fill="#FDBA74" />
      <path
        d="M47 38 C 47 22, 83 22, 83 38 C 77 31, 53 31, 47 38 Z"
        fill="#171A3B"
      />
      <circle cx="59" cy="40" r="2" fill="#171A3B" />
      <circle cx="71" cy="40" r="2" fill="#171A3B" />
      <path d="M60 47 Q 65 52 70 47" stroke="#171A3B" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M36 94 C 36 72, 94 72, 94 94 L 94 108 L 36 108 Z"
        fill="#10B981"
      />
      <polygon points="56,74 65,86 74,74" fill="#FFFBF5" />
      <path
        d="M32 84 L 65 92 L 98 84 L 94 114 L 65 120 L 36 114 Z"
        fill="#171A3B"
      />
      <path d="M37 86 L 64 93 L 64 116 L 39 111 Z" fill="#FFFBF5" />
      <path d="M93 86 L 66 93 L 66 116 L 91 111 Z" fill="#FFFBF5" />
      <circle cx="38" cy="98" r="6" fill="#FDBA74" />
      <circle cx="92" cy="98" r="6" fill="#FDBA74" />
    </svg>
  );
}

function StudentCelebratingSVG({ className = "w-28 h-28" }) {
  return (
    <svg viewBox="0 0 130 130" fill="none" className={className}>
      <circle cx="65" cy="42" r="17" fill="#FDBA74" />
      <circle cx="44" cy="36" r="7" fill="#171A3B" />
      <circle cx="86" cy="36" r="7" fill="#171A3B" />
      <path
        d="M48 40 C 48 24, 82 24, 82 40 C 75 33, 55 33, 48 40 Z"
        fill="#171A3B"
      />
      <circle cx="60" cy="42" r="2" fill="#171A3B" />
      <circle cx="70" cy="42" r="2" fill="#171A3B" />
      <path d="M60 49 Q 65 54 70 49" stroke="#171A3B" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 78 Q 26 60 28 42" stroke="#EF5B3B" strokeWidth="9" strokeLinecap="round" />
      <path d="M86 78 Q 104 60 102 42" stroke="#EF5B3B" strokeWidth="9" strokeLinecap="round" />
      <path
        d="M42 74 C 42 64, 88 64, 88 74 L 92 114 L 38 114 Z"
        fill="#EF5B3B"
      />
      <circle cx="65" cy="92" r="11" fill="#FFB703" />
      <text
        x="65"
        y="96"
        textAnchor="middle"
        fill="#171A3B"
        fontSize="11"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        A+
      </text>
    </svg>
  );
}

export default function FloatingAcademyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-left fixed Pencil */}
      <div className="hidden md:block absolute top-[16%] left-[1.5%] opacity-[0.22] float-gentle-1 will-change-transform">
        <PencilSVG className="w-24 h-24 lg:w-28 lg:h-28" />
      </div>

      {/* Top-right fixed Open Book */}
      <div className="hidden md:block absolute top-[20%] right-[1.5%] opacity-[0.22] float-gentle-2 will-change-transform">
        <OpenBookSVG className="w-28 h-28 lg:w-32 lg:h-32" />
      </div>

      {/* Mid-left fixed Student Reading */}
      <div className="hidden lg:block absolute top-[50%] left-[1.2%] opacity-[0.20] float-gentle-2 will-change-transform">
        <StudentReadingSVG className="w-28 h-28 lg:w-32 lg:h-32" />
      </div>

      {/* Mid-right fixed Student Celebrating */}
      <div className="hidden lg:block absolute top-[54%] right-[1.2%] opacity-[0.20] float-gentle-1 will-change-transform">
        <StudentCelebratingSVG className="w-28 h-28 lg:w-32 lg:h-32" />
      </div>

      {/* Bottom-left fixed Open Book */}
      <div className="hidden md:block absolute bottom-[8%] left-[2%] opacity-[0.18] float-gentle-1 will-change-transform">
        <OpenBookSVG className="w-24 h-24" />
      </div>

      {/* Bottom-right fixed Pencil */}
      <div className="hidden md:block absolute bottom-[12%] right-[2%] opacity-[0.18] float-gentle-2 will-change-transform">
        <PencilSVG className="w-24 h-24" />
      </div>
    </div>
  );
}
