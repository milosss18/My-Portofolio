import type { ReactNode } from 'react';

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  /** Teks tambahan untuk pembaca layar, misalnya "(membuka tab baru)". */
  newTabLabel: string;
  className?: string;
  testId?: string;
}

/** Link ke situs lain: tab baru dengan rel="noopener noreferrer" (FR-16, NFR-09). */
export function ExternalLink({
  href,
  children,
  newTabLabel,
  className,
  testId,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-testid={testId}
    >
      {children}
      <span className="visually-hidden"> {newTabLabel}</span>
    </a>
  );
}
