import { useId } from 'react';

interface Props {
  size?: number;
  /** Extra class names for the mark. */
  className?: string;
}

/**
 * The logo: a hexagon (the shape of system architecture) with an "H" cut out of it. The right stem of the H turns into an
 * arrow and the crossbar rises, for performance and shipping. It is one vector shape, so it stays crisp at any size and needs
 * no font. It matches the favicon (public/favicon.svg) and takes its colour from the theme.
 */
export default function Logo({ size = 38, className }: Props) {
  const id = `logo-${useId().replace(/:/g, '')}`;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <g fill="#000" stroke="#000" strokeLinejoin="round">
            <rect x="20" y="20" width="7" height="26" />
            <rect x="37" y="20" width="7" height="26" />
            <polygon points="40.5,12 48.5,21.5 32.5,21.5" strokeWidth="1.8" />
            <path d="M23.5 36.5 40.5 31" fill="none" strokeWidth="4.6" />
          </g>
        </mask>
      </defs>
      <polygon
        className="logo__tile"
        points="32,7 53.65,19.5 53.65,44.5 32,57 10.35,44.5 10.35,19.5"
        strokeWidth="8"
        strokeLinejoin="round"
        mask={`url(#${id})`}
      />
    </svg>
  );
}
