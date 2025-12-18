import React from 'react';

export const PomegranateDecoration: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22C16.9706 22 21 17.9706 21 13C21 10.866 20.26 8.90527 19.018 7.34824C18.6672 6.9085 18.5 6.5 18.5 6.5L19.5 3L16 4.5L13.5 2L12 4.5L10.5 2L8 4.5L4.5 3L5.5 6.5C5.5 6.5 5.33278 6.9085 4.98197 7.34824C3.74001 8.90527 3 10.866 3 13C3 17.9706 7.02944 22 12 22Z" fill="#be123c" fillOpacity="0.2" />
      <path d="M12 22C16.9706 22 21 17.9706 21 13C21 10.866 20.26 8.90527 19.018 7.34824C18.6672 6.9085 18.5 6.5 18.5 6.5L19.5 3L16 4.5L13.5 2L12 4.5L10.5 2L8 4.5L4.5 3L5.5 6.5C5.5 6.5 5.33278 6.9085 4.98197 7.34824C3.74001 8.90527 3 10.866 3 13C3 17.9706 7.02944 22 12 22Z" />
      <path d="M12 11V16" />
      <path d="M9.5 16H14.5" />
    </svg>
  );
};