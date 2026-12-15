import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../common/Button.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import { navigationItems } from '../../config/navigation.js';
import { config } from '../../utils/config.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-ink-muted'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="page-x flex h-[76px] items-center justify-between md:h-20">
        <Link to="/" aria-label={`${config.brand} home`}>
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navigationItems.map((item) => (
            <NavLink key={item.label} to={item.path ? `/${item.path}` : '/'} end={!item.path} className={linkCls}>
              {item.label}
            </NavLink>
          ))}
          <Button to="/quote" className="py-2.5">Get Instant Quote</Button>
        </nav>

        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-canvas lg:hidden" aria-label="Mobile">
          <div className="page-x flex flex-col gap-1 py-4">
            {navigationItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path ? `/${item.path}` : '/'}
                end={!item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `${linkCls({ isActive })} py-3`}
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/quote" className="mt-3" onClick={() => setOpen(false)}>Get Instant Quote</Button>
          </div>
        </nav>
      )}
    </header>
  );
}
