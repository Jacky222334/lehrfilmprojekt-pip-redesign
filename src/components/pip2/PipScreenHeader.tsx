import type { ReactNode } from 'react';

interface PipScreenHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PipScreenHeader({ kicker, title, description, actions }: PipScreenHeaderProps) {
  return (
    <header className="pip2-panel">
      <p className="pip2-kicker">{kicker}</p>
      <h1 className="pip2-title text-[18px] mt-1">{title}</h1>
      {description ? <p className="pip2-text mt-1">{description}</p> : null}
      {actions ? <div className="mt-2">{actions}</div> : null}
    </header>
  );
}
