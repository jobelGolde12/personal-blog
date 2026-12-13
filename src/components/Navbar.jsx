import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems, site } from '../data/site';
import { cn } from '../utils/cn';

export default function Navbar() {
  const location = useLocation();
  // Remembering where the menu was opened closes it on any navigation.
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === location.key;

  const linkClass = ({ isActive }) =>
    cn(
      'flex min-h-11 items-center text-[0.9375rem] underline-offset-8 transition-colors',
      isActive ? 'text-text underline decoration-accent decoration-2' : 'text-text-secondary hover:text-text',
    );

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-bg"
      onKeyDown={(e) => e.key === 'Escape' && setOpenAt(null)}
    >
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center gap-2.5 font-display text-lg">
          <img src="/logo-72.png" alt="" width="32" height="32" className="h-8 w-8 object-contain" />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="btn btn-quiet md:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenAt(open ? null : location.key)}
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="enter border-t border-border md:hidden">
          <ul className="wrap py-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkClass} onClick={() => setOpenAt(null)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
