import { Link } from 'react-router-dom';

export default function Button({ children, to, onClick, variant = 'primary', className = '', type = 'button' }) {
  const base = 'inline-block font-semibold py-2.5 px-6 rounded transition-colors duration-200 text-sm tracking-wide';
  const variants = {
    primary: 'bg-safety-orange text-white hover:bg-orange-600',
    secondary: 'bg-safety-blue text-white hover:bg-blue-800',
    outline: 'border-2 border-safety-orange text-safety-orange hover:bg-safety-orange hover:text-white',
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={cls}>{children}</Link>;
  }

  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}
