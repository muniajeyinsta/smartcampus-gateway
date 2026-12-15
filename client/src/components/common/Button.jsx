import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-secondary',
  secondary: 'border border-brand text-brand hover:bg-brand hover:text-white',
  ghost: 'text-brand hover:bg-brand/5',
  light: 'bg-white text-brand hover:bg-brand-accent',
};

export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  return <button className={cls} {...props}>{children}</button>;
}
