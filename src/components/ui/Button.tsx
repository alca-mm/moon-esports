import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  to?: string;
  type?: 'button' | 'submit';
}

export default function Button({ children, variant = 'primary', to, type = 'button' }: ButtonProps) {
  const cls = `btn btn--${variant}`;

  if (to) {
    return <Link to={to} className={cls} viewTransition>{children}</Link>;
  }
  return <button type={type} className={cls}>{children}</button>;
}
