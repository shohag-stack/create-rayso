// Hand-drawn style marks for playful sections. They use currentColor, so they follow the text colour.
type Props = { className?: string };

export function StarDoodle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 1.5c.6 4.6 2.2 7.6 4.3 8.9 1.6 1 3.6 1.4 6.2 1.6-2.6.3-4.6.7-6.2 1.7-2.1 1.3-3.7 4.2-4.3 8.8-.6-4.6-2.2-7.5-4.3-8.8C6.1 12.7 4.1 12.3 1.5 12c2.6-.2 4.6-.6 6.2-1.6C9.8 9.1 11.4 6.1 12 1.5Z" />
    </svg>
  );
}

export function HeartDoodle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 21.2c-.4 0-.8-.2-1.1-.4C6.1 17.2 2 13.6 2 9.1 2 6 4.3 3.5 7.2 3.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8C19.7 3.5 22 6 22 9.1c0 4.5-4.1 8.1-8.9 11.7-.3.2-.7.4-1.1.4Z" />
    </svg>
  );
}

export function SmileDoodle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 14.5c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" />
      <path d="M9 9.5v.5M15 9.5v.5" strokeWidth="2.8" />
    </svg>
  );
}

export function SparkleDoodle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3.5 3.5M15.5 15.5 19 19M19 5l-3.5 3.5M8.5 15.5 5 19" />
    </svg>
  );
}

export function FlowerDoodle({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2.5a3.6 3.6 0 0 1 3.5 4.4 3.6 3.6 0 0 1 4.6 5.1 3.6 3.6 0 0 1-2.6 6.3 3.6 3.6 0 0 1-5.5 2.6 3.6 3.6 0 0 1-5.5-2.6 3.6 3.6 0 0 1-2.6-6.3 3.6 3.6 0 0 1 4.6-5.1A3.6 3.6 0 0 1 12 2.5Zm0 6.6a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" />
    </svg>
  );
}

// A wavy underline, drawn with a stroke so it can be animated in
export function Squiggle({ className }: Props) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" aria-hidden>
      <path pathLength={1} d="M4 15c18-10 36-10 54 0s36 10 54 0 36-10 54 0 36 10 54 0 36-10 54 0 18 5 22 4" />
    </svg>
  );
}

// A loose arrow pointing down and left, for little hand-written hints
export function CurlyArrow({ className }: Props) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M76 6C60 4 44 10 40 22s8 18 14 12-4-14-18-10S12 40 8 52" />
      <path d="M4 40l4 13 12-6" />
    </svg>
  );
}

export const doodles = { star: StarDoodle, heart: HeartDoodle, smile: SmileDoodle, sparkle: SparkleDoodle, flower: FlowerDoodle };
export type DoodleName = keyof typeof doodles;
