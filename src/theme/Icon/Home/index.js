import React from 'react';

// "Circuit house" for the breadcrumb home link, replacing Docusaurus's
// filled house. The door is a circuit node with a wire, echoing the
// nodes and wires of the AI head logo.
// Docusaurus draws it at 1.1rem (about 18 px), so a 1.75 stroke renders
// about 1.33 px wide: the same line as the Copy for LLM icons on the
// same row (stroke 2 at 16 px).
// House outline based on "house" from Lucide (https://lucide.dev),
// ISC License, Copyright (c) Lucide Contributors.
export default function IconHome(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}>
      {/* House outline with corner radius 1 (Lucide uses 2), for crisper corners. */}
      <path d="M3 9.54a1 1 0 0 1 .354-.764l8-6.857a1 1 0 0 1 1.292 0l8 6.857A1 1 0 0 1 21 9.54V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <circle cx="12" cy="13" r="2" />
      <path d="M12 15v6" />
    </svg>
  );
}
