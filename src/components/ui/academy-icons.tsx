import { SVGProps } from "react";

export type AcademyIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export function AcademyCrestIcon({ size = 24, className = "", ...props }: AcademyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-current ${className}`}
      {...props}
    >
      <path
        d="M16 4 L28 9 L28 17 C28 24 16 29 16 29 C16 29 4 24 4 17 L4 9 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="rgba(196, 155, 60, 0.05)"
      />
      <path
        d="M16 4 V29"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 2"
      />
      <circle cx="16" cy="14" r="5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 11 L19 14 M16 17 L13 14" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function AcademyQuillIcon({ size = 24, className = "", ...props }: AcademyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-current ${className}`}
      {...props}
    >
      <path
        d="M26 6 C20 6 12 10 10 16 C9 19 9 22 7 25 L5 27 L7 27 L10 25 C12 24 14 23 17 22 C22 20 26 12 26 6 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10 20 L22 8" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M9 23 L11 23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AcademyLedgerIcon({ size = 24, className = "", ...props }: AcademyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-current ${className}`}
      {...props}
    >
      <rect
        x="6"
        y="5"
        width="20"
        height="22"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(165, 28, 48, 0.04)"
      />
      <path d="M6 10 H26 M6 22 H26" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      <path d="M12 14 H20 M12 18 H20" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 5 V27" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function AcademyMapIcon({ size = 24, className = "", ...props }: AcademyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-current ${className}`}
      {...props}
    >
      <path
        d="M5 8 L12 5 L20 8 L27 5 V24 L20 27 L12 24 L5 27 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 5 V24 M20 8 V27" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" fill="rgba(196, 155, 60, 0.15)" />
      <path d="M16 13 V19 M13 16 H19" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function AcademyCapIcon({ size = 24, className = "", ...props }: AcademyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-current ${className}`}
      {...props}
    >
      <path
        d="M16 5 L28 11 L16 17 L4 11 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="rgba(165, 28, 48, 0.05)"
      />
      <path
        d="M9 14.5 V21 C9 24 12.5 26 16 26 C19.5 26 23 24 23 21 V14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M25 12.5 V19" stroke="currentColor" strokeWidth="1" />
      <circle cx="25" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}
