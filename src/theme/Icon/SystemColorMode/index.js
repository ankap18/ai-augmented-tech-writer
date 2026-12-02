import React from 'react';

// Thin outline monitor with the right half of its screen filled, for the
// "system" color mode: the site follows the device's light or dark setting.
export default function IconSystemColorMode(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <rect x="3" y="4" width="18" height="12.5" rx="1.5" />
      <path
        d="M12 4v12.5h7.5a1.5 1.5 0 0 0 1.5-1.5V5.5A1.5 1.5 0 0 0 19.5 4z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M8.5 20h7M12 16.5V20" />
    </svg>
  );
}
