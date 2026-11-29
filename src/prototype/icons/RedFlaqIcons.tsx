/**
 * RedFlaq custom icon vocabulary.
 * 24×24 viewBox, 1.75 stroke, round caps/joins — matches the Lucide baseline.
 * Each icon expresses the RedFlaq capability it represents, not a generic metaphor.
 */
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size = 20): SVGProps<SVGSVGElement> {
  return {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth: 1.75,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
}

/** Person with magnifier — public record look-up. Clear even at 20px. */
export function PersonCheckIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="10" cy="7.5" r="4" />
      <path d="M2.5 21v-1a7.5 7.5 0 0 1 11.3-6.5" />
      <circle cx="18.5" cy="18.5" r="3" />
      <path d="M20.6 20.6L23 23" />
    </svg>
  );
}

/** Speech bubble with a warning indicator — message / link analysis. */
export function MessageScanIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="12" y2="13" />
    </svg>
  );
}

/** Document with an eye — file inspection, stays on device. */
export function DocumentScanIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
      <path d="M7 15s1.5-2 5-2 5 2 5 2-1.5 2-5 2-5-2-5-2z" />
      <circle cx="12" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Radiating warning triangle — Warnings feed. More alive than a static triangle. */
export function WarningSignalIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M10.3 3.2L2 20h20L13.7 3.2a2 2 0 0 0-3.4 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <circle cx="12" cy="16.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Shield with a person silhouette inside — safety, help, protection. */
export function SafetyIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 22s8-4 8-10.5V5L12 2 4 5v6.5c0 6.5 8 10.5 8 10.5z" />
      <circle cx="12" cy="10" r="2.5" />
      <path d="M8.5 18c0-1.933 1.567-3.5 3.5-3.5s3.5 1.567 3.5 3.5" />
    </svg>
  );
}

/** Handshake — deals and agreements. */
export function DealIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M20.5 7.5L14 14l-4-4L4 16" />
      <path d="M15 7.5h5.5V13" />
      <path d="M4 7.5H9l4 4-4.5 4.5" />
    </svg>
  );
}

/** Curved recovery arrow — help after a scam, reversal. */
export function RecoveryIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <polyline points="3 3 3 8 8 8" />
      <line x1="12" y1="8" x2="12" y2="13" />
      <circle cx="12" cy="15.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Building with a verified tick — business, supplier verification. */
export function BusinessCheckIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 21V9l9-7 9 7v12" />
      <rect x="8" y="13" width="3" height="8" />
      <rect x="13" y="13" width="3" height="8" />
      <path d="M15 6l2.5 2.5L21 5" />
    </svg>
  );
}

/** File with an X-ray scan bar — RedFlaq X-Ray deep inspection. */
export function XRayIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
      <line x1="4" y1="14" x2="20" y2="14" strokeOpacity={0.4} />
      <path d="M8 14v4M12 11v7M16 14v4" />
    </svg>
  );
}

/** Two people, one with a question mark — relationship and people trust. */
export function PeopleIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="8" cy="8" r="3.5" />
      <path d="M1 21v-1a7 7 0 0 1 14 0v1" />
      <circle cx="18" cy="7" r="2.5" />
      <path d="M15 21v-1a5 5 0 0 1 5-5" />
      <path d="M20 3v.01M20 5v2.5" strokeDasharray="1 2" />
    </svg>
  );
}

/** Chain link with magnifier — URL / link safety check. */
export function LinkCheckIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

/** Payment arrows — money transfer / payment check. */
export function PaymentIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="2" y="6" width="20" height="12" rx="3" />
      <circle cx="12" cy="12" r="3" />
      <line x1="6" y1="12" x2="6" y2="12" strokeWidth={3} strokeLinecap="round" />
      <line x1="18" y1="12" x2="18" y2="12" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

/** Two overlapping hearts / arrows — relationship safety. */
export function RelationshipIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="15" cy="8" r="3.5" />
      <path d="M4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1" />
      <path d="M12 12v3" />
    </svg>
  );
}
