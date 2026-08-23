interface PipDoctorProps {
  size?: number;
  className?: string;
  /** walk | sing — Standard: Arzt-Pip */
  variant?: 'doctor' | 'sing';
}

const SRC: Record<NonNullable<PipDoctorProps['variant']>, string> = {
  doctor: '/ui/pips/pip-doctor.gif',
  sing: '/ui/pips/pip-sing.gif',
};

export function PipDoctor({
  size = 120,
  className = '',
  variant = 'doctor',
}: PipDoctorProps) {
  return (
    <img
      src={SRC[variant]}
      alt="Pip"
      width={size}
      height={size}
      draggable={false}
      className={`inline-block pixelated ${className}`}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        imageRendering: 'pixelated',
      }}
    />
  );
}
