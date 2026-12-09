import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/** `solid` = satu-satunya tombol berlatar biru tanpa hover; dipakai untuk aksi utama halaman. */
export type ButtonVariant = 'solid' | 'primary' | 'secondary' | 'link';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  /** Selebar wadah di layar < 768 px (misalnya Download CV di hero mobile). */
  fullWidthOnMobile?: boolean;
  testId?: string;
}

/**
 * `to` untuk route di dalam situs, `href` untuk file statis (PDF CV), mailto, atau situs lain,
 * `onClick` untuk aksi di halaman yang sama (misalnya membuka pop-up).
 * `newTabLabel` membuat link membuka tab baru dengan rel aman (FR-16, NFR-09).
 */
type ButtonProps = BaseProps &
  (
    | { to: string; href?: never; download?: never; newTabLabel?: never; onClick?: never }
    | { href: string; download?: boolean; newTabLabel?: string; to?: never; onClick?: never }
    | { onClick: () => void; to?: never; href?: never; download?: never; newTabLabel?: never }
  );

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, fullWidthOnMobile = false, testId } = props;
  const className = [
    styles.button,
    styles[variant],
    fullWidthOnMobile ? styles.fullWidthOnMobile : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (props.onClick !== undefined) {
    return (
      <button type="button" className={className} onClick={props.onClick} data-testid={testId}>
        {children}
      </button>
    );
  }

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={className} data-testid={testId}>
        {children}
      </Link>
    );
  }

  if (props.newTabLabel !== undefined) {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        data-testid={testId}
      >
        {children}
        <span className="visually-hidden"> {props.newTabLabel}</span>
      </a>
    );
  }

  return (
    <a
      href={props.href}
      download={props.download || undefined}
      className={className}
      data-testid={testId}
    >
      {children}
    </a>
  );
}
