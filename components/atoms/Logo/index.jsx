import React from "react";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 11V7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7V11"
            stroke="#29A867"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 9H21L22 21H2L3 9Z"
            fill="#29A867"
            stroke="#29A867"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 14V17"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="14" r="1" fill="white" />
        </svg>
      </div>
      <span className="text-xl font-bold text-[#0C0D36] tracking-tight group-hover:text-[#29A867] transition-colors">
        CasaModa
      </span>
    </Link>
  );
};

export default Logo;
