import React from "react";

const Icon = ({ name, size = 32, className = "" }) => {
  const icons = {
    gadgets: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    furniture: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M4 20h16" />
        <path d="M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
        <path d="M8 13V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
      </svg>
    ),
    makeup: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="m19 8-4 4" />
        <path d="m14 13-9.3 9.3c-.4.4-1 .4-1.4 0l-1-1c-.4-.4-.4-1 0-1.4L11 10" />
        <path d="M18 8.5c1.4 1.4 2.8.7 3.5 0s1.4-2.1 0-3.5-2.8-.7-3.5 0-1.4 2.1 0 3.5Z" />
      </svg>
    ),
    sneaker: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M3 13V8.5L10 6L14 8L21 9V17H16L12 15L8 16L3 13ZM3 13V17H8L12 15" />
      </svg>
    ),
    tools: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    baby: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  };

  return <div className={className}>{icons[name] || null}</div>;
};

export default Icon;
