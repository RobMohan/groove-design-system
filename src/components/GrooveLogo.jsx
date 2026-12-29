import React from 'react';

// Groove record mark. The viewBox is cropped to the disc so there is no white
// background square, which lets the mark sit on light and dark surfaces.
// Decorative by default; pass `title` when it appears without the name beside it.
export default function GrooveLogo({ title, className = '' }) {
  return (
    <svg
      viewBox="71 71 499 499"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <circle cx="320.5" cy="320.5" r="249.5" fill="#2A3239" />
      <circle cx="320.5" cy="320.5" r="198.5" strokeWidth="30" stroke="white" />
      <path d="M301 321H530" strokeWidth="30" stroke="white" />
      <path d="M425 291L550 291" strokeWidth="30" stroke="#2A3239" />
      <circle cx="320.5" cy="320.5" r="87.5" fill="#6EE7B7" />
      <circle cx="321" cy="321" r="15" fill="#2A3239" />
    </svg>
  );
}
