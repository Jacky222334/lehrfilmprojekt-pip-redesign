const PIPS = [
  { src: '/ui/pip-anna.png', name: 'Anna' },
  { src: '/ui/pip-jonas.png', name: 'Jonas' },
  { src: '/ui/pip-mira.png', name: 'Mira' },
] as const;

interface PipsTrioProps {
  size?: number;
  className?: string;
}

export function PipsTrio({ size = 44, className = '' }: PipsTrioProps) {
  return (
    <span className={`pips-trio ${className}`.trim()} aria-label="Anna, Jonas und Mira">
      {PIPS.map((pip) => (
        <img
          key={pip.name}
          src={pip.src}
          alt={pip.name}
          width={size}
          height={size}
          draggable={false}
          className="pips-trio-img"
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  );
}
