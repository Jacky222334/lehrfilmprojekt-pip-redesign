/** Offizielle Klinikseite — Konsiliarpsychiatrie und Psychosomatik */
export const USZ_PSY_URL =
  'https://www.usz.ch/fachbereich/konsiliarpsychiatrie-psychosomatik/';

/** USZ-Blau näher am Erscheinungsbild der Website */
const USZ_BLUE = '#0054A6';

/** Schweizer Kreuz + Wortmarke USZ, nicht pixelig. */
export function USZLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 86 28"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <title>Universitätsspital Zürich</title>
      <g fill={USZ_BLUE}>
        <path d="M11.2 3.2h5.6v7.2h7.2v5.6h-7.2v7.2h-5.6v-7.2H4V10.4h7.2V3.2z" />
        <text
          x="30"
          y="20.5"
          fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
          fontWeight="700"
          fontSize="15.5"
          letterSpacing="0.8"
        >
          USZ
        </text>
      </g>
    </svg>
  );
}

export function UZHLogo({ className = '' }: { className?: string }) {
  const fill = 'currentColor';
  return (
    <svg viewBox="0 0 48 24" className={className} aria-label="UZH">
      <rect x="18" y="0" width="12" height="2" fill={fill} />
      <rect x="20" y="2" width="8" height="1" fill={fill} />
      <rect x="19" y="3" width="10" height="2" fill={fill} />
      <rect x="20" y="5" width="2" height="5" fill={fill} />
      <rect x="23" y="5" width="2" height="5" fill={fill} />
      <rect x="26" y="5" width="2" height="5" fill={fill} />
      <rect x="18" y="10" width="12" height="1" fill={fill} />
      <rect x="14" y="12" width="20" height="1" fill={fill} />
      <rect x="14" y="15" width="2" height="5" fill={fill} />
      <rect x="14" y="20" width="2" height="2" fill={fill} />
      <rect x="16" y="22" width="2" height="1" fill={fill} />
      <rect x="18" y="22" width="2" height="1" fill={fill} />
      <rect x="20" y="20" width="2" height="2" fill={fill} />
      <rect x="20" y="15" width="2" height="5" fill={fill} />
      <rect x="24" y="15" width="4" height="1" fill={fill} />
      <rect x="26" y="16" width="2" height="1" fill={fill} />
      <rect x="24" y="17" width="4" height="1" fill={fill} />
      <rect x="24" y="18" width="2" height="1" fill={fill} />
      <rect x="24" y="19" width="4" height="2" fill={fill} />
      <rect x="30" y="15" width="2" height="7" fill={fill} />
      <rect x="34" y="15" width="2" height="7" fill={fill} />
      <rect x="32" y="18" width="2" height="1" fill={fill} />
    </svg>
  );
}
