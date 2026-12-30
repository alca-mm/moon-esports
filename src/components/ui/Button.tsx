import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  /** Page of this site. */
  to?: string;
  /** Another site, opens in a new tab. */
  href?: string;
  type?: 'button' | 'submit';
}

export default function Button({ children, variant = 'primary', to, href, type = 'button' }: ButtonProps) {
  const cls = `btn btn--${variant}`;

  if (to) {
    return <Link to={to} className={cls} viewTransition>{children}</Link>;
  }
  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}{' '}<span className="visually-hidden">(neuer Tab)</span>
      </a>
    );
  }
  return <button type={type} className={cls}>{children}</button>;
}
