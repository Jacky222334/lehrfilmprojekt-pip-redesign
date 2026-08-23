import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost';

interface PipActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: ReactNode;
}

export function PipActionButton({
  children,
  variant = 'ghost',
  className = '',
  icon,
  ...props
}: PipActionButtonProps) {
  const variantClass = variant === 'primary' ? 'pip2-btn pip2-btn--primary' : 'pip2-btn';
  return (
    <button className={`${variantClass} ${className}`.trim()} {...props}>
      {icon ? <span className="inline-flex items-center gap-2">{icon}<span>{children}</span></span> : children}
    </button>
  );
}
